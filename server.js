const express = require('express');
const { ApolloServer, gql } = require('apollo-server-express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('فقط تصاویر مجاز هستند!'));
    }
  }
});

const JWT_SECRET = 'your-secret-key-change-in-production';

// Sample data
let users = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@example.com',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin',
    createdAt: new Date('2024-01-01').toISOString()
  },
  {
    id: '2',
    username: 'user1',
    email: 'user1@example.com',
    password: bcrypt.hashSync('user123', 10),
    role: 'user',
    createdAt: new Date('2024-01-02').toISOString()
  }
];

// Helper function to create slug from title
const createSlug = (title) => {
  return title
    .toLowerCase()
    .replace(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFFa-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 100);
};

let articles = [
  {
    id: '1',
    title: 'مقاله نمونه اول',
    slug: 'maghaleh-namoneh-aval',
    content: 'این محتوای مقاله نمونه اول است.',
    category: 'فناوری',
    tags: ['React', 'GraphQL'],
    status: 'published',
    image: null,
    authorId: '2',
    createdAt: new Date('2024-01-15').toISOString()
  },
  {
    id: '2',
    title: 'مقاله نمونه دوم',
    slug: 'maghaleh-namoneh-dovom',
    content: 'این محتوای مقاله نمونه دوم است.',
    category: 'طراحی',
    tags: ['UI', 'UX'],
    status: 'draft',
    image: null,
    authorId: '2',
    createdAt: new Date('2024-01-16').toISOString()
  }
];

// Helper function to get user from token
const getUserFromToken = (req) => {
  const token = req.headers.authorization || '';
  if (!token) return null;
  
  try {
    const decoded = jwt.verify(token.replace('Bearer ', ''), JWT_SECRET);
    return users.find(u => u.id === decoded.userId);
  } catch (error) {
    return null;
  }
};

// GraphQL Schema
const typeDefs = gql`
  type User {
    id: ID!
    username: String!
    email: String!
    role: String!
    createdAt: String!
  }

  type Article {
    id: ID!
    title: String!
    slug: String!
    content: String!
    category: String!
    tags: [String!]!
    status: String!
    image: String
    authorId: ID!
    author: User
    createdAt: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    me: User
    articles(
      filter: String
      userId: ID
      category: String
      status: String
      sortBy: String
      searchInContent: String
    ): [Article!]!
    article(id: ID!): Article
    articleBySlug(slug: String!): Article
    allUsers: [User!]!
    allArticles(
      category: String
      status: String
      sortBy: String
      searchInContent: String
    ): [Article!]!
    categories: [String!]!
  }

  type Mutation {
    register(
      username: String!
      email: String!
      password: String!
    ): AuthPayload!
    
    login(
      email: String!
      password: String!
    ): AuthPayload!
    
    createArticle(
      title: String!
      content: String!
      category: String!
      tags: [String!]!
      status: String!
      image: String
    ): Article!
    
    updateArticle(
      id: ID!
      title: String
      content: String
      category: String
      tags: [String!]
      status: String
      image: String
    ): Article!
    
    deleteArticle(id: ID!): Boolean!
    
    deleteUser(id: ID!): Boolean!
  }
`;

