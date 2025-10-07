"use client";

import * as React from "react";
import { useLocation } from "@tanstack/react-router";
import PostCard from "@/components/PostCard";
import SearchBar from "@/components/SearchBar";
import Pagination from "@/components/Pagination";
import { posts } from "@/data/posts";
import Breadcrumbs from "@/components/Breadcrumbs";

const POSTS_PER_PAGE = 6;

const Search = () => {
  const location = useLocation();
  const urlParams = new URLSearchParams(location.search);
  const [searchTerm, setSearchTerm] = React.useState(urlParams.get('q') || "");
  const [selectedCategory, setSelectedCategory] = React.useState(urlParams.get('category') || "all");
  const [currentPage, setCurrentPage] = React.useState(1);

  const filteredPosts = React.useMemo(() => {
    let filtered = posts.filter((post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (selectedCategory !== "all") {
      filtered = filtered.filter((post) => post.category === selectedCategory);
    }
    return filtered;
  }, [searchTerm, selectedCategory]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handleSearch = () => {
    // Update URL params in real app
  };

  return (
    <>
      <Breadcrumbs />
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Search Results</h1>
        <p className="text-muted-foreground">
          Found {filteredPosts.length} results for "{searchTerm}"
        </p>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onSearch={handleSearch}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold mb-2">No results found</h3>
            <p className="text-muted-foreground">Try a different search term.</p>
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </>
  );
};

export default Search;