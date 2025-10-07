"use client";

import * as React from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { categories } from "@/data/categories";
import Breadcrumbs from "@/components/Breadcrumbs";

const Categories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName: string) => {
    navigate({ to: "/posts", search: { category: categoryName.toLowerCase() } });
  };

  return (
    <>
      <Breadcrumbs />
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Categories</h1>
            <p className="text-muted-foreground">Browse posts by category</p>
          </div>
          <Button variant="outline" onClick={() => navigate({ to: "/posts" })}>View All Posts</Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Card key={category.id}>
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <div className={`w-4 h-4 rounded-full ${category.color}`} />
                  <CardTitle className="text-xl">{category.name}</CardTitle>
                </div>
                <CardDescription>{category.count} posts</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" onClick={() => handleCategoryClick(category.name)}>
                  View {category.name} Posts
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
};

export default Categories;