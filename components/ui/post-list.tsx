import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Post } from "@/lib/types/post";
import React from "react";
export interface PostListProps {
  post: Post;
}
const PostList = ({ post }: PostListProps) => {
  return (
    <Card>
      <CardHeader className="text-xl">
        <CardTitle>
          {post.title} ({post.id})
        </CardTitle>
      </CardHeader>
      <CardContent className="text-base">{post.body} </CardContent>
    </Card>
  );
};

export default PostList;
