import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Post, Comment, CreatePostData, CreateCommentData } from '../types';
import { postService, commentService } from '../services/api';

interface GlobalStateContextType {
  posts: Post[];
  currentPost: Post | null;
  isLoading: boolean;
  error: string | null;
  fetchPosts: () => Promise<void>;
  fetchPostById: (id: string) => Promise<void>;
  createPost: (data: CreatePostData) => Promise<void>;
  createComment: (data: CreateCommentData) => Promise<void>;
  likePost: (postId: string) => Promise<void>;
  dislikePost: (postId: string) => Promise<void>;
  clearCurrentPost: () => void;
}

const GlobalStateContext = createContext<GlobalStateContextType | undefined>(undefined);

interface GlobalStateProviderProps {
  children: ReactNode;
}

export const GlobalStateProvider: React.FC<GlobalStateProviderProps> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [currentPost, setCurrentPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await postService.getPosts();
      setPosts(data);
    } catch (err: any) {
      setError(err.message || 'Erro ao buscar posts');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchPostById = useCallback(async (id: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await postService.getPostById(id);
      setCurrentPost(data);
    } catch (err: any) {
      setError(err.message || 'Erro ao buscar post');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createPost = useCallback(async (data: CreatePostData) => {
    try {
      setIsLoading(true);
      setError(null);
      const newPost = await postService.createPost(data);
      setPosts((prevPosts) => [newPost, ...prevPosts]);
    } catch (err: any) {
      setError(err.message || 'Erro ao criar post');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createComment = useCallback(async (data: CreateCommentData) => {
    try {
      setIsLoading(true);
      setError(null);
      const newComment = await commentService.createComment(data);
      
      setCurrentPost((prevPost) => {
        if (prevPost && prevPost.id === data.postId) {
          return {
            ...prevPost,
            comments: [...(prevPost.comments || []), newComment],
          };
        }
        return prevPost;
      });

      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === data.postId
            ? {
                ...post,
                comments: [...(post.comments || []), newComment],
              }
            : post
        )
      );
    } catch (err: any) {
      setError(err.message || 'Erro ao criar comentário');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const likePost = useCallback(async (postId: string) => {
    try {
      const updatedPost = await postService.likePost(postId);
      
      setCurrentPost((prevPost) => 
        prevPost && prevPost.id === postId ? updatedPost : prevPost
      );

      setPosts((prevPosts) =>
        prevPosts.map((post) => (post.id === postId ? updatedPost : post))
      );
    } catch (err: any) {
      setError(err.message || 'Erro ao curtir post');
    }
  }, []);

  const dislikePost = useCallback(async (postId: string) => {
    try {
      const updatedPost = await postService.dislikePost(postId);
      
      setCurrentPost((prevPost) => 
        prevPost && prevPost.id === postId ? updatedPost : prevPost
      );

      setPosts((prevPosts) =>
        prevPosts.map((post) => (post.id === postId ? updatedPost : post))
      );
    } catch (err: any) {
      setError(err.message || 'Erro ao descurtir post');
    }
  }, []);

  const clearCurrentPost = useCallback(() => {
    setCurrentPost(null);
  }, []);

  return (
    <GlobalStateContext.Provider
      value={{
        posts,
        currentPost,
        isLoading,
        error,
        fetchPosts,
        fetchPostById,
        createPost,
        createComment,
        likePost,
        dislikePost,
        clearCurrentPost,
      }}
    >
      {children}
    </GlobalStateContext.Provider>
  );
};

export const useGlobalState = (): GlobalStateContextType => {
  const context = useContext(GlobalStateContext);
  if (!context) {
    throw new Error('useGlobalState deve ser usado dentro de um GlobalStateProvider');
  }
  return context;
};

