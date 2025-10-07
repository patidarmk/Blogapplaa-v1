"use client";

import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import PostCard from "@/components/PostCard";
import { posts } from "@/data/posts";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const Home = () => {
  const featuredPosts = posts.slice(0, 3);

  return (
    <>
      <Breadcrumbs />
      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg mb-12">
        <h1 className="text-5xl font-bold mb-4">Welcome to BlogHub</h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto">Discover insightful articles on technology, development, and design. Join our community of creators and learners.</p>
        <div className="space-x-4">
          <Button size="lg" asChild>
            <Link to="/posts">Browse Posts</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/create-post">Write a Post</Link>
          </Button>
        </div>
      </section>

      {/* Featured Posts */}
      <section>
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-3xl">Featured Posts</CardTitle>
            <CardDescription>Our most popular articles this week</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </CardContent>
        </Card>

        <div className="text-center">
          <Button asChild size="lg">
            <Link to="/posts">View All Posts</Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Home;