"use client";

import * as React from "react";
import CreatePostForm from "@/components/CreatePostForm";
import Breadcrumbs from "@/components/Breadcrumbs";

const CreatePost = () => {
  return (
    <>
      <Breadcrumbs />
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Create New Post</h1>
        <CreatePostForm />
      </div>
    </>
  );
};

export default CreatePost;