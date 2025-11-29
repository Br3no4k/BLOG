import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProtectedPage } from '../../hooks/useProtectedPage';
import { useGlobalState } from '../../context/GlobalState';
import { useForm } from '../../hooks/useForm';
import {
  Container,
  Header,
  Title,
  LogoutButton,
  CreatePostForm,
  TextArea,
  SubmitButton,
  PostsList,
  PostCard,
  PostHeader,
  PostAuthor,
  PostContent,
  PostFooter,
  LikeButton,
  DislikeButton,
  PostActions,
  LoadingMessage,
  ErrorMessage,
} from './styles';

const Feed: React.FC = () => {
  useProtectedPage();
  const navigate = useNavigate();
  const { posts, isLoading, error, fetchPosts, createPost } = useGlobalState();
  const { form, onChange, resetForm } = useForm({ content: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.content.trim()) return;

    setIsSubmitting(true);
    try {
      await createPost({ content: form.content });
      resetForm();
    } catch (err) {
      console.error('Erro ao criar post:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePostClick = (postId: string) => {
    navigate(`/post/${postId}`);
  };

  return (
    <Container>
      <Header>
        <Title>Labeddit</Title>
        <LogoutButton onClick={handleLogout}>Sair</LogoutButton>
      </Header>

      <CreatePostForm onSubmit={handleCreatePost}>
        <TextArea
          name="content"
          value={form.content}
          onChange={onChange}
          placeholder="O que você está pensando?"
          rows={4}
          required
        />
        <SubmitButton type="submit" disabled={isSubmitting || !form.content.trim()}>
          {isSubmitting ? 'Publicando...' : 'Publicar'}
        </SubmitButton>
      </CreatePostForm>

      {isLoading && <LoadingMessage>Carregando posts...</LoadingMessage>}
      {error && <ErrorMessage>{error}</ErrorMessage>}

      <PostsList>
        {posts.map((post) => (
          <PostCard key={post.id} onClick={() => handlePostClick(post.id)}>
            <PostHeader>
              <PostAuthor>@{post.author.name}</PostAuthor>
            </PostHeader>
            <PostContent>{post.content}</PostContent>
            <PostFooter>
              <PostActions>
                <LikeButton>👍 {post.likes}</LikeButton>
                <DislikeButton>👎 {post.dislikes}</DislikeButton>
              </PostActions>
              <span>{post.comments?.length || 0} comentários</span>
            </PostFooter>
          </PostCard>
        ))}
      </PostsList>
    </Container>
  );
};

export default Feed;

