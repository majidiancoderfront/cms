import { useQuery } from '@apollo/client';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert } from '@/components/ui/alert';
import LoadingSpinner from '@/components/LoadingSpinner';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import { gql } from 'graphql-tag';
import { Plus, Search, Eye, Filter, SortAsc, SortDesc } from 'lucide-react';

const GET_ARTICLES = gql`
  query GetArticles($filter: String, $userId: ID, $category: String, $status: String, $sortBy: String, $searchInContent: String) {
    articles(filter: $filter, userId: $userId, category: $category, status: $status, sortBy: $sortBy, searchInContent: $searchInContent) {
      id
      title
      slug
      category
      tags
      status
      createdAt
      image
    }
  }
`;

const GET_CATEGORIES = gql`
  query GetCategories {
    categories
  }
`;

const Dashboard = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [searchInContent, setSearchInContent] = useState('');

  const { loading, error, data, refetch } = useQuery(GET_ARTICLES, {
    variables: { 
      filter: searchTerm || null, 
      userId: user?.id,
      category: categoryFilter || null,
      status: statusFilter || null,
      sortBy: sortBy === 'oldest' ? 'oldest' : null,
      searchInContent: searchInContent || null
    }
  });

  const { data: categoriesData } = useQuery(GET_CATEGORIES);

  useEffect(() => {
    refetch({
      filter: searchTerm || null,
      userId: user?.id,
      category: categoryFilter || null,
      status: statusFilter || null,
      sortBy: sortBy === 'oldest' ? 'oldest' : null,
      searchInContent: searchInContent || null
    });
  }, [categoryFilter, statusFilter, sortBy, searchInContent, refetch, user?.id]);

  const handleSearch = (e) => {
    e.preventDefault();
    refetch({ 
      filter: searchTerm || null, 
      userId: user?.id,
      category: categoryFilter || null,
      status: statusFilter || null,
      sortBy: sortBy === 'oldest' ? 'oldest' : null,
      searchInContent: searchInContent || null
    });
  };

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
      <div className="flex justify-between items-center mb-6 animate-slide-in">
        <div>
          <h1 className="text-3xl font-bold text-white bg-gradient-to-r from-white to-[#E0E0E0] bg-clip-text text-transparent">
            پنل کاربر
          </h1>
          <p className="text-[#E0E0E0] mt-2 transition-colors">خوش آمدید {user?.username}</p>
        </div>
        <Link to="/dashboard/create">
          <Button className="btn-glow">
            <Plus className="h-4 w-4 ml-2" />
            ایجاد مطلب جدید
          </Button>
        </Link>
      </div>

      <form onSubmit={handleSearch} className="mb-6 animate-slide-in" style={{ animationDelay: '0.1s' }}>
        <div className="flex gap-2 mb-4">
          <Input
            type="text"
            placeholder="جستجو بر اساس عنوان یا برچسب..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" variant="outline">
            <Search className="h-4 w-4 ml-2" />
            جستجو
          </Button>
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
      </form>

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

      {!loading && !error && data && data.articles.length === 0 ? (
        <Alert className="animate-fade-in">
          <p className="text-[#E0E0E0]">مطلبی یافت نشد.</p>
        </Alert>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data && data.articles.map((article, index) => (
            <Card 
              key={article.id} 
              className="card-animated shadow-card-hover border-[#444444]"
              style={{ animationDelay: `${index * 0.1}s` }}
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
                  تاریخ ایجاد: {formatDate(article.createdAt)}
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
              <CardFooter>
                <Link to={`/dashboard/article/${article.slug}`} className="w-full">
                  <Button variant="outline" className="w-full">
                    <Eye className="h-4 w-4 ml-2" />
                    مشاهده جزئیات
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;

