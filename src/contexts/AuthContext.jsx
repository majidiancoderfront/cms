import React, { createContext, useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { useQuery } from '@apollo/client';
import { gql } from 'graphql-tag';

const GET_ME = gql`
  query GetMe {
    me {
      id
      username
      email
      role
    }
  }
`;

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(Cookies.get('token') || null);
  const [user, setUser] = useState(null);

  const { data, loading, error, refetch } = useQuery(GET_ME, {
    skip: !token,
    context: {
      headers: {
        authorization: token ? `Bearer ${token}` : ''
      }
    },
    onCompleted: (data) => {
      if (data && data.me) {
        setUser(data.me);
      }
    },
    onError: () => {
      // Token is invalid
      setToken(null);
      setUser(null);
      Cookies.remove('token');
    }
  });

  const login = (newToken, userData) => {
    setToken(newToken);
    setUser(userData);
    Cookies.set('token', newToken, { expires: 7 });
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    Cookies.remove('token');
  };

  const value = {
    token,
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!token && !!user,
    isAdmin: user?.role === 'admin',
    refetchUser: refetch
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

