import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert } from '@/components/ui/alert';
import { gql } from 'graphql-tag';

const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        username
        email
        role
      }
    }
  }
`;

const loginSchema = z.object({
  email: z.string().email('ایمیل معتبر نیست'),
  password: z.string().min(1, 'رمز عبور را وارد کنید'),
});

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState('');

  const [loginMutation, { loading }] = useMutation(LOGIN_MUTATION, {
    onCompleted: (data) => {
      login(data.login.token, data.login.user);
      const redirectTo = data.login.user.role === 'admin' ? '/admin' : '/dashboard';
      navigate(redirectTo);
    },
    onError: (err) => {
      setError(err.message);
    }
  });

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = (data) => {
    setError('');
    loginMutation({
      variables: {
        email: data.email,
        password: data.password
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#121212] p-4">
      <Card className="w-full max-w-md card-animated shadow-card-hover">
        <CardHeader>
          <CardTitle className="bg-gradient-to-r from-white to-[#E0E0E0] bg-clip-text text-transparent">
            ورود
          </CardTitle>
          <CardDescription>به حساب کاربری خود وارد شوید</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">{error}</Alert>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="email">ایمیل</Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="ایمیل خود را وارد کنید"
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">رمز عبور</Label>
              <Input
                id="password"
                type="password"
                {...register('password')}
                placeholder="رمز عبور خود را وارد کنید"
              />
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password.message}</p>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button type="submit" className="w-full btn-glow" disabled={loading}>
              {loading ? 'در حال ورود...' : 'ورود'}
            </Button>
            <p className="text-sm text-center text-[#E0E0E0]">
              حساب ندارید؟{' '}
              <Link to="/register" className="text-[#03DAC6] hover:text-[#03DAC6] hover:opacity-80 hover:underline transition-all duration-300 link-hover">
                ثبت نام کنید
              </Link>
            </p>
            <div className="mt-4 p-3 bg-[#1E1E1E] border border-[#444444] rounded text-xs space-y-1 text-[#E0E0E0] transition-all duration-300 hover:border-[#444444]/80">
              <p className="font-semibold text-white">حساب‌های تست:</p>
              <p>ادمین: admin@example.com / admin123</p>
              <p>کاربر: user1@example.com / user123</p>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default Login;

