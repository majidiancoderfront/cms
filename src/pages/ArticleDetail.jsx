import { useQuery, useMutation } from '@apollo/client';
import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/alert';
import LoadingSpinner from '@/components/LoadingSpinner';
import { gql } from 'graphql-tag';
import { ArrowRight, Edit, Trash2, X } from 'lucide-react';

const GET_ARTICLE = gql`
  query GetArticle($id: ID!) {
    article(id: $id) {
      id
      title
      slug
      content
      category
      tags
      status
      createdAt
      image
    }
  }
`;

const DELETE_ARTICLE = gql`
  mutation DeleteArticle($id: ID!) {
    deleteArticle(id: $id)
  }
`;

const GET_ARTICLES = gql`
  query GetArticles($filter: String, $userId: ID) {
    articles(filter: $filter, userId: $userId) {
      id
      title
      slug
      category
      tags
      status
      createdAt
    }
  }
`;

const ArticleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [deleteError, setDeleteError] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const { loading, error, data } = useQuery(GET_ARTICLE, {
    variables: { id }
  });

  const [deleteArticle, { loading: deleteLoading }] = useMutation(DELETE_ARTICLE, {
    refetchQueries: [{ query: GET_ARTICLES }],
    awaitRefetchQueries: true,
    onCompleted: () => {
      navigate('/dashboard');
    },
    onError: (err) => {
      setDeleteError(err.message);
    }
  });

  const handleDelete = () => {
    deleteArticle({ variables: { id } });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 bg-[#121212]">
        <div className="text-center py-16">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 bg-[#121212]">
        <Alert variant="destructive">خطا: {error.message}</Alert>
      </div>
    );
  }

  if (!data || !data.article) {
    return (
      <div className="container mx-auto px-4 py-8 bg-[#121212]">
        <Alert>مطلب یافت نشد.</Alert>
      </div>
    );
  }

  const { article } = data;

  return (
    <div className="container mx-auto px-4 py-8 bg-[#121212] animate-fade-in">
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="flex justify-between items-center animate-slide-in">
          <Link to="/dashboard">
            <Button variant="outline">
              <ArrowRight className="h-4 w-4 ml-2" />
              بازگشت به لیست
            </Button>
          </Link>
          <div className="flex gap-2">
            <Link to={`/dashboard/edit/${article.id}`}>
              <Button variant="outline">
                <Edit className="h-4 w-4 ml-2" />
                ویرایش
              </Button>
            </Link>
            {!showDeleteConfirm ? (
              <Button
                variant="destructive"
                onClick={() => setShowDeleteConfirm(true)}
              >
                <Trash2 className="h-4 w-4 ml-2" />
                حذف
              </Button>
            ) : (
              <div className="flex gap-2 animate-fade-in">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleDelete}
                  disabled={deleteLoading}
                >
                  {deleteLoading ? 'در حال حذف...' : 'تأیید حذف'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowDeleteConfirm(false)}
                >
                  <X className="h-4 w-4 ml-2" />
                  انصراف
                </Button>
              </div>
            )}
          </div>
        </div>

        {deleteError && (
          <Alert variant="destructive" className="animate-fade-in">{deleteError}</Alert>
        )}

        <Card className="card-animated shadow-card-hover" style={{ animationDelay: '0.1s' }}>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <CardTitle className="text-2xl mb-2 bg-gradient-to-r from-white to-[#E0E0E0] bg-clip-text text-transparent">
                  {article.title}
                </CardTitle>
                <CardDescription>
                  تاریخ ایجاد: {formatDate(article.createdAt)}
                </CardDescription>
              </div>
              <Badge variant={article.status === 'published' ? 'default' : 'outline'}>
                {article.status === 'published' ? 'منتشر شده' : 'پیش‌نویس'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <span className="font-semibold text-[#E0E0E0]">دسته‌بندی:</span>{' '}
              <Badge variant="secondary">{article.category}</Badge>
            </div>

            <div>
              <span className="font-semibold text-[#E0E0E0]">برچسب‌ها:</span>{' '}
              <div className="flex flex-wrap gap-2 mt-2">
                {article.tags.map((tag, index) => (
                  <Badge key={index} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="border-t pt-4 border-[#444444]">
              <h3 className="font-semibold mb-3 text-white">محتوا:</h3>
              {article.image && (
                <div className="mb-4 rounded-lg overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-auto max-h-96 object-cover"
                  />
                </div>
              )}
              <div 
                className="p-4 rounded-lg bg-[#1E1E1E] border border-[#444444] text-[#E0E0E0] transition-all duration-300 hover:border-[#444444]/80 prose prose-invert prose-headings:text-white prose-a:text-[#03DAC6] prose-strong:text-white max-w-none"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ArticleDetail;
