"use client"

import * as React from "react"
import { Link, useLocation } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import PostCard from "@/components/PostCard"
import SearchBar from "@/components/SearchBar"
import Pagination from "@/components/Pagination"
import { posts } from "@/data/posts"
import Breadcrumbs from "@/components/Breadcrumbs"

const POSTS_PER_PAGE = 6

const PostsList = () => {
  const location = useLocation()
  const urlParams = new URLSearchParams(location.search)
  const [searchTerm, setSearchTerm] = React.useState(urlParams.get('q') || "")
  const [selectedCategory, setSelectedCategory] = React.useState(urlParams.get('category') || "all")
  const [currentPage, setCurrentPage] = React.useState(1)

  const filteredPosts = React.useMemo(() => {
    let filtered = posts.filter((post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    )
    if (selectedCategory !== "all") {
      filtered = filtered.filter((post) => post.category === selectedCategory)
    }
    return filtered
  }, [searchTerm, selectedCategory])

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  const paginatedPosts = filteredPosts.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE)

  const handleSearch = () => {
    // Update URL search params if needed
  }

  return (
    <>
      <Breadcrumbs />
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Blog Posts</h1>
            <p className="text-muted-foreground">Discover our latest articles and insights</p>
          </div>
          <Link to="/create-post">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4 rotate-180" />
              New Post
            </Button>
          </Link>
        </div>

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
            <h3 className="text-lg font-semibold mb-2">No posts found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </>
  )
}

export default PostsList