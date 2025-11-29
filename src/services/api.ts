import axios from 'axios';
import { LoginResponse, User, Post, CreatePostData, CreateCommentData, Comment } from '../types';

const BASE_URL = 'https://labeddit-api.mock';

const api = axios.create({
  baseURL: BASE_URL,
});

// Interceptor para adicionar token nas requisições
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Mock de dados
const mockUsers: User[] = [
  { id: '1', name: 'João Silva', email: 'joao@email.com' },
  { id: '2', name: 'Maria Santos', email: 'maria@email.com' },
  { id: '3', name: 'Pedro Costa', email: 'pedro@email.com' },
];

const mockPosts: Post[] = [
  {
    id: '1',
    content: 'Este é meu primeiro post no Labeddit! Estou muito animado para compartilhar minhas ideias.',
    author: mockUsers[0],
    likes: 15,
    dislikes: 2,
    createdAt: '2024-01-15T10:30:00Z',
    comments: [
      {
        id: '1',
        content: 'Parabéns pelo primeiro post!',
        author: mockUsers[1],
        createdAt: '2024-01-15T11:00:00Z',
      },
    ],
  },
  {
    id: '2',
    content: 'Alguém conhece bons recursos para aprender React? Estou começando agora.',
    author: mockUsers[1],
    likes: 8,
    dislikes: 0,
    createdAt: '2024-01-14T14:20:00Z',
    comments: [
      {
        id: '2',
        content: 'Recomendo a documentação oficial do React!',
        author: mockUsers[2],
        createdAt: '2024-01-14T15:00:00Z',
      },
    ],
  },
  {
    id: '3',
    content: 'Dica: sempre use TypeScript em projetos React. Facilita muito o desenvolvimento!',
    author: mockUsers[2],
    likes: 22,
    dislikes: 1,
    createdAt: '2024-01-13T09:15:00Z',
    comments: [],
  },
];

// Simular delay de rede
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    await delay(1000);
    
    // Mock: qualquer email/senha funciona, mas vamos validar formato
    if (!email || !password) {
      throw new Error('Email e senha são obrigatórios');
    }

    // Simular usuário logado
    const user: User = {
      id: 'current-user',
      name: 'Usuário Logado',
      email: email,
    };

    return {
      token: 'mock-token-' + Date.now(),
      user,
    };
  },

  signup: async (name: string, email: string, password: string): Promise<LoginResponse> => {
    await delay(1000);

    if (!name || !email || !password) {
      throw new Error('Nome, email e senha são obrigatórios');
    }

    const user: User = {
      id: 'new-user-' + Date.now(),
      name,
      email,
    };

    return {
      token: 'mock-token-' + Date.now(),
      user,
    };
  },
};

export const postService = {
  getPosts: async (): Promise<Post[]> => {
    await delay(800);
    return [...mockPosts];
  },

  getPostById: async (id: string): Promise<Post> => {
    await delay(600);
    const post = mockPosts.find((p) => p.id === id);
    if (!post) {
      throw new Error('Post não encontrado');
    }
    return { ...post };
  },

  createPost: async (data: CreatePostData): Promise<Post> => {
    await delay(1000);
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Não autenticado');
    }

    const newPost: Post = {
      id: 'post-' + Date.now(),
      content: data.content,
      author: {
        id: 'current-user',
        name: 'Usuário Logado',
        email: 'usuario@email.com',
      },
      likes: 0,
      dislikes: 0,
      createdAt: new Date().toISOString(),
      comments: [],
    };

    mockPosts.unshift(newPost);
    return newPost;
  },

  likePost: async (postId: string): Promise<Post> => {
    await delay(500);
    const post = mockPosts.find((p) => p.id === postId);
    if (!post) {
      throw new Error('Post não encontrado');
    }
    post.likes += 1;
    return { ...post };
  },

  dislikePost: async (postId: string): Promise<Post> => {
    await delay(500);
    const post = mockPosts.find((p) => p.id === postId);
    if (!post) {
      throw new Error('Post não encontrado');
    }
    post.dislikes += 1;
    return { ...post };
  },
};

export const commentService = {
  getComments: async (postId: string): Promise<Comment[]> => {
    await delay(600);
    const post = mockPosts.find((p) => p.id === postId);
    return post?.comments || [];
  },

  createComment: async (data: CreateCommentData): Promise<Comment> => {
    await delay(800);
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Não autenticado');
    }

    const post = mockPosts.find((p) => p.id === data.postId);
    if (!post) {
      throw new Error('Post não encontrado');
    }

    const newComment: Comment = {
      id: 'comment-' + Date.now(),
      content: data.content,
      author: {
        id: 'current-user',
        name: 'Usuário Logado',
        email: 'usuario@email.com',
      },
      createdAt: new Date().toISOString(),
    };

    if (!post.comments) {
      post.comments = [];
    }
    post.comments.push(newComment);

    return newComment;
  },
};

export default api;

