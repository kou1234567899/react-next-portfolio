import "server-only";
import type { MicroCMSImage, MicroCMSListContent } from "microcms-js-sdk";
import { getMicroCMSClient } from "@/lib/microcms";
import { samplePosts } from "@/data/sample-posts";
import type { Post } from "@/types/post";

type CMSPost = {
  title: string;
  description?: string;
  content?: string;
  thumbnail?: MicroCMSImage;
} & MicroCMSListContent;

function toPost(item: CMSPost): Post {
  const image = item.thumbnail;
  const thumbnail = image && image.width && image.height
    ? { url: image.url, width: image.width, height: image.height }
    : undefined;

  return {
    id: item.id,
    slug: item.id,
    title: item.title,
    description: item.description ?? "",
    content: item.content ?? "",
    publishedAt: item.publishedAt ?? item.createdAt,
    thumbnail,
  };
}

export async function getPosts(): Promise<Post[]> {
  const client = getMicroCMSClient();

  const response = await client.getList<CMSPost>({
    endpoint: "blogs",
    queries: { limit: 100, orders: "-publishedAt" },
    customRequestInit: { cache: "no-store" },
  });
  console.log("blogs", response.totalCount, response.contents.map(({ id, title }) => ({ id, title })));
return response.contents.map(toPost);

}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return samplePosts.find((item) => item.slug === slug);
}