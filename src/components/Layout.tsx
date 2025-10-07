"use client";

import * as React from "react";
import { Outlet } from "@tanstack/react-router";
import Header from "./Header";
import { MadeWithApplaa } from "./made-with-applaa";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children?: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-1">
        {children || <Outlet />}
      </main>
      <footer className="bg-white/80 backdrop-blur-xl border-t border-gray-200/50 mt-12">
        <div className="container mx-auto px-4 py-6 text-center">
          <MadeWithApplaa />
        </div>
      </footer>
    </div>
  );
};

export default Layout;