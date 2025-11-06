import { useQuery, useMutation } from '@apollo/client';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert } from '@/components/ui/alert';
import LoadingSpinner from '@/components/LoadingSpinner';
import { gql } from 'graphql-tag';
import { Trash2, Users } from 'lucide-react';

const GET_ALL_USERS = gql`
  query GetAllUsers {
    allUsers {
      id
      username
      email
      role
      createdAt
    }
  }
`;

const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id)
  }
`;

const AdminUsers = () => {
  const [deleteError, setDeleteError] = useState('');
  const [deleteSuccess, setDeleteSuccess] = useState('');
  const { loading, error, data, refetch } = useQuery(GET_ALL_USERS);

  const [deleteUser] = useMutation(DELETE_USER, {
    onCompleted: () => {
      setDeleteSuccess('کاربر با موفقیت حذف شد');
      setDeleteError('');
      refetch();
      setTimeout(() => setDeleteSuccess(''), 3000);
    },
    onError: (err) => {
      setDeleteError(err.message);
      setDeleteSuccess('');
    }
  });

  const handleDelete = (userId, username) => {
    if (window.confirm(`آیا از حذف کاربر "${username}" مطمئن هستید؟ این عمل غیرقابل بازگشت است.`)) {
      deleteUser({ variables: { id: userId } });
    }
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
          مدیریت کاربران
        </h1>
        <p className="text-[#E0E0E0] transition-colors">مدیریت و حذف کاربران سیستم</p>
      </div>

      {deleteError && (
        <Alert variant="destructive" className="mb-4 animate-fade-in">
          {deleteError}
        </Alert>
      )}

      {deleteSuccess && (
        <Alert className="mb-4 bg-[#1E1E1E] border-[#03DAC6] text-[#03DAC6] animate-fade-in">
          {deleteSuccess}
        </Alert>
      )}

      {loading && (
        <div className="text-center py-16">
          <LoadingSpinner size="lg" />
        </div>
      )}

      {error && (
        <Alert variant="destructive" className="mb-4 animate-fade-in">
          خطا: {error.message}
        </Alert>
      )}

      {!loading && !error && data && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.allUsers.map((user, index) => (
            <Card 
              key={user.id} 
              className="card-animated shadow-card-hover border-[#444444]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-white transition-colors">{user.username}</span>
                  <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                    {user.role === 'admin' ? 'ادمین' : 'کاربر'}
                  </Badge>
                </CardTitle>
                <CardDescription className="text-[#E0E0E0]">{user.email}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#888888] mb-4">
                  تاریخ عضویت: {formatDate(user.createdAt)}
                </p>
                {user.role !== 'admin' && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(user.id, user.username)}
                    className="w-full"
                  >
                    <Trash2 className="h-4 w-4 ml-2" />
                    حذف کاربر
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminUsers;

