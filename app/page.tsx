import Posts from "@/components/ui/posts";
import React from "react";

export interface SearchParamsProps {
  page?: string;
  pageSize?: string;
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<SearchParamsProps>;
}) {
  const params = await searchParams;
  return (
    <div>
      <Posts searchParams={params} />
    </div>
  );
}
