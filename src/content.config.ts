import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

const postFiles = glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` });

function publicationDate(file: string) {
  // Prefer the oldest commit for this file, including its previous names.
  try {
    const dates = execFileSync(
      "git", ["log", "--follow", "--format=%cI", "--", file],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim();
    if (dates) return new Date(dates.split("\n").at(-1)!);
  } catch {
    // Local previews can also run outside a Git checkout.
  }
  return statSync(file).mtime;
}

const posts = defineCollection({
  loader: {
    ...postFiles,
    load(context) {
      return postFiles.load({
        ...context,
        parseData(entry) {
          if (entry.filePath && entry.data.pubDatetime === undefined) {
            return context.parseData({
              ...entry,
              data: { ...entry.data, pubDatetime: publicationDate(entry.filePath) },
            });
          }
          return context.parseData(entry);
        },
      });
    },
  },
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      hideToc: z.boolean().optional(),
      // An empty value means "not set", so the site timezone applies.
      timezone: z
        .string()
        .optional()
        .transform(tz => tz || undefined),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { posts, pages };
