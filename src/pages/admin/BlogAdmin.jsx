import React, { useState, useEffect, useRef } from 'react';
import { blogAPI, IMAGE_BASE } from '../../api';
import {
  Plus, Edit2, Trash2, Eye, Image as ImageIcon,
  X, EyeOff, CheckCircle, Loader,
} from 'lucide-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

// ---------------------------------------------------------------------------
// Quill toolbar config
// ---------------------------------------------------------------------------
const quillModules = {
  toolbar: [
    [{ header: [1, 2, 3, 4, 5, 6, false] }],
    [{ font: [] }],
    [{ size: ['small', false, 'large', 'huge'] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ color: [] }, { background: [] }],
    [{ script: 'sub' }, { script: 'super' }],
    [{ list: 'ordered' }, { list: 'bullet' }, { list: 'check' }],
    [{ indent: '-1' }, { indent: '+1' }],
    [{ align: [] }],
    ['blockquote', 'code-block'],
    ['link', 'image', 'video'],
    ['clean'],
  ],
};

const quillFormats = [
  'header', 'font', 'size', 'bold', 'italic', 'underline', 'strike',
  'color', 'background', 'script', 'list', 'indent', 'align',
  'blockquote', 'code-block', 'link', 'image', 'video',
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const emptyFormData = {
  title: '',
  content: '',
  excerpt: '',
  author: '',
  tags: '',
  category: 'General',
  isPublished: true,
  isFeatured: false,
  metaTitle: '',
  metaDescription: '',
};

// ✅ Handles both absolute URLs (cloud) and relative paths (/uploads/...)
const getImageUrl = (imagePath) => {
  if (!imagePath) return '';
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  return `${IMAGE_BASE}${imagePath}`;
};

const stripHtml = (value = '') => value.replace(/<[^>]*>/g, '').trim();

const getApiErrorMessage = (error, fallback) =>
  error?.response?.data?.error ||
  error?.response?.data?.message ||
  error?.message ||
  fallback;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
const BlogAdmin = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [formData, setFormData] = useState(emptyFormData);
  const [featuredImage, setFeaturedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  // -------------------------------------------------------------------------
  const fetchBlogs = async () => {
    try {
      setErrorMessage('');
      const response = await blogAPI.getAllAdmin();
      if (response.data.success) {
        setBlogs(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching blogs:', error);
      setErrorMessage(getApiErrorMessage(error, 'Error fetching blog posts'));
    } finally {
      setLoading(false);
    }
  };

  // -------------------------------------------------------------------------
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please upload a valid image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('Featured image must be 5 MB or smaller.');
      return;
    }

    setErrorMessage('');
    setFeaturedImage(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  // -------------------------------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    // --- Client-side validation ---
    if (!formData.title.trim()) {
      setErrorMessage('Title is required.');
      return;
    }
    if (!stripHtml(formData.content)) {
      setErrorMessage('Content is required.');
      return;
    }
    // ✅ Image required only when creating (not editing)
    if (!editingBlog && !featuredImage) {
      setErrorMessage('Featured image is required.');
      return;
    }
    // ✅ Validate author — defaults to 'Admin' if blank but still must be non-empty
    const resolvedAuthor = formData.author.trim() || 'Admin';

    setSubmitting(true);

    try {
      // Build FormData
      const tags = formData.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean);

      const payload = new FormData();
      payload.append('title', formData.title.trim());
      payload.append('content', formData.content);
      payload.append('excerpt', formData.excerpt.trim());
      payload.append('author', resolvedAuthor);
      payload.append('tags', JSON.stringify(tags));
      payload.append('category', formData.category);
      payload.append('isPublished', String(formData.isPublished));
      payload.append('isFeatured', String(formData.isFeatured));
      payload.append('metaTitle', formData.metaTitle.trim());
      payload.append('metaDescription', formData.metaDescription.trim());

      if (featuredImage) {
        // ✅ Key must match multer field name: 'featuredImage'
        payload.append('featuredImage', featuredImage);
      }

      let response;
      if (editingBlog) {
        response = await blogAPI.update(editingBlog._id, payload);
      } else {
        response = await blogAPI.create(payload);
      }

      if (response.data.success) {
        await fetchBlogs();
        closeModal();
      } else {
        // Server returned success:false with a message
        setErrorMessage(response.data.error || response.data.message || 'Unknown server error.');
      }
    } catch (error) {
      console.error('Error saving blog:', error);
      setErrorMessage(getApiErrorMessage(error, 'Error saving blog post'));
    } finally {
      setSubmitting(false);
    }
  };

  // -------------------------------------------------------------------------
  const handleDelete = async (blog) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    try {
      await blogAPI.delete(blog._id);
      await fetchBlogs();
    } catch (error) {
      console.error('Error deleting blog:', error);
      setErrorMessage(getApiErrorMessage(error, 'Error deleting blog post'));
    }
  };

  // -------------------------------------------------------------------------
  const handleTogglePublish = async (blog) => {
    try {
      await blogAPI.togglePublish(blog._id);
      await fetchBlogs();
    } catch (error) {
      console.error('Error toggling publish:', error);
      setErrorMessage(getApiErrorMessage(error, 'Error updating blog status'));
    }
  };

  // -------------------------------------------------------------------------
  const openModal = (blog = null) => {
    setErrorMessage('');
    if (blog) {
      setEditingBlog(blog);
      setFormData({
        title: blog.title || '',
        content: blog.content || '',
        excerpt: blog.excerpt || '',
        author: blog.author || '',
        tags: blog.tags?.join(', ') || '',
        category: blog.category || 'General',
        isPublished: blog.isPublished ?? true,
        isFeatured: blog.isFeatured ?? false,
        metaTitle: blog.metaTitle || '',
        metaDescription: blog.metaDescription || '',
      });
      setImagePreview(getImageUrl(blog.featuredImage));
      setFeaturedImage(null);
    } else {
      setEditingBlog(null);
      setFormData(emptyFormData);
      setImagePreview('');
      setFeaturedImage(null);
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingBlog(null);
    setFormData(emptyFormData);
    setImagePreview('');
    setFeaturedImage(null);
    setErrorMessage('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // -------------------------------------------------------------------------
  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

  // =========================================================================
  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Blog Management</h1>
            <p className="text-gray-600 mt-1">Create and manage blog posts</p>
          </div>
          <button
            onClick={() => openModal()}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            New Blog Post
          </button>
        </div>

        {/* Page-level error (outside modal) */}
        {errorMessage && !showModal && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        {/* Blog Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Post</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {blogs.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                      No blog posts found. Create your first post!
                    </td>
                  </tr>
                ) : (
                  blogs.map((blog) => (
                    <tr key={blog._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                            {blog.featuredImage ? (
                              <img
                                src={getImageUrl(blog.featuredImage)}
                                alt={blog.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <ImageIcon className="h-5 w-5 text-gray-400 m-auto mt-3.5" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 line-clamp-1">{blog.title}</p>
                            {blog.isFeatured && (
                              <span className="text-xs text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded mt-1 inline-block">
                                Featured
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{blog.author}</td>
                      <td className="px-6 py-4">
                        <span className="inline-block bg-gray-100 text-gray-700 text-sm px-2 py-1 rounded">
                          {blog.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-sm">{formatDate(blog.publishedAt)}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleTogglePublish(blog)}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                            blog.isPublished
                              ? 'bg-green-100 text-green-700 hover:bg-green-200'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {blog.isPublished ? (
                            <><CheckCircle className="h-3 w-3" /> Published</>
                          ) : (
                            <><EyeOff className="h-3 w-3" /> Draft</>
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          onClick={() => window.open(`/blog/${blog._id}`, '_blank')}
                          className="text-gray-500 hover:text-blue-600 transition-colors"
                          title="View"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => openModal(blog)}
                          className="text-gray-500 hover:text-green-600 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(blog)}
                          className="text-gray-500 hover:text-red-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ===== CREATE / EDIT MODAL ===== */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-6xl w-full my-8">

            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center rounded-t-xl z-10">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingBlog ? 'Edit Blog Post' : 'Create New Blog Post'}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close modal"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* ✅ Using div + onClick instead of <form> to avoid any submit quirks */}
            <div className="p-6 space-y-6">

              {/* Error banner inside modal */}
              {errorMessage && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {errorMessage}
                </div>
              )}

              {/* Featured Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Featured Image {!editingBlog && <span className="text-red-500">*</span>}
                  {editingBlog && <span className="text-gray-400 text-xs ml-1">(leave blank to keep existing)</span>}
                </label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 transition-colors"
                >
                  {imagePreview ? (
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="max-h-64 mx-auto rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setImagePreview('');
                          setFeaturedImage(null);
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                        aria-label="Remove image"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div>
                      <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">Click to upload featured image</p>
                      <p className="text-sm text-gray-400">PNG, JPG, GIF, WebP up to 5 MB</p>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter blog title"
                />
              </div>

              {/* Author + Category */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Author <span className="text-gray-400 text-xs">(defaults to "Admin")</span>
                  </label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Author name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>General</option>
                    <option>Education</option>
                    <option>Leadership</option>
                    <option>Initiatives</option>
                    <option>Achievements</option>
                    <option>Events</option>
                  </select>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags <span className="text-gray-400 text-xs">(comma-separated)</span>
                </label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="education, leadership, success"
                />
              </div>

              {/* Excerpt */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Excerpt <span className="text-gray-400 text-xs">(auto-generated if blank)</span>
                </label>
                <textarea
                  rows="3"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Brief summary of the blog post..."
                />
              </div>

              {/* Content Editor */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content <span className="text-red-500">*</span>
                </label>
                <ReactQuill
                  theme="snow"
                  value={formData.content}
                  onChange={(value) => setFormData({ ...formData, content: value })}
                  modules={quillModules}
                  formats={quillFormats}
                  placeholder="Write your blog content here..."
                  className="h-96 mb-12"
                />
              </div>

              {/* SEO */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">SEO Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meta Title</label>
                    <input
                      type="text"
                      value={formData.metaTitle}
                      onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="SEO title (defaults to blog title)"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meta Description</label>
                    <textarea
                      rows="2"
                      value={formData.metaDescription}
                      onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="SEO description (defaults to excerpt)"
                    />
                  </div>
                </div>
              </div>

              {/* Toggles */}
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isPublished}
                    onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">Publish immediately</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">Feature this post</span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={submitting}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {submitting && <Loader className="h-4 w-4 animate-spin" />}
                  {editingBlog ? 'Update Post' : 'Create Post'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogAdmin;