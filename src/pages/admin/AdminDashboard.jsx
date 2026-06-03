import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Images, 
  Megaphone, 
  Briefcase, 
  Video, 
  BarChart3,
  LogOut,
  User,
  FileText,
  Edit3,
  BookOpen,
  Clock
} from 'lucide-react';

const AdminDashboard = () => {
  const { admin, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  // Dashboard modules data (updated with Blog)
  const modules = [
    {
      title: 'Gallery Management',
      description: 'Manage gallery images and categories',
      icon: <Images className="w-8 h-8" />,
      path: '/admin/gallery',
      color: 'bg-blue-500'
    },
    {
      title: 'Announcements',
      description: 'Create and manage announcements',
      icon: <Megaphone className="w-8 h-8" />,
      path: '/admin/announcements',
      color: 'bg-green-500'
    },
    {
      title: 'Blog Management',
      description: 'Write and manage blog posts',
      icon: <FileText className="w-8 h-8" />,
      path: '/admin/blogs',
      color: 'bg-orange-500'
    },
    {
      title: 'Careers',
      description: 'Manage job openings and applications',
      icon: <Briefcase className="w-8 h-8" />,
      path: '/admin/careers',
      color: 'bg-purple-500'
    },
    {
      title: 'Video Management',
      description: 'Upload and manage video content',
      icon: <Video className="w-8 h-8" />,
      path: '/admin/videos',
      color: 'bg-red-500'
    }
  ];

  // Stats data (updated with Blog)
  const stats = [
    { title: 'Total Gallery Items', value: '--', icon: <Images className="w-5 h-5" /> },
    { title: 'Active Announcements', value: '--', icon: <Megaphone className="w-5 h-5" /> },
    { title: 'Blog Posts', value: '--', icon: <FileText className="w-5 h-5" /> },
    { title: 'Open Positions', value: '--', icon: <Briefcase className="w-5 h-5" /> },
    { title: 'Total Videos', value: '--', icon: <Video className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-600">Complete Management Portal</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gray-50 px-4 py-2 rounded-full">
                <div className="p-1.5 bg-blue-100 rounded-full">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">{admin?.username}</p>
                  <p className="text-xs text-gray-500">Administrator</p>
                </div>
              </div>
              
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all shadow-sm"
              >
                <LogOut className="w-4 h-4" />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Welcome back, {admin?.username}!
              </h2>
              <p className="text-gray-600">
                Manage your website content, announcements, blog posts, careers, and videos from this dashboard.
              </p>
            </div>
            <div className="text-sm text-gray-500 bg-white px-4 py-2 rounded-lg border border-gray-200">
              Last login: Today at {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </div>
          </div>
        </div>

        {/* Management Modules - Updated with Blog */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <div className="p-1.5 bg-gray-900 rounded">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            Management Modules
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {modules.map((module, index) => (
              <Link
                key={index}
                to={module.path}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${module.color} bg-opacity-10`}>
                      <div className={module.color.replace('bg-', 'text-')}>
                        {module.icon}
                      </div>
                    </div>
                    <span className="text-xs font-medium px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                      Manage →
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {module.description}
                  </p>
                  
                  <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${module.color} transition-all duration-500 group-hover:w-full`}
                      style={{ width: '60%' }}
                    ></div>
                  </div>
                </div>
                
                <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
                  <div className="text-xs text-gray-500">
                    Click to access module
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Blog Quick Actions - New Section */}
        <div className="mb-8 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-6 border border-orange-200">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-500 rounded-lg">
                <Edit3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Blog Management Quick Actions</h3>
                <p className="text-sm text-gray-600">Create, edit, and manage your blog content</p>
              </div>
            </div>
            <Link
              to="/admin/blog/create"
              className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors shadow-sm"
            >
              <FileText className="w-4 h-4" />
              <span className="font-medium">Create New Post</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            <div className="bg-white rounded-lg p-4 border border-orange-100">
              <div className="flex items-center justify-between mb-2">
                <BookOpen className="w-5 h-5 text-orange-500" />
                <span className="text-xs font-medium text-orange-600">Drafts</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">3</div>
              <div className="text-sm text-gray-500">Awaiting publication</div>
            </div>
            
            <div className="bg-white rounded-lg p-4 border border-orange-100">
              <div className="flex items-center justify-between mb-2">
                <Clock className="w-5 h-5 text-orange-500" />
                <span className="text-xs font-medium text-orange-600">Scheduled</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">2</div>
              <div className="text-sm text-gray-500">Posts scheduled</div>
            </div>
            
            <div className="bg-white rounded-lg p-4 border border-orange-100">
              <div className="flex items-center justify-between mb-2">
                <FileText className="w-5 h-5 text-orange-500" />
                <span className="text-xs font-medium text-orange-600">Published</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">24</div>
              <div className="text-sm text-gray-500">Total posts</div>
            </div>
            
            <div className="bg-white rounded-lg p-4 border border-orange-100">
              <div className="flex items-center justify-between mb-2">
                <Megaphone className="w-5 h-5 text-orange-500" />
                <span className="text-xs font-medium text-orange-600">Categories</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">5</div>
              <div className="text-sm text-gray-500">Blog categories</div>
            </div>
          </div>
        </div>

        {/* Quick Stats - Updated with Blog Stats */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <div className="p-1.5 bg-gray-900 rounded">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            Quick Statistics
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-5 border border-gray-100 hover:border-gray-200 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <div className="text-gray-600">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="text-xs font-medium px-2 py-1 bg-blue-50 text-blue-600 rounded-full">
                    View
                  </div>
                </div>
                
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">
                  {stat.title}
                </div>
                
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Updated: Today</span>
                    <span>↗</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity - Updated with Blog Activity */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <div className="p-1.5 bg-gray-900 rounded">
                <Clock className="w-5 h-5 text-white" />
              </div>
              Recent Activity
            </h2>
            <div className="space-y-4">
              {[
                { action: 'Blog post published: "Getting Started Guide"', time: '1 hour ago', user: 'You', type: 'blog' },
                { action: 'Gallery item added: "Team Photos"', time: '2 hours ago', user: 'You', type: 'gallery' },
                { action: 'New announcement: "Holiday Schedule"', time: '5 hours ago', user: 'You', type: 'announcement' },
                { action: 'Blog draft created: "Tips & Tricks"', time: '6 hours ago', user: 'You', type: 'blog' },
                { action: 'Career post updated: "Senior Developer"', time: 'Yesterday', user: 'You', type: 'career' },
                { action: 'Video uploaded: "Product Demo"', time: '2 days ago', user: 'You', type: 'video' }
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.type === 'blog' ? 'bg-orange-500' :
                      activity.type === 'gallery' ? 'bg-blue-500' :
                      activity.type === 'announcement' ? 'bg-green-500' :
                      activity.type === 'career' ? 'bg-purple-500' : 'bg-red-500'
                    }`}></div>
                    <div>
                      <p className="font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-500">by {activity.user}</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Blog Posts */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <div className="p-1.5 bg-gray-900 rounded">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              Popular Blog Posts
            </h2>
            <div className="space-y-4">
              {[
                { title: '10 Tips for Better Productivity', views: '1.2K', comments: 24, date: '2 days ago' },
                { title: 'Understanding React Hooks', views: '856', comments: 12, date: '5 days ago' },
                { title: 'Web Development Trends 2024', views: '2.1K', comments: 45, date: '1 week ago' },
                { title: 'Getting Started with TypeScript', views: '654', comments: 8, date: '2 weeks ago' }
              ].map((post, index) => (
                <div key={index} className="p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-medium text-gray-900 hover:text-orange-600 cursor-pointer">
                      {post.title}
                    </h3>
                    <span className="text-xs text-gray-500">{post.date}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{post.views} views</span>
                    <span>{post.comments} comments</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Link to="/admin/blog" className="text-sm font-medium text-orange-600 hover:text-orange-700">
                View all blog posts →
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200">
            <h3 className="font-bold text-gray-900 mb-3">Need Help?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Check our documentation or contact support for assistance.
            </p>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
              View Documentation →
            </button>
          </div>
          
          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-5 border border-green-200">
            <h3 className="font-bold text-gray-900 mb-3">System Status</h3>
            <p className="text-sm text-gray-600 mb-4">
              All systems operational. No issues reported.
            </p>
            <div className="flex items-center text-sm text-green-600">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              Status: Normal
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-5 border border-purple-200">
            <h3 className="font-bold text-gray-900 mb-3">Upcoming Tasks</h3>
            <p className="text-sm text-gray-600 mb-4">
              5 pending tasks need your attention.
            </p>
            <button className="text-sm font-medium text-purple-600 hover:text-purple-700">
              View Tasks →
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-gray-200 bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-600">
              © {new Date().getFullYear()} Admin Dashboard v1.0
            </div>
            <div className="flex space-x-4">
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900">Privacy Policy</a>
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900">Terms of Service</a>
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AdminDashboard;