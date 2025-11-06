import { useQuery } from '@apollo/client';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert } from '@/components/ui/alert';
import LoadingSpinner from '@/components/LoadingSpinner';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import { gql } from 'graphql-tag';
import { Search, Eye, Users, FileText, Filter } from 'lucide-react';

const GET_ALL_ARTICLES = gql`
  query GetAllArticles($category: String, $status: String, $sortBy: String, $searchInContent: String) {
    allArticles(category: $category, status: $status, sortBy: $sortBy, searchInContent: $searchInContent) {
      id
      title
      slug
      category
      tags
      status
      image
      author {
        username
        email
      }
      createdAt
    }
  }
`;

const GET_CATEGORIES = gql`
  query GetCategories {
    categories
  }
`;

const AdminPanel = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [searchInContent, setSearchInContent] = useState('');

  const { loading, error, data, refetch } = useQuery(GET_ALL_ARTICLES, {
    variables: {
      category: categoryFilter || null,
      status: statusFilter || null,
      sortBy: sortBy === 'oldest' ? 'oldest' : null,
      searchInContent: searchInContent || null
    }
  });

  const { data: categoriesData } = useQuery(GET_CATEGORIES);

  useEffect(() => {
    refetch({
      category: categoryFilter || null,
      status: statusFilter || null,
      sortBy: sortBy === 'oldest' ? 'oldest' : null,
      searchInContent: searchInContent || null
    });
  }, [categoryFilter, statusFilter, sortBy, searchInContent, refetch]);

  const filteredArticles = data?.allArticles?.filter(article => {
    if (!searchTerm) return true;
    const lowerSearch = searchTerm.toLowerCase();
    return (
      article.title.toLowerCase().includes(lowerSearch) ||
      article.tags.some(tag => tag.toLowerCase().includes(lowerSearch)) ||
      article.author?.username.toLowerCase().includes(lowerSearch)
    );
  }) || [];

  const clearFilters = () => {
    setCategoryFilter('');
    setStatusFilter('');
    setSortBy('newest');
    setSearchInContent('');
    setSearchTerm('');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-[#121212] animate-fade-in">
      <div className="mb-6 animate-slide-in">
        <h1 className="text-3xl font-bold mb-2 text-white bg-gradient-to-r from-white to-[#E0E0E0] bg-clip-text text-transparent">
          پنل مدیریت
        </h1>
        <p className="text-[#E0E0E0] transition-colors">مدیریت تمام مطالب و کاربران</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="card-animated shadow-card-hover" style={{ animationDelay: '0.1s' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#E0E0E0]">کل مطالب</CardTitle>
            <FileText className="h-4 w-4 text-[#888888] transition-colors" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{data?.allArticles?.length || 0}</div>
          </CardContent>
        </Card>
        <Card className="card-animated shadow-card-hover" style={{ animationDelay: '0.2s' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#E0E0E0]">مطالب منتشر شده</CardTitle>
            <FileText className="h-4 w-4 text-[#03DAC6] transition-colors" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">
              {data?.allArticles?.filter(a => a.status === 'published').length || 0}
            </div>
          </CardContent>
        </Card>
        <Card className="card-animated shadow-card-hover" style={{ animationDelay: '0.3s' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#E0E0E0]">کاربران</CardTitle>
            <Users className="h-4 w-4 text-[#888888] transition-colors" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">-</div>
          </CardContent>
        </Card>
      </div>

      <div className="mb-6 animate-slide-in" style={{ animationDelay: '0.4s' }}>
        <div className="flex gap-2 mb-4">
          <Input
            type="text"
            placeholder="جستجو بر اساس عنوان، برچسب یا نویسنده..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-md"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4 ml-2" />
            فیلتر
          </Button>
        </div>

        {showFilters && (
          <div className="bg-[#1E1E1E] border border-[#444444] rounded-lg p-4 mb-4 space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#E0E0E0]">دسته‌بندی</label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-[#444444] bg-[#121212] px-3 py-2 text-sm text-[#E0E0E0] ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BB86FC] focus-visible:ring-offset-2"
                >
                  <option value="">همه دسته‌بندی‌ها</option>
                  {categoriesData?.categories?.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#E0E0E0]">وضعیت</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-[#444444] bg-[#121212] px-3 py-2 text-sm text-[#E0E0E0] ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BB86FC] focus-visible:ring-offset-2"
                >
                  <option value="">همه وضعیت‌ها</option>
                  <option value="published">منتشر شده</option>
                  <option value="draft">پیش‌نویس</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#E0E0E0]">مرتب‌سازی</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-[#444444] bg-[#121212] px-3 py-2 text-sm text-[#E0E0E0] ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BB86FC] focus-visible:ring-offset-2"
                >
                  <option value="newest">جدیدترین</option>
                  <option value="oldest">قدیمی‌ترین</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#E0E0E0]">جستجو در محتوا</label>
                <Input
                  type="text"
                  placeholder="جستجو در محتوا..."
                  value={searchInContent}
                  onChange={(e) => setSearchInContent(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={clearFilters} size="sm">
                پاک کردن فیلترها
              </Button>
            </div>
          </div>
        )}
      </div>

      {loading && (
        <div className="text-center py-16">
          <LoadingSkeleton count={6} />
        </div>
      )}

      {error && (
        <Alert variant="destructive" className="mb-4 animate-fade-in">
          خطا: {error.message}
        </Alert>
      )}

      {!loading && !error && filteredArticles.length === 0 ? (
        <Alert className="animate-fade-in">
          <p className="text-[#E0E0E0]">مطلبی یافت نشد.</p>
        </Alert>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredArticles.map((article, index) => (
            <Card 
              key={article.id} 
              className="card-animated shadow-card-hover border-[#444444]"
              style={{ animationDelay: `${(index + 1) * 0.1}s` }}
            >
              {article.image && (
                <div className="w-full h-48 overflow-hidden rounded-t-lg">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="line-clamp-2 text-white transition-colors hover:text-[#03DAC6]">{article.title}</CardTitle>
                <CardDescription className="text-[#E0E0E0]">
                  نویسنده: {article.author?.username || 'نامشخص'}
                </CardDescription>
                <CardDescription className="text-xs text-[#888888]">
                  تاریخ: {formatDate(article.createdAt)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-2">
                  <Badge variant="secondary">{article.category}</Badge>
                  <Badge variant={article.status === 'published' ? 'default' : 'outline'}>
                    {article.status === 'published' ? 'منتشر شده' : 'پیش‌نویس'}
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-1">
                  {article.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;

