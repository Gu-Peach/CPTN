"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";

const categories = [
  {
    name: "新品&潮流",
    href: "/new",
    subcategories: [
      { name: "本月所有新品", href: "/new/all" },
      { name: "男子新品", href: "/new/men" },
      { name: "女子新品", href: "/new/women" },
      { name: "儿童新品", href: "/new/kids" },
    ],
  },
  {
    name: "男子",
    href: "/men",
    subcategories: [
      { name: "夹克系列", href: "/men/jackets" },
      { name: "风衣系列", href: "/men/trench-coats" },
      { name: "西装系列", href: "/men/suits" },
      { name: "裤子系列", href: "/men/pants" },
    ],
  },
  {
    name: "女子",
    href: "/women",
    subcategories: [
      { name: "运动鞋", href: "/women/shoes" },
      { name: "服装", href: "/women/clothing" },
      { name: "配件", href: "/women/accessories" },
    ],
  },
  {
    name: "儿童",
    href: "/kids",
    subcategories: [
      { name: "男童", href: "/kids/boys" },
      { name: "女童", href: "/kids/girls" },
      { name: "婴幼儿", href: "/kids/baby" },
    ],
  },
  {
    name: "运动",
    href: "/sports",
    subcategories: [
      { name: "跑步", href: "/sports/running" },
      { name: "篮球", href: "/sports/basketball" },
      { name: "足球", href: "/sports/football" },
      { name: "健身", href: "/sports/training" },
    ],
  },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Top banner */}
      <div className="bg-muted py-2 text-center text-sm text-muted-foreground">
        售后无忧温馨提示
      </div>

      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded bg-primary"></div>
            <span className="text-xl font-bold">StyleHub</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {categories.map((category) => (
              <div key={category.name} className="relative group">
                <Link
                  href={category.href}
                  className="flex items-center space-x-1 text-sm font-medium hover:text-accent transition-colors"
                >
                  <span>{category.name}</span>
                  <ChevronDown className="h-4 w-4" />
                </Link>

                {/* Dropdown Menu */}
                <div className="absolute top-full left-0 mt-2 w-48 rounded-md border bg-popover p-2 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  {category.subcategories.map((sub) => (
                    <Link
                      key={sub.name}
                      href={sub.href}
                      className="block px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground rounded-sm transition-colors"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          {/* Search and Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="搜索" className="w-64 pl-10" />
              </div>
            </div>

            <Button variant="ghost" size="icon">
              <Heart className="h-5 w-5" />
            </Button>

            <Button variant="ghost" size="icon">
              <ShoppingBag className="h-5 w-5" />
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="搜索" className="w-full pl-10" />
              </div>
            </div>
            <nav className="space-y-2">
              {categories.map((category) => (
                <div key={category.name}>
                  <Link
                    href={category.href}
                    className="block py-2 text-sm font-medium hover:text-accent transition-colors"
                  >
                    {category.name}
                  </Link>
                  <div className="ml-4 space-y-1">
                    {category.subcategories.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        className="block py-1 text-sm text-muted-foreground hover:text-accent transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
