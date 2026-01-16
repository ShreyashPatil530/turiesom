'use client';
import { useState } from 'react';
import { Hero } from "@/app/components/sections/Hero";
import { Destinations } from "@/app/components/sections/Destinations";
import { Gallery } from "@/app/components/sections/Gallery";
import { Blogs } from "@/app/components/sections/Blogs";
import { Testimonials } from "@/app/components/sections/Testimonials";
import { ScrollToTop } from "@/app/components/ScrollToTop";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <main className="min-h-screen">
      <Hero onSearchChange={setSearchQuery} />
      <Destinations searchQuery={searchQuery} />
      <Gallery />
      <Testimonials />
      <Blogs />
      <ScrollToTop />
    </main>
  );
}