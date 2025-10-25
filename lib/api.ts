import { Post } from "@/lib/types/post";

export const fetchPosts = async (page: number, perPage: number) => {
  const startIndex = (page - 1) * perPage;

  const reponse = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_start=${startIndex}&_limit=${perPage} `
  );
  const posts: Post[] = await reponse.json();
  const totalPosts = parseInt(reponse.headers.get("X-Total-Count") || "100");
  return { posts, totalPosts };
};
