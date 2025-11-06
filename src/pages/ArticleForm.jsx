import { useMutation, useQuery } from '@apollo/client';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { gql } from 'graphql-tag';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert } from '@/components/ui/alert';
import LoadingSpinner from '@/components/LoadingSpinner';
import RichTextEditor from '@/components/RichTextEditor';
import ImageUpload from '@/components/ImageUpload';
import { ArrowRight } from 'lucide-react';

const GET_ARTICLE = gql`
  query GetArticle($id: ID!) {
    article(id: $id) {
      id
      title
      content
      category
      tags
      status
      slug
      image
    }
  }
`;

const GET_ARTICLES = gql`
  query GetArticles($filter: String, $userId: ID, $category: String, $status: String, $sortBy: String) {
    articles(filter: $filter, userId: $userId, category: $category, status: $status, sortBy: $sortBy) {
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

const CREATE_ARTICLE = gql`
  mutation CreateArticle(
    $title: String!
    $content: String!
    $category: String!
    $tags: [String!]!
    $status: String!
    $image: String
  ) {
    createArticle(
      title: $title
      content: $content
      category: $category
      tags: $tags
      status: $status
      image: $image
    ) {
      id
      title
      slug
      image
    }
  }
`;

const UPDATE_ARTICLE = gql`
  mutation UpdateArticle(
    $id: ID!
    $title: String
    $content: String
    $category: String
    $tags: [String!]
    $status: String
    $image: String
  ) {
    updateArticle(
      id: $id
      title: $title
      content: $content
      category: $category
      tags: $tags
      status: $status
      image: $image
    ) {
      id
      title
      slug
      image
    }
  }
`;

const articleSchema = z.object({
  title: z.string().min(1, 'عنوان الزامی است'),
  content: z.string().min(1, 'محتوا الزامی است'),
  category: z.string().min(1, 'دسته‌بندی الزامی است'),
  tags: z.string().optional(),
  status: z.enum(['draft', 'published']),
  image: z.string().optional().nullable(),
});

const ArticleForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEditMode = !!id;
  const [error, setError] = useState('');

  const { loading: queryLoading } = useQuery(GET_ARTICLE, {
    variables: { id },
    skip: !isEditMode,
    onCompleted: (data) => {
      if (data && data.article) {
        reset({
          title: data.article.title,
          content: data.article.content,
          category: data.article.category,
          tags: data.article.tags.join(', '),
          status: data.article.status,
          image: data.article.image || null,
        });
      }
    }
  });

  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      status: 'draft',
      image: null
    }
  });

  const [createArticle] = useMutation(CREATE_ARTICLE, {
    refetchQueries: [
      { query: GET_ARTICLES, variables: { userId: user?.id } },
      { query: GET_ARTICLES }
    ],
    awaitRefetchQueries: true,
    onCompleted: (data) => {
      navigate('/dashboard');
    },
    onError: (err) => {
      setError(err.message);
    }
  });

  const [updateArticle] = useMutation(UPDATE_ARTICLE, {
    refetchQueries: [
      { query: GET_ARTICLES, variables: { userId: user?.id } },
      { query: GET_ARTICLES }
    ],
    awaitRefetchQueries: true,
    onCompleted: (data) => {
      navigate('/dashboard');
    },
    onError: (err) => {
      setError(err.message);
    }
  });

  const onSubmit = (data) => {
    setError('');
    const tagsArray = data.tags
      ? data.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
      : [];

    const variables = {
      title: data.title,
      content: data.content,
      category: data.category,
      tags: tagsArray,
      status: data.status,
      image: data.image || null
    };

    if (isEditMode) {
      updateArticle({ variables: { id, ...variables } });
    } else {
      createArticle({ variables });
    }
  };

  if (queryLoading) {
    return (
      <div className="container mx-auto px-4 py-8 bg-[#121212]">
        <div className="text-center py-16">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 bg-[#121212] animate-fade-in">
      <div className="max-w-2xl mx-auto">
        <Card className="card-animated shadow-card-hover">
          <CardHeader>
            <CardTitle className="bg-gradient-to-r from-white to-[#E0E0E0] bg-clip-text text-transparent">
              {isEditMode ? 'ویرایش مطلب' : 'ایجاد مطلب جدید'}
            </CardTitle>
            <CardDescription>لطفاً اطلاعات مطلب را وارد کنید</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {error && (
                <Alert variant="destructive">{error}</Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="title">عنوان *</Label>
                <Input
                  id="title"
                  {...register('title')}
                  placeholder="عنوان مطلب را وارد کنید"
                />
                {errors.title && (
                  <p className="text-sm text-destructive">{errors.title.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">محتوا *</Label>
                <Controller
                  name="content"
                  control={control}
                  render={({ field }) => (
                    <RichTextEditor
                      value={field.value || ''}
                      onChange={field.onChange}
                    />
                  )}
                />
                {errors.content && (
                  <p className="text-sm text-destructive">{errors.content.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Controller
                  name="image"
                  control={control}
                  render={({ field }) => (
                    <ImageUpload
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">دسته‌بندی *</Label>
                <Input
                  id="category"
                  {...register('category')}
                  placeholder="دسته‌بندی را وارد کنید"
                />
                {errors.category && (
                  <p className="text-sm text-destructive">{errors.category.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">برچسب‌ها</Label>
                <Input
                  id="tags"
                  {...register('tags')}
                  placeholder="برچسب‌ها را با کاما جدا کنید (مثال: React, GraphQL, JavaScript)"
                />
                <p className="text-sm text-[#888888]">
                  برچسب‌ها را با کاما جدا کنید
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">وضعیت</Label>
                <select
                  id="status"
                  {...register('status')}
                  className="flex h-10 w-full rounded-md border border-[#444444] bg-[#121212] px-3 py-2 text-sm text-[#E0E0E0] ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BB86FC] focus-visible:ring-offset-2"
                >
                  <option value="draft">پیش‌نویس</option>
                  <option value="published">منتشر شده</option>
                </select>
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" disabled={isSubmitting} className="flex-1 btn-glow">
                  {isSubmitting ? 'در حال ذخیره...' : isEditMode ? 'ذخیره تغییرات' : 'ایجاد مطلب'}
                  <ArrowRight className="h-4 w-4 mr-2" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/dashboard')}
                >
                  انصراف
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ArticleForm;
