export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Post {
  id: string;
  content: string;
  author: User;
  likes: number;
  dislikes: number;
  createdAt: string;
  comments?: Comment[];
}

export interface Comment {
  id: string;
  content: string;
  author: User;
  createdAt: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface CreatePostData {
  content: string;
}

export interface CreateCommentData {
  content: string;
  postId: string;
}