// Resolvers
const resolvers = {
  Query: {
    me: (parent, args, { user }) => {
      if (!user) throw new Error('Authentication required');
      return user;
    },
    articles: (parent, { filter, userId, category, status, sortBy, searchInContent }, { user }) => {
      let filteredArticles = articles;
      
      // If userId is provided, filter by userId
      if (userId) {
        filteredArticles = filteredArticles.filter(a => a.authorId === userId);
      } else if (user && user.role === 'user') {
        // Regular users can only see their own articles
        filteredArticles = filteredArticles.filter(a => a.authorId === user.id);
      }
      
      // Filter by category
      if (category) {
        filteredArticles = filteredArticles.filter(a => a.category === category);
      }
      
      // Filter by status
      if (status) {
        filteredArticles = filteredArticles.filter(a => a.status === status);
      }
      
      // Apply search filter (title and tags)
      if (filter) {
        const lowerFilter = filter.toLowerCase();
        filteredArticles = filteredArticles.filter(
          article =>
            article.title.toLowerCase().includes(lowerFilter) ||
            article.tags.some(tag => tag.toLowerCase().includes(lowerFilter))
        );
      }
      
      // Search in content
      if (searchInContent) {
        const lowerSearch = searchInContent.toLowerCase();
        filteredArticles = filteredArticles.filter(
          article => article.content.toLowerCase().includes(lowerSearch)
        );
      }
      
      // Sort
      if (sortBy === 'oldest') {
        filteredArticles = filteredArticles.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      } else {
        // Default: newest first
        filteredArticles = filteredArticles.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
      
      return filteredArticles;
    },
    article: (parent, { id }, { user }) => {
      const article = articles.find(a => a.id === id || a.slug === id);
      if (!article) return null;
      
      // Users can only see their own articles unless admin
      if (user && user.role === 'user' && article.authorId !== user.id) {
        throw new Error('Access denied');
      }
      
      return article;
    },
    articleBySlug: (parent, { slug }, { user }) => {
      const article = articles.find(a => a.slug === slug);
      if (!article) return null;
      
      // Users can only see their own articles unless admin
      if (user && user.role === 'user' && article.authorId !== user.id) {
        throw new Error('Access denied');
      }
      
      return article;
    },
    allUsers: (parent, args, { user }) => {
      if (!user || user.role !== 'admin') {
        throw new Error('Admin access required');
      }
      return users;
    },
    allArticles: (parent, { category, status, sortBy, searchInContent }, { user }) => {
      if (!user || user.role !== 'admin') {
        throw new Error('Admin access required');
      }
      
      let filteredArticles = [...articles];
      
      // Filter by category
      if (category) {
        filteredArticles = filteredArticles.filter(a => a.category === category);
      }
      
      // Filter by status
      if (status) {
        filteredArticles = filteredArticles.filter(a => a.status === status);
      }
      
      // Search in content
      if (searchInContent) {
        const lowerSearch = searchInContent.toLowerCase();
        filteredArticles = filteredArticles.filter(
          article => article.content.toLowerCase().includes(lowerSearch)
        );
      }
      
      // Sort
      if (sortBy === 'oldest') {
        filteredArticles = filteredArticles.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      } else {
        // Default: newest first
        filteredArticles = filteredArticles.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
      
      return filteredArticles;
    },
    categories: () => {
      const uniqueCategories = [...new Set(articles.map(a => a.category))];
      return uniqueCategories.sort();
    }
  },
  Article: {
    author: (parent) => {
      return users.find(u => u.id === parent.authorId);
    }
  },
  Mutation: {
    register: (parent, { username, email, password }) => {
      // Check if user exists
      if (users.find(u => u.email === email || u.username === username)) {
        throw new Error('User already exists');
      }
      
      const hashedPassword = bcrypt.hashSync(password, 10);
      const newUser = {
        id: String(users.length + 1),
        username,
        email,
        password: hashedPassword,
        role: 'user',
        createdAt: new Date().toISOString()
      };
      users.push(newUser);
      
      const token = jwt.sign({ userId: newUser.id }, JWT_SECRET);
      return {
        token,
        user: { ...newUser, password: undefined }
      };
    },
    login: (parent, { email, password }) => {
      const user = users.find(u => u.email === email);
      if (!user || !bcrypt.compareSync(password, user.password)) {
        throw new Error('Invalid credentials');
      }
      
      const token = jwt.sign({ userId: user.id }, JWT_SECRET);
      return {
        token,
        user: { ...user, password: undefined }
      };
    },
    createArticle: (parent, args, { user }) => {
      if (!user) throw new Error('Authentication required');
      
      const slug = createSlug(args.title);
      // Ensure slug is unique
      let uniqueSlug = slug;
      let counter = 1;
      while (articles.some(a => a.slug === uniqueSlug)) {
        uniqueSlug = `${slug}-${counter}`;
        counter++;
      }
      
      const newArticle = {
        id: String(articles.length + 1),
        ...args,
        slug: uniqueSlug,
        authorId: user.id,
        image: args.image || null,
        createdAt: new Date().toISOString()
      };
      articles.push(newArticle);
      return newArticle;
    },
    updateArticle: (parent, { id, ...args }, { user }) => {
      if (!user) throw new Error('Authentication required');
      
      const index = articles.findIndex(article => article.id === id || article.slug === id);
      if (index === -1) {
        throw new Error('Article not found');
      }
      
      const article = articles[index];
      
      // Users can only update their own articles unless admin
      if (user.role !== 'admin' && article.authorId !== user.id) {
        throw new Error('Access denied');
      }
      
      // Update slug if title changed
      let updatedSlug = article.slug;
      if (args.title && args.title !== article.title) {
        updatedSlug = createSlug(args.title);
        // Ensure slug is unique
        let uniqueSlug = updatedSlug;
        let counter = 1;
        while (articles.some((a, i) => i !== index && a.slug === uniqueSlug)) {
          uniqueSlug = `${updatedSlug}-${counter}`;
          counter++;
        }
        updatedSlug = uniqueSlug;
      }
      
      articles[index] = { ...articles[index], ...args, slug: updatedSlug };
      return articles[index];
    },
    deleteArticle: (parent, { id }, { user }) => {
      if (!user) throw new Error('Authentication required');
      
      const index = articles.findIndex(article => article.id === id || article.slug === id);
      if (index === -1) {
        return false;
      }
      
      const article = articles[index];
      
      // Users can only delete their own articles unless admin
      if (user.role !== 'admin' && article.authorId !== user.id) {
        throw new Error('Access denied');
      }
      
      articles.splice(index, 1);
      return true;
    },
    deleteUser: (parent, { id }, { user }) => {
      if (!user || user.role !== 'admin') {
        throw new Error('Admin access required');
      }
      
      const index = users.findIndex(u => u.id === id);
      if (index === -1) {
        return false;
      }
      
      // Delete user's articles
      articles = articles.filter(a => a.authorId !== id);
      
      users.splice(index, 1);
      return true;
    }
  }
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ req }) => {
    const user = getUserFromToken(req);
    return { user };
  }
});

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadsDir));

// Upload endpoint
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'هیچ فایلی آپلود نشده است' });
  }
  
  res.json({
    filename: req.file.filename,
    url: `/uploads/${req.file.filename}`
  });
});

async function startServer() {
  await server.start();
  server.applyMiddleware({ app, path: '/graphql' });

  const PORT = process.env.PORT || 4000;

  app.listen({ port: PORT }, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
    console.log('👤 Admin: admin@example.com / admin123');
    console.log('👤 User: user1@example.com / user123');
  }).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`❌ Error: Port ${PORT} is already in use!`);
      console.log(`💡 Try one of these solutions:`);
      console.log(`   1. Kill the process using port ${PORT}:`);
      console.log(`      Windows: netstat -ano | findstr :${PORT}`);
      console.log(`      Then: taskkill /PID <PID> /F`);
      console.log(`   2. Use a different port:`);
      console.log(`      PORT=4001 npm run server`);
      process.exit(1);
    } else {
      throw err;
    }
  });
}

startServer();
