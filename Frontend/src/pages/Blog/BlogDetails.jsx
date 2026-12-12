import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, Clock, ArrowLeft, Share2, ArrowUpRight } from 'lucide-react';
import Breadcrumb from '../../components/shared/Breadcrumb';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';
import { travelService } from '../../services/travelService';
import { blogData, blogPageData } from '../../data/blogData';
import { formatDate } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

export const BlogDetails = () => {
  const { id } = useParams();
  const { addToast } = useToast();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    travelService.getBlogPostById(id).then((data) => {
      setPost(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Loader fullScreen />;

  if (!post) {
    return (
      <div className="bg-[#07111c] text-white py-28 px-6">
        <div className="max-w-2xl mx-auto text-center border border-white/15 bg-[#101820] p-12 space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-tight">
            {blogPageData.notFoundTitle}
          </h2>
          <p className="text-sm text-white/65">{blogPageData.notFoundDescription}</p>
          <Link to="/blog" className="inline-block pt-2">
            <Button variant="primary">{blogPageData.notFoundCta}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = blogData.filter((b) => b.id !== post.id).slice(0, 2);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: post.title, url: window.location.href });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast(blogPageData.shareCopiedMessage, 'success');
    }
  };

  return (
    <div className="flex flex-col bg-[#f5f4f0] text-[#17252b]">
      {/* Dark Editorial Article Header */}
      <section className="relative bg-[#07111c] text-white border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07111c] via-[#07111c]/80 to-[#07111c]/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 pt-10 sm:pt-14 pb-16 sm:pb-20 space-y-6">
          <Breadcrumb
            items={[
              { name: blogPageData.breadcrumbLabel, path: '/blog' },
              { name: post.title },
            ]}
            theme="dark"
          />

          <div className="flex items-center gap-3 pt-2">
            <span className="w-8 h-px bg-teal-400" />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-teal-300">
              {post.category}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold uppercase tracking-[-0.045em] leading-[1.0]">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 text-xs text-white/65 pt-2">
            <span className="inline-flex items-center gap-1.5 text-white font-medium">
              <User className="w-4 h-4 text-teal-300" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-teal-300" />
              {formatDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-teal-300" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Reading Canvas */}
      <section className="py-14 sm:py-20 px-6 sm:px-10">
        <article className="max-w-4xl mx-auto">
          <div className="overflow-hidden mb-10 bg-[#17252b] aspect-[16/9]">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6 text-[#17252b]/85 text-base sm:text-lg leading-relaxed">
            <p className="text-xl sm:text-2xl font-medium text-[#17252b] leading-relaxed border-l-2 border-[#398b7a] pl-5">
              {post.summary}
            </p>
            <p>{post.content}</p>
            {post.extendedParagraphs &&
              post.extendedParagraphs.map((para, idx) => <p key={idx}>{para}</p>)}
            <p className="text-[#53636a] text-base">{blogPageData.closingNote}</p>
          </div>

          <div className="mt-12 pt-8 border-t border-[#17252b]/20 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2.5 px-5 py-3 border border-[#17252b]/25 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#17252b] hover:bg-[#17252b] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{blogPageData.backLabel}</span>
            </Link>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#17252b] text-white hover:bg-[#398b7a] text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{blogPageData.shareLabel}</span>
            </button>
          </div>
        </article>
      </section>

      {/* Related Dispatches */}
      {relatedPosts.length > 0 && (
        <section className="bg-[#eae9e2] border-t border-[#17252b]/15 py-16 sm:py-20 px-6 sm:px-10">
          <div className="max-w-4xl mx-auto">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#398b7a] block mb-6">
              {blogPageData.relatedHeading}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.id}`}
                  className="group bg-[#f5f4f0] border border-[#17252b]/15 hover:border-[#398b7a] p-6 flex flex-col justify-between space-y-4 transition-colors"
                >
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.25em] text-[#398b7a]">
                      {rel.category}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold uppercase tracking-tight text-[#17252b] group-hover:text-[#398b7a] transition-colors">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#17252b]">
                    {blogPageData.readMoreLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default BlogDetails;
