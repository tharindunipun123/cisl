import React, { useState } from 'react';
import { Calendar, User, ArrowRight, Search, Tag, Clock } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { mockData } from '../data/mock';

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Extended blog data
  const allPosts = [
    ...mockData.blogPosts,
    {
      id: 4,
      title: "How Legal Technology is Transforming Sri Lankan Law Firms",
      date: "March 3, 2025",
      author: "Nayomi Silva",
      excerpt: "From document automation to AI-powered legal research, see how technology is reshaping the legal landscape in Sri Lanka and what it means for lawyers.",
      image: "https://images.pexels.com/photos/8731031/pexels-photo-8731031.jpeg",
      category: "legal-tech",
      readTime: "8 min read",
      tags: ["Legal Tech", "AI", "Law Firms"]
    },
    {
      id: 5,
      title: "Building Your First React Application: A Complete Guide",
      date: "February 28, 2025",
      author: "Dinesh Fernando",
      excerpt: "Step-by-step tutorial for beginners to build a full-stack React application with modern development practices and deployment strategies.",
      image: "https://images.unsplash.com/photo-1579403124614-197f69d8187b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50fGVufDB8fHx8MTc1Njg3NTIwOXww&ixlib=rb-4.1.0&q=85",
      category: "development",
      readTime: "12 min read",
      tags: ["React", "JavaScript", "Web Development"]
    },
    {
      id: 6,
      title: "Career Opportunities in Legal Compliance and RegTech",
      date: "February 25, 2025",
      author: "Dr. Samitha Rajapaksa",
      excerpt: "Explore the growing field of regulatory technology and compliance, where legal knowledge meets technology innovation in financial services and beyond.",
      image: "https://images.unsplash.com/photo-1660734194655-d5a4ca09d82e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHxTcmklMjBMYW5rYW4lMjBzdHVkZW50c3xlbnwwfHx8fDE3NTY4NzUxOTh8MA&ixlib=rb-4.1.0&q=85",
      category: "career",
      readTime: "6 min read",
      tags: ["RegTech", "Compliance", "Career"]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Posts', count: allPosts.length },
    { id: 'legal-tech', name: 'Legal Technology', count: allPosts.filter(p => p.category === 'legal-tech').length },
    { id: 'development', name: 'Software Development', count: allPosts.filter(p => p.category === 'development').length },
    { id: 'career', name: 'Career Guidance', count: allPosts.filter(p => p.category === 'career').length }
  ];

  const filteredPosts = allPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPost = allPosts[3]; // Featured post

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Legal & Tech Insights</h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto">
              Stay updated with the latest trends, career guidance, and expert insights 
              in law and technology from our industry professionals
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <Badge className="bg-red-600 text-white mb-4">Featured Article</Badge>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div>
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <Calendar size={16} className="mr-2" />
                <span>{featuredPost.date}</span>
                <span className="mx-2">•</span>
                <User size={16} className="mr-2" />
                <span>{featuredPost.author}</span>
                <span className="mx-2">•</span>
                <Clock size={16} className="mr-2" />
                <span>{featuredPost.readTime}</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800 mb-4 leading-tight">
                {featuredPost.title}
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {featuredPost.excerpt}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {featuredPost.tags?.map((tag, index) => (
                  <Badge key={index} variant="outline" className="border-red-600 text-red-600">
                    <Tag size={12} className="mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                Read Full Article
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className={selectedCategory === category.id ? 
                    "bg-red-600 hover:bg-red-700" : 
                    "border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                  }
                >
                  {category.name} ({category.count})
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border border-gray-100"
              >
                {/* Post Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Post Content */}
                <div className="p-6">
                  {/* Post Meta */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <div className="flex items-center">
                      <Calendar size={14} className="mr-1" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock size={14} className="mr-1" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-red-600 transition-colors leading-tight">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags?.slice(0, 2).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs border-gray-300 text-gray-600">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Author */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <User size={14} className="mr-1" />
                      <span>{post.author}</span>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-red-600 hover:text-red-700 p-0 h-auto font-semibold group/btn"
                    >
                      Read More 
                      <ArrowRight size={14} className="ml-1 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No articles found matching your criteria.</p>
              <Button 
                onClick={() => {setSelectedCategory('all'); setSearchTerm('');}}
                className="mt-4 bg-red-600 hover:bg-red-700"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Stay Updated</h2>
          <p className="text-gray-600 mb-8">
            Subscribe to our newsletter to receive the latest articles, career tips, and industry insights directly in your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600"
            />
            <Button className="bg-red-600 hover:bg-red-700 px-6 py-3">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;