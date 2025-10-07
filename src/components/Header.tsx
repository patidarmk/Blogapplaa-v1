"use client";

import * as React from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

const Header = () => {
  const router = useRouter();
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navigation = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/posts" },
    { name: "Categories", path: "/categories" },
    { name: "Search", path: "/search" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "New Post", path: "/create-post" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-200/50 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              BlogHub
            </span>
          </Link>

          <nav className={cn("hidden md:flex items-center space-x-8", isMobile && "flex flex-col absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-t border-gray-200/50 p-4 space-y-2")}>
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "text-gray-700 hover:text-blue-600 transition-colors font-medium px-3 py-2 rounded-md",
                  router.state.location.pathname === item.path && "bg-blue-100 text-blue-600"
                )}
                onClick={() => isMobile && setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;