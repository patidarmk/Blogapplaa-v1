"use client";

import * as React from "react";
import { useParams, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import PostCard from "@/components/PostCard";
import { posts } from "@/data/posts";
import { formatDate } from "@/lib/utils";
import Breadcrumbs from "@/components/Breadcrumbs";

const PostDetail = () => {
  const { slug } = useParams({ from: "/posts/$slug" });
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    // In a real app, this would redirect to 404, but for now, show empty state
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Post not found</h1>
          <Link to="/posts">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Posts
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = posts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  const getBreadcrumbs = () => [
    { name: "Home", path: "/" },
    { name: "Posts", path: "/posts" },
    { name: post.title, path: `/posts/${post.slug}` },
  ];

  return (
    <>
      <Breadcrumbs />
      <article className="space-y-8">
        {/* Post Header */}
        <header className="text-center">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-96 object-cover rounded-lg mb-6"
          />
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Badge variant="secondary">{post.category}</Badge>
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
          <p className="text-xl text-muted-foreground mb-6">{post.excerpt}</p>
          <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={post.author.avatar} />
                <AvatarFallback>{post.author.name[0]}</AvatarFallback>
              </Avatar>
              <span>{post.author.name}</span>
            </div>
            <span>{formatDate(post.publishedAt)}</span>
            <span>{post.readTime}</span>
          </div>
        </header>

        {/* Post Content */}
        <div className="prose max-w-none">
          <MarkdownRenderer content={post.content} />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <Link to="/posts">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Posts
            </Button>
          </Link>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              {post.likes} Likes
            </Button>
            <Button variant="outline" size="sm">
              {post.comments} Comments
            </Button>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section>
            <Card>
              <CardHeader>
                <CardTitle>Related Posts</CardTitle>
                <CardDescription>More articles in {post.category}</CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <PostCard key={relatedPost.id} post={relatedPost} />
                ))}
              </CardContent>
            </Card>
          </section>
        )}
      </article>
    </>
  );
};

export default PostDetail;