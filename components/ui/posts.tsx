import React from "react";
import { fetchPosts } from "@/lib/api";
import PostList from "./post-list";
import { SearchParamsProps } from "@/app/page";
import { PaginationWithLinks } from "./paginationPosts-with-links";

const Posts = async ({ searchParams }: { searchParams: SearchParamsProps }) => {
  const currentpage = parseInt((searchParams.page as string) || "1");
  const postsPerPage = parseInt((searchParams.pageSize as string) || "5");
  const { posts, totalPosts } = await fetchPosts(currentpage, postsPerPage);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Posts</h1>
      <div className="cardContainer space-y-4 ">
        {posts.map((post) => {
          return <PostList key={post.id} post={post} />;
        })}
      </div>
      <div className="mt-6">
        <PaginationWithLinks
          page={currentpage}
          pageSize={postsPerPage}
          totalCount={totalPosts}
          pageSizeSelectOptions={{
            pageSizeOptions: [5, 10, 15, 20],
          }}
          navigationMode="router"
        />
      </div>
    </div>
  );
};

export default Posts;
