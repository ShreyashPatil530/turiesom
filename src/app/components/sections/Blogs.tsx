'use client';
import { useState } from 'react';
import { blogs as allBlogs } from '@/lib/data';

export const Blogs = () => {
  const [selectedBlog, setSelectedBlog] = useState<typeof allBlogs[0] | null>(null);

  return (
    <section id="blogs" className="py-24 bg-gradient-to-b from-white to-slate-50 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900 mb-4">Travel Blogs</h2>
          <p className="text-slate-600 text-lg">Tips, stories, and guides from our expert travelers</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {allBlogs.map(blog => (
            <article 
              key={blog.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer transform hover:scale-105 group border border-slate-100 hover:border-brand-300"
              onClick={() => setSelectedBlog(blog)}
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-brand-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                  📖 READ
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-brand-500 text-sm font-semibold mb-2">📅 {blog.date}</span>
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-brand-600 transition">{blog.title}</h3>
                <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-3">{blog.excerpt}</p>
                <button className="w-full bg-gradient-to-r from-brand-500 to-brand-600 text-white px-4 py-3 rounded-lg font-semibold hover:from-brand-600 hover:to-brand-700 transition-all shadow-md hover:shadow-lg transform hover:scale-105">
                  Read Full Article →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Blog Detail Modal */}
      {selectedBlog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in slide-in-from-center-1">
            <div className="sticky top-0 bg-gradient-to-r from-brand-500 to-brand-600 border-b border-brand-400 p-6 flex justify-between items-center">
              <h2 className="text-3xl font-bold text-white">{selectedBlog.title}</h2>
              <button
                onClick={() => setSelectedBlog(null)}
                className="text-3xl text-white/80 hover:text-white transition font-bold hover:scale-110"
              >
                ✕
              </button>
            </div>

            <div className="p-8">
              <img 
                src={selectedBlog.image} 
                alt={selectedBlog.title} 
                className="w-full h-80 object-cover rounded-xl mb-6 shadow-lg"
              />
              <div className="flex gap-4 mb-6 items-center">
                <span className="text-brand-600 font-semibold text-lg">📅 {selectedBlog.date}</span>
              </div>
              <div className="prose prose-lg max-w-none">
                <p className="text-slate-700 leading-8 text-lg mb-6">{selectedBlog.content}</p>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-200 flex gap-4">
                <button
                  onClick={() => setSelectedBlog(null)}
                  className="flex-1 bg-slate-200 text-slate-800 px-6 py-3 rounded-lg font-semibold hover:bg-slate-300 transition transform hover:scale-105"
                >
                  ✕ Close
                </button>
                <button className="flex-1 bg-gradient-to-r from-brand-500 to-brand-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-brand-600 hover:to-brand-700 transition shadow-lg hover:shadow-xl transform hover:scale-105">
                  🔗 Share Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};