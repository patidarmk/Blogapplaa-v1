"use client";

import * as React from "react";
import { useNavigate } from "@tanstack/react-router";
import { Calendar, User } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Post } from "@/types/post";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface PostCardProps {
  post: Post;
  className?: string;
}

const PostCard = ({ post, className }: PostCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate({ to: `/posts/${post.slug}` });
  };

  return (
    <Card className={cn("hover:shadow-lg transition-shadow cursor-pointer", className)} onClick={handleClick}>
      <CardHeader className="p-0">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      </CardHeader>
      <CardContent className="p-6">
        <div className="flex items-center space-x-2 mb-2">
          <Badge variant="secondary">{post.category}</Badge>
          {post.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <CardTitle className="text-xl font-bold mb-2 line-clamp-2">{post.title}</CardTitle>
        <CardDescription className="mb-4 line-clamp-3">{post.excerpt}</CardDescription>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <User className="h-4 w-4" />
              <span>{post.author.name}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(post.publishedAt)}</span>
            </div>
          </div>
          <span>{post.readTime}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default PostCard;