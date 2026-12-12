import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, Clock, ArrowUpRight, BookOpen } from 'lucide-react';
import PageHero from '../../components/shared/PageHero';
import { blogData, blogPageData } from '../../data/blogData';
import { formatDate } from '../../utils/formatters';

export const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { breadcrumbLabel, hero, featuredBadge, readMoreLabel } = blogPageData;

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(blogData.map((post) => post.category)))],
    []
  );

  const filteredPosts = blogData.filter(
    (post) => selectedCategory === 'All' || post.category === selectedCategory
  );

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  return (
    <div className="flex flex-col bg-[#eae9e2] text-[#17252b]">
      <PageHero
        breadcrumbItems={[{ name: breadcrumbLabel }]}
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        image={hero.image}
        sideLabel={hero.sideLabel}
        sideText={hero.sideText}
      />

      {/* Category Filter Strip */}
      <section className="bg-[#101b23] border-b border-white/10">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 py-5 flex flex-wrap items-center gap-2.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] border transition-all cursor-pointer ${
                  active
                    ? 'bg-teal-300 text-[#101b23] border-teal-300'
                    : 'bg-transparent text-white/65 border-white/15 hover:border-white/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Editorial Journal Content (mirrors StoriesSection on Home) */}
      <section className="py-16 sm:py-24 bg-[#eae9e2]">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
          {/* Featured Post */}
          {featuredPost && (
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-1 lg:grid-cols-12 bg-[#17252b] text-white overflow-hidden group"
            >
              <Link
                to={`/blog/${featuredPost.id}`}
                className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[430px] overflow-hidden bg-[#101820] block"
              >
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17252b]/70 via-transparent to-black/15" />
                <div className="absolute top-6 left-6">
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#eae9e2] text-[#17252b] text-[9px] font-semibold tracking-[0.22em] uppercase">
                    <BookOpen className="w-3 h-3" />
                    {featuredBadge}
                  </span>
                </div>
              </Link>

              <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-8">
                <div className="space-y-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-teal-300 block">
                    {featuredPost.category}
                  </span>

                  <Link to={`/blog/${featuredPost.id}`}>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-[-0.04em] leading-tight text-white group-hover:text-teal-300 transition-colors">
                      {featuredPost.title}
                    </h2>
                  </Link>

                  <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                    {featuredPost.summary}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-white/60">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-teal-300" />
                      {featuredPost.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-teal-300" />
                      {formatDate(featuredPost.date)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-teal-300" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <Link
                    to={`/blog/${featuredPost.id}`}
                    className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-teal-300 hover:text-white transition-colors"
                  >
                    <span>{readMoreLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          )}

          {/* Remaining Dispatches Grid */}
          {remainingPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {remainingPosts.map((post, idx) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: idx * 0.06 }}
                  className="group bg-[#f4f3ed] border border-[#17252b]/15 hover:border-[#398b7a] transition-colors flex flex-col overflow-hidden"
                >
                  <Link
                    to={`/blog/${post.id}`}
                    className="relative aspect-[16/10] overflow-hidden bg-[#263b42] block"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-[#17252b] text-white text-[9px] font-semibold px-3 py-1.5 uppercase tracking-[0.2em]">
                      {post.category}
                    </div>
                  </Link>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex items-center gap-3 text-[11px] font-mono text-[#647278] mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#398b7a]" />
                          {formatDate(post.date)}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#398b7a]" />
                          {post.readTime}
                        </span>
                      </div>

                      <Link to={`/blog/${post.id}`}>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-[-0.03em] leading-snug text-[#17252b] group-hover:text-[#398b7a] transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                      </Link>

                      <p className="text-sm text-[#53636a] mt-3 line-clamp-3 leading-relaxed">
                        {post.summary}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-[#17252b]/15 flex items-center justify-between">
                      <span className="text-xs font-medium text-[#17252b] flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#398b7a]" />
                        {post.author}
                      </span>

                      <Link
                        to={`/blog/${post.id}`}
                        className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#398b7a] group-hover:text-[#17252b] transition-colors"
                      >
                        <span>{readMoreLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
