import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { blogAPI, IMAGE_BASE } from '../api';
import {
  Calendar, User, Clock, Eye, Share2,
  Facebook, Twitter, Linkedin, Mail, ChevronLeft, BookOpen,
} from 'lucide-react';

const getImageUrl = (imagePath) => {
  if (!imagePath) return '';
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  return `${IMAGE_BASE}${imagePath}`;
};

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    fetchBlog();
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        const element = contentRef.current;
        const totalHeight = element.clientHeight - window.innerHeight;
        const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
        setReadingProgress(Math.min(100, Math.max(0, progress)));
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [blog]);

  const fetchBlog = async () => {
    setLoading(true);
    try {
      const response = await blogAPI.getById(id);
      if (response.data.success) {
        setBlog(response.data.data);
        setRelatedPosts(response.data.relatedPosts || []);
      } else {
        navigate('/blog');
      }
    } catch (error) {
      console.error('Error fetching blog:', error);
      navigate('/blog');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (!blog) return null;

  const currentUrl = window.location.href;
  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(blog.title)}&url=${encodeURIComponent(currentUrl)}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(blog.title)}`,
    email: `mailto:?subject=${encodeURIComponent(blog.title)}&body=${encodeURIComponent(currentUrl)}`,
  };

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-50">
        <div
          className="h-full bg-blue-600 transition-all duration-200"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Desktop Share — left rail */}
      <div className="fixed left-4 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
        <div className="flex flex-col gap-3">
          {[
            { href: shareLinks.facebook, hoverBg: 'hover:bg-blue-600', label: 'Facebook', icon: <Facebook className="h-5 w-5 text-gray-600 group-hover:text-white" /> },
            { href: shareLinks.twitter,  hoverBg: 'hover:bg-blue-400', label: 'Twitter',  icon: <Twitter  className="h-5 w-5 text-gray-600 group-hover:text-white" /> },
            { href: shareLinks.linkedin, hoverBg: 'hover:bg-blue-700', label: 'LinkedIn', icon: <Linkedin className="h-5 w-5 text-gray-600 group-hover:text-white" /> },
            { href: shareLinks.email,    hoverBg: 'hover:bg-gray-600', label: 'Email',    icon: <Mail     className="h-5 w-5 text-gray-600 group-hover:text-white" /> },
          ].map(({ href, hoverBg, label, icon }) => (
            <button
              key={label}
              onClick={() => window.open(href, '_blank')}
              className={`w-10 h-10 bg-gray-100 ${hoverBg} rounded-full flex items-center justify-center transition-colors group`}
              aria-label={`Share on ${label}`}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>

      {/* Back Button */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Back to Blog</span>
          </Link>
        </div>
      </div>

      {/* Article */}
      <article className="bg-white" ref={contentRef}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">

          {/* ── Header ── */}
          <header className="mb-8 md:mb-12">
            {/* Category badge */}
            <div className="mb-4">
              <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full">
                {blog.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              {blog.title}
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-6 text-gray-500 border-t border-b border-gray-100 py-4">
              <div className="flex items-center gap-2">
                <User className="h-5 w-5" />
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span>{formatDate(blog.publishedAt)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>{blog.readingTime} min read</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                <span>{blog.views} views</span>
              </div>
            </div>
          </header>

          {/* ── Featured Image ── */}
          {blog.featuredImage && (
            <div className="mb-12">
              <img
                src={getImageUrl(blog.featuredImage)}
                alt={blog.title}
                className="w-full rounded-xl shadow-lg object-cover"
              />
            </div>
          )}

          {/* ── Body Content ──
               dangerouslySetInnerHTML renders Quill HTML as-is.
               Drop-cap regex removed — it was corrupting nested HTML tags
               like <strong>, <em>, etc. inside the first <p>. ── */}
          {blog.content && (
            <div
              className="prose prose-lg prose-blue max-w-none
                prose-headings:font-serif prose-headings:text-gray-900
                prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:mt-12
                prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
                prose-strong:text-gray-900
                prose-li:text-gray-700
                prose-blockquote:border-l-4 prose-blockquote:border-blue-500
                prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-gray-600
                prose-img:rounded-lg prose-img:shadow-md"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          )}

          {/* ── Tags (only render if there are actual tags) ── */}
          {blog.tags && blog.tags.filter(Boolean).length > 0 && (
            <div className="mt-10 pt-6 border-t border-gray-100 flex flex-wrap gap-2">
              {blog.tags.filter(Boolean).map((tag, index) => (
                <span
                  key={index}
                  className="inline-block bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* ── CTA ── */}
          <div className="mt-16 p-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl text-center">
            <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">
              Ready to Experience Excellence?
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Schedule a visit to our campus and see what makes us special
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Book a School Visit
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-colors"
              >
                Enquire Now
              </Link>
            </div>
          </div>

          {/* ── Related Posts ── */}
          {relatedPosts.length > 0 && (
            <div className="mt-16">
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8">
                Related Articles
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedPosts.map((post) => (
                  <Link
                    key={post._id}
                    to={`/blog/${post._id}`}
                    className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="h-48 overflow-hidden bg-gray-100">
                      <img
                        src={getImageUrl(post.featuredImage)}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-serif font-bold text-gray-900 mb-2 group-hover:text-blue-600 line-clamp-2">
                        {post.title}
                      </h4>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{formatDate(post.publishedAt)}</span>
                        <span>{post.readingTime} min read</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </article>

      {/* Mobile Share FAB */}
      <div className="fixed bottom-6 right-6 lg:hidden z-40">
        <button
          onClick={() => setShowShareMenu(!showShareMenu)}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
          aria-label="Share"
        >
          <Share2 className="h-6 w-6" />
        </button>

        {showShareMenu && (
          <div className="absolute bottom-16 right-0 bg-white rounded-lg shadow-xl p-2 flex flex-col gap-2 min-w-[200px]">
            {[
              { href: shareLinks.facebook, icon: <Facebook className="h-5 w-5 text-blue-600" />,  label: 'Facebook' },
              { href: shareLinks.twitter,  icon: <Twitter  className="h-5 w-5 text-blue-400" />,  label: 'Twitter'  },
              { href: shareLinks.linkedin, icon: <Linkedin className="h-5 w-5 text-blue-700" />,  label: 'LinkedIn' },
              { href: shareLinks.email,    icon: <Mail     className="h-5 w-5 text-gray-600" />,  label: 'Email'    },
            ].map(({ href, icon, label }) => (
              <button
                key={label}
                onClick={() => window.open(href, '_blank')}
                className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {icon}
                <span>{label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default BlogDetails;