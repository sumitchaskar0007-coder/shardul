import React, { useState, useEffect } from 'react';
import { videoAPI } from '../api';
import { 
  Play, 
  Clock, 
  Calendar, 
  Eye, 
  Tag, 
  Filter, 
  Grid, 
  List, 
  Search,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
  Star,
  Home,
  Menu,
  Award,
  Users,
  Target,
  ThumbsUp,
  TrendingUp
} from 'lucide-react';
import { Helmet } from 'react-helmet';

const Video = () => {
  const [videos, setVideos] = useState([]);
  const [featuredVideos, setFeaturedVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalVideos, setTotalVideos] = useState(0);
  
  // Filters
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Color palette - Dark Navy Blue, Sky Blue, Milk White
  const colors = {
    navy: '#0A192F',           // Dark Navy Blue
    navyDark: '#071423',       // Darker Navy
    navyLight: '#172A45',      // Medium Navy
    skyBlue: '#38BDF8',        // Sky Blue - Primary
    skyBlueLight: '#7DD3FC',   // Light Sky Blue
    skyBluePale: '#BAE6FD',    // Pale Sky Blue
    milkWhite: '#FFFCF7',      // Milk White
    milkLight: '#FAF6F1',      // Light Milk
    milkDark: '#F5F1EB',       // Dark Milk
    textDark: '#1E293B',       // Dark Text
    textLight: '#475569',      // Light Text
    accentGold: '#F59E0B'      // Gold Accent
  };

  const categories = [
    { value: 'all', label: 'All Videos', color: colors.skyBlue },
    { value: 'leadership', label: 'Leadership', color: colors.skyBlue },
    { value: 'education', label: 'Education', color: colors.skyBlueLight },
    { value: 'social', label: 'Social Initiatives', color: colors.skyBluePale },
    { value: 'interviews', label: 'Interviews', color: colors.skyBlue },
    { value: 'events', label: 'Events', color: colors.skyBlueLight },
    { value: 'testimonials', label: 'Testimonials', color: colors.skyBluePale },
    { value: 'achievements', label: 'Achievements', color: colors.skyBlue }
  ];

  const stats = [
    { number: '150+', label: 'Total Videos', icon: <Play className="w-6 h-6" /> },
    { number: '500K+', label: 'Total Views', icon: <Eye className="w-6 h-6" /> },
    { number: '25+', label: 'Categories', icon: <Tag className="w-6 h-6" /> },
    { number: '95%', label: 'Positive Feedback', icon: <ThumbsUp className="w-6 h-6" /> }
  ];

  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError('');
      
      const params = {
        page: currentPage,
        limit: 12,
        ...(selectedCategory !== 'all' && { category: selectedCategory }),
        ...(searchQuery && { search: searchQuery })
      };
      
      console.log('Fetching videos with params:', params);
      
      // Fetch featured videos
      const featuredResponse = await videoAPI.getAll({ featured: 'true', limit: 4 });
      console.log('Featured response:', featuredResponse.data);
      
      // Fetch regular videos
      const regularResponse = await videoAPI.getAll(params);
      console.log('Regular response:', regularResponse.data);
      
      setFeaturedVideos(featuredResponse.data.videos || []);
      setVideos(regularResponse.data.videos || []);
      setTotalVideos(regularResponse.data.total || 0);
      setTotalPages(regularResponse.data.pages || 1);
      
    } catch (err) {
      console.error('Error fetching videos:', err.response || err);
      setError('Failed to load videos. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, [currentPage, selectedCategory]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchVideos();
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getVideoEmbedUrl = (url) => {
    // Handle YouTube URLs
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const videoId = url.match(/(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
      return videoId ? `https://www.youtube.com/embed/${videoId[1]}` : url;
    }
    
    // Handle Vimeo URLs
    if (url.includes('vimeo.com')) {
      const videoId = url.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)([0-9]+)/);
      return videoId ? `https://player.vimeo.com/video/${videoId[1]}` : url;
    }
    
    return url;
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setCurrentPage(1);
    fetchVideos();
  };

  if (loading) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: colors.milkWhite }}>
        <Helmet>
          <title>Loading Videos | Adv. Shardul Sudhakarrao Jadhavar</title>
        </Helmet>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Loader2 className="w-16 h-16 animate-spin mx-auto mb-6" style={{ color: colors.skyBlue }} />
            <h3 className="text-xl font-semibold mb-2" style={{ color: colors.navy }}>Loading Video Gallery</h3>
            <p className="text-gray-600">Preparing our collection of inspiring videos</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.milkWhite }}>
      <Helmet>
        <title>Video Gallery | Adv. Shardul Sudhakarrao Jadhavar - Leadership & Achievements</title>
        <meta 
          name="description" 
          content="Watch inspiring videos featuring Adv. Shardul Sudhakarrao Jadhavar - leadership speeches, interviews, social initiatives, and educational achievements."
        />
        <meta 
          name="keywords" 
          content="Advocate Shardul Jadhavar videos, leadership videos, educational videos, social initiatives videos, interviews, achievements videos"
        />
      </Helmet>

      {/* Header */}
      <header className="sticky top-0 z-50 shadow-lg" style={{ backgroundColor: colors.navy }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg" style={{ backgroundColor: colors.skyBlue }}>
                  <Play className="w-6 h-6" style={{ color: colors.navy }} />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Video Gallery</h1>
                  <p className="text-sm" style={{ color: colors.skyBluePale }}>Leadership & Achievement Videos</p>
                </div>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => window.location.href = '/'}
                className="flex items-center space-x-2 text-white hover:opacity-90 transition-opacity hover:text-skyBluePale"
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </button>
              <button 
                onClick={() => window.location.href = '/gallery'}
                className="flex items-center space-x-2 text-white hover:opacity-90 transition-opacity hover:text-skyBluePale"
              >
                <Menu className="w-5 h-5" />
                <span>Gallery</span>
              </button>
            </div>
            
            <button 
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 z-40 shadow-lg" style={{ backgroundColor: colors.navy }}>
          <div className="px-4 py-4 space-y-4">
            <button 
              onClick={() => { window.location.href = '/'; setMobileMenuOpen(false); }}
              className="flex items-center space-x-2 text-white w-full py-3 px-4 hover:bg-white/10 rounded-lg transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </button>
            <button 
              onClick={() => { window.location.href = '/gallery'; setMobileMenuOpen(false); }}
              className="flex items-center space-x-2 text-white w-full py-3 px-4 hover:bg-white/10 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
              <span>Photo Gallery</span>
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative overflow-hidden" style={{ backgroundColor: colors.navy }}>
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-skyBlue/10 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-skyBlue/5 rounded-full translate-y-48 -translate-x-48"></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 shadow-lg" style={{ backgroundColor: colors.skyBlue }}>
              <Play className="w-10 h-10" style={{ color: colors.navy }} />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Video Gallery
              <span className="block text-2xl md:text-3xl mt-3" style={{ color: colors.skyBlueLight }}>
                Leadership & Impact Videos
              </span>
            </h1>
            
            <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: colors.skyBluePale }}>
              Explore inspiring videos featuring leadership speeches, educational insights, social initiatives, 
              and notable achievements of Adv. Shardul Sudhakarrao Jadhavar
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-3xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-2 bg-white/20 rounded-lg">
                      <div style={{ color: colors.skyBlue }}>{stat.icon}</div>
                    </div>
                    <div className="text-2xl font-bold text-white">{stat.number}</div>
                  </div>
                  <div style={{ color: colors.skyBluePale }} className="text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
            
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: colors.skyBlueLight }} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search videos by title, description, or keywords..."
                  className="w-full pl-12 pr-4 py-4 rounded-xl shadow-sm focus:outline-none focus:ring-2 transition-all duration-300"
                  style={{ 
                    backgroundColor: colors.milkLight,
                    border: `1px solid ${colors.skyBluePale}`,
                    color: colors.textDark,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                  }}
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 px-5 py-2.5 rounded-lg font-medium transition-all duration-300 hover:shadow-lg"
                  style={{ 
                    backgroundColor: colors.skyBlue,
                    color: colors.navy,
                    boxShadow: `0 4px 6px rgba(56, 189, 248, 0.2)`
                  }}
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Featured Videos */}
      {featuredVideos.length > 0 && (
        <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <Star className="w-6 h-6" style={{ color: colors.accentGold }} fill={colors.accentGold} />
                <h2 className="text-2xl font-bold" style={{ color: colors.navy }}>Featured Videos</h2>
              </div>
              <p style={{ color: colors.textLight }}>Must-watch videos showcasing leadership and achievements</p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 text-sm font-medium rounded-full" style={{ 
                backgroundColor: colors.skyBluePale,
                color: colors.navy,
                border: `1px solid ${colors.skyBlueLight}`
              }}>
                {featuredVideos.length} featured
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredVideos.map((video, index) => (
              <div 
                key={video._id} 
                className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                style={{ 
                  backgroundColor: colors.milkWhite,
                  border: `1px solid ${colors.skyBluePale}`
                }}
              >
                <div className="relative h-56 bg-gray-900">
                  {video.thumbnailUrl ? (
                    <img 
                      src={video.thumbnailUrl} 
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: colors.navy }}>
                      <Play className="w-14 h-14" style={{ color: colors.skyBlue }} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <button
                      onClick={() => window.open(getVideoEmbedUrl(video.videoUrl), '_blank')}
                      className="flex items-center space-x-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
                      style={{ 
                        backgroundColor: colors.skyBlue,
                        color: colors.navy,
                        boxShadow: `0 4px 12px rgba(0,0,0,0.3)`
                      }}
                    >
                      <Play className="w-4 h-4" />
                      <span>Watch Now</span>
                    </button>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 text-xs font-medium rounded-full" style={{ 
                      backgroundColor: colors.skyBlue,
                      color: colors.navy
                    }}>
                      {video.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 text-xs font-medium rounded-full" style={{ 
                      backgroundColor: 'rgba(10, 25, 47, 0.9)',
                      color: colors.skyBluePale,
                      border: `1px solid ${colors.skyBlue}`
                    }}>
                      {formatDuration(video.duration)}
                    </span>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold flex-1 mr-3" style={{ color: colors.navy }}>
                      {video.title}
                    </h3>
                    {video.featured && (
                      <Star className="w-5 h-5 flex-shrink-0" style={{ color: colors.accentGold }} fill={colors.accentGold} />
                    )}
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {video.description || 'No description available'}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm pt-4 border-t" style={{ borderColor: colors.skyBluePale }}>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center" style={{ color: colors.textLight }}>
                        <Eye className="w-4 h-4 mr-1" />
                        <span>{video.views || 0} views</span>
                      </div>
                      <div className="flex items-center" style={{ color: colors.textLight }}>
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>{formatDate(video.createdAt)}</span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => window.open(getVideoEmbedUrl(video.videoUrl), '_blank')}
                      className="text-sm font-medium transition-colors hover:underline"
                      style={{ color: colors.skyBlue }}
                    >
                      Watch →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Filters Bar */}
        <div className="rounded-xl p-5 mb-8 shadow-sm" style={{ 
          backgroundColor: colors.milkWhite,
          border: `1px solid ${colors.skyBluePale}`
        }}>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <Filter className="w-5 h-5" style={{ color: colors.skyBlue }} />
              
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => {
                      setSelectedCategory(cat.value);
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${selectedCategory === cat.value ? 'shadow-md' : 'hover:shadow-sm'}`}
                    style={{
                      backgroundColor: selectedCategory === cat.value ? colors.skyBlue : colors.milkLight,
                      color: selectedCategory === cat.value ? colors.navy : colors.textDark,
                      border: `1px solid ${selectedCategory === cat.value ? colors.skyBlue : colors.skyBluePale}`
                    }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex rounded-lg p-1" style={{ backgroundColor: colors.milkLight }}>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded transition-colors ${viewMode === 'grid' ? '' : 'hover:opacity-80'}`}
                  style={{
                    backgroundColor: viewMode === 'grid' ? colors.skyBlue : 'transparent',
                    color: viewMode === 'grid' ? colors.navy : colors.textLight
                  }}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded transition-colors ${viewMode === 'list' ? '' : 'hover:opacity-80'}`}
                  style={{
                    backgroundColor: viewMode === 'list' ? colors.skyBlue : 'transparent',
                    color: viewMode === 'list' ? colors.navy : colors.textLight
                  }}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
              
              <div className="text-sm" style={{ color: colors.navy }}>
                <span className="font-semibold">{totalVideos}</span> videos found
              </div>
            </div>
          </div>
          
          {(searchQuery || selectedCategory !== 'all') && (
            <div className="mt-4 pt-4 border-t flex items-center justify-between" style={{ borderColor: colors.skyBluePale }}>
              <div className="text-sm" style={{ color: colors.textLight }}>
                Active filters: 
                {searchQuery && <span className="ml-2 px-2 py-1 rounded" style={{ backgroundColor: colors.milkLight }}>Search: "{searchQuery}"</span>}
                {selectedCategory !== 'all' && <span className="ml-2 px-2 py-1 rounded" style={{ backgroundColor: colors.milkLight }}>
                  Category: {categories.find(c => c.value === selectedCategory)?.label}
                </span>}
              </div>
              <button
                onClick={clearFilters}
                className="text-sm font-medium px-3 py-1.5 rounded-lg transition-colors hover:underline"
                style={{ color: colors.skyBlue }}
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="rounded-xl p-4 mb-8 flex items-center" style={{ 
            backgroundColor: colors.milkLight,
            border: `1px solid ${colors.skyBluePale}`
          }}>
            <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" style={{ color: colors.skyBlue }} />
            <span style={{ color: colors.textDark }}>{error}</span>
          </div>
        )}

        {/* Videos Grid/List */}
        {videos.length === 0 ? (
          <div className="rounded-2xl p-12 text-center shadow-sm" style={{ 
            backgroundColor: colors.milkWhite,
            border: `1px solid ${colors.skyBluePale}`
          }}>
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6" style={{ 
                backgroundColor: colors.skyBluePale
              }}>
                <Play className="w-12 h-12" style={{ color: colors.skyBlue }} />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: colors.navy }}>No videos found</h3>
              <p className="text-gray-600 mb-8">
                {searchQuery || selectedCategory !== 'all' 
                  ? 'Try changing your search terms or filters' 
                  : 'Check back soon for new video content!'}
              </p>
              {(searchQuery || selectedCategory !== 'all') && (
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-lg"
                  style={{ 
                    backgroundColor: colors.skyBlue,
                    color: colors.navy,
                    boxShadow: `0 4px 6px rgba(56, 189, 248, 0.2)`
                  }}
                >
                  Clear Filters & Show All
                </button>
              )}
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => (
              <div 
                key={video._id} 
                className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                style={{ 
                  backgroundColor: colors.milkWhite,
                  border: `1px solid ${colors.skyBluePale}`
                }}
              >
                {/* Thumbnail */}
                <div 
                  className="relative h-44 bg-gray-900 cursor-pointer group"
                  onClick={() => window.open(getVideoEmbedUrl(video.videoUrl), '_blank')}
                >
                  {video.thumbnailUrl ? (
                    <img 
                      src={video.thumbnailUrl} 
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: colors.navy }}>
                      <Play className="w-12 h-12" style={{ color: colors.skyBlue }} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ 
                      backgroundColor: colors.skyBlue,
                      color: colors.navy,
                      boxShadow: `0 8px 16px rgba(0,0,0,0.4)`
                    }}>
                      <Play className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="px-2 py-1 text-xs font-medium rounded" style={{ 
                      backgroundColor: colors.skyBlue,
                      color: colors.navy
                    }}>
                      {video.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <span className="px-2 py-1 text-xs font-medium rounded" style={{ 
                      backgroundColor: colors.navy,
                      color: colors.skyBluePale,
                      border: `1px solid ${colors.skyBlue}`
                    }}>
                      {formatDuration(video.duration)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 
                    className="font-semibold mb-3 cursor-pointer line-clamp-2 hover:underline transition-colors"
                    onClick={() => window.open(getVideoEmbedUrl(video.videoUrl), '_blank')}
                    style={{ color: colors.navy }}
                  >
                    {video.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {video.description || 'No description available'}
                  </p>
                  
                  {/* Tags */}
                  {video.tags && video.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {video.tags.slice(0, 3).map((tag, index) => (
                        <span 
                          key={index} 
                          className="px-2 py-1 text-xs rounded-full flex items-center"
                          style={{ 
                            backgroundColor: colors.skyBluePale,
                            color: colors.navy
                          }}
                        >
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm pt-4 border-t" style={{ borderColor: colors.skyBluePale }}>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center" style={{ color: colors.textLight }}>
                        <Eye className="w-4 h-4 mr-1" />
                        <span>{video.views || 0}</span>
                      </div>
                      <div className="flex items-center" style={{ color: colors.textLight }}>
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>{formatDate(video.createdAt)}</span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => window.open(getVideoEmbedUrl(video.videoUrl), '_blank')}
                      className="text-sm font-medium transition-colors hover:underline"
                      style={{ color: colors.skyBlue }}
                    >
                      Watch
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="rounded-xl overflow-hidden shadow-sm" style={{ 
            backgroundColor: colors.milkWhite,
            border: `1px solid ${colors.skyBluePale}`
          }}>
            <div className="divide-y" style={{ borderColor: colors.skyBluePale }}>
              {videos.map((video) => (
                <div key={video._id} className="p-5 hover:bg-skyBlue/5 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-5">
                    {/* Thumbnail */}
                    <div 
                      className="relative w-full lg:w-56 h-36 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer group"
                      onClick={() => window.open(getVideoEmbedUrl(video.videoUrl), '_blank')}
                    >
                      {video.thumbnailUrl ? (
                        <img 
                          src={video.thumbnailUrl} 
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: colors.navy }}>
                          <Play className="w-10 h-10" style={{ color: colors.skyBlue }} />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-3 left-3">
                        <span className="px-2 py-1 text-xs font-medium rounded" style={{ 
                          backgroundColor: colors.skyBlue,
                          color: colors.navy
                        }}>
                          {video.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 
                          className="text-lg font-semibold cursor-pointer hover:underline transition-colors flex-1 mr-4"
                          onClick={() => window.open(getVideoEmbedUrl(video.videoUrl), '_blank')}
                          style={{ color: colors.navy }}
                        >
                          {video.title}
                        </h3>
                        <span className="px-2 py-1 text-xs font-medium rounded" style={{ 
                          backgroundColor: colors.skyBluePale,
                          color: colors.navy
                        }}>
                          {formatDuration(video.duration)}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 mb-4">
                        {video.description || 'No description available'}
                      </p>
                      
                      {/* Tags */}
                      {video.tags && video.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {video.tags.slice(0, 5).map((tag, index) => (
                            <span 
                              key={index} 
                              className="px-2 py-1 text-xs rounded-full flex items-center"
                              style={{ 
                                backgroundColor: colors.skyBluePale,
                                color: colors.navy
                              }}
                            >
                              <Tag className="w-3 h-3 mr-1" />
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      
                      {/* Stats */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-6 text-sm" style={{ color: colors.textLight }}>
                          <div className="flex items-center">
                            <Eye className="w-4 h-4 mr-1" />
                            {video.views || 0} views
                          </div>
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {formatDate(video.createdAt)}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {video.uploadedBy?.username || 'Admin'}
                          </div>
                        </div>
                        
                        <button
                          onClick={() => window.open(getVideoEmbedUrl(video.videoUrl), '_blank')}
                          className="px-5 py-2 rounded-lg font-medium transition-all duration-300 hover:shadow-lg"
                          style={{ 
                            backgroundColor: colors.skyBlue,
                            color: colors.navy,
                            boxShadow: `0 4px 6px rgba(56, 189, 248, 0.2)`
                          }}
                        >
                          <Play className="w-4 h-4 inline mr-2" />
                          Watch Video
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm" style={{ color: colors.textDark }}>
              Showing <span className="font-semibold">{((currentPage - 1) * 12) + 1}</span> to{' '}
              <span className="font-semibold">{Math.min(currentPage * 12, totalVideos)}</span> of{' '}
              <span className="font-semibold">{totalVideos}</span> videos
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-skyBlue/10"
                style={{ 
                  backgroundColor: colors.milkWhite,
                  color: colors.skyBlue,
                  border: `1px solid ${colors.skyBlue}`
                }}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${currentPage === pageNum ? 'shadow-md' : ''}`}
                    style={{
                      backgroundColor: currentPage === pageNum ? colors.skyBlue : colors.milkWhite,
                      color: currentPage === pageNum ? colors.navy : colors.skyBlue,
                      border: `1px solid ${currentPage === pageNum ? colors.skyBlue : colors.skyBluePale}`
                    }}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-skyBlue/10"
                style={{ 
                  backgroundColor: colors.milkWhite,
                  color: colors.skyBlue,
                  border: `1px solid ${colors.skyBlue}`
                }}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Video Categories Overview */}
        {/* <div className="mt-12 rounded-xl p-8 shadow-sm" style={{ 
          backgroundColor: colors.milkWhite,
          border: `1px solid ${colors.skyBluePale}`
        }}>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-3" style={{ color: colors.navy }}>Video Categories</h3>
            <p style={{ color: colors.textLight }}>Explore videos across different categories</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.slice(1).map((category, index) => (
              <div 
                key={index}
                className="text-center p-4 rounded-lg transition-all duration-300 hover:scale-105 cursor-pointer"
                style={{ 
                  backgroundColor: colors.skyBluePale,
                  border: `2px solid ${category.color}`
                }}
                onClick={() => {
                  setSelectedCategory(category.value);
                  setCurrentPage(1);
                }}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3" style={{ 
                  backgroundColor: category.color
                }}>
                  <Play className="w-6 h-6" style={{ color: colors.navy }} />
                </div>
                <div className="font-semibold" style={{ color: colors.navy }}>{category.label}</div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Video;