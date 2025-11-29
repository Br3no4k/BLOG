import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProtectedPage } from '../../hooks/useProtectedPage';
import { useGlobalState } from '../../context/GlobalState';
import { useForm } from '../../hooks/useForm';
import {
  Container,
  Header,
  BackButton,
  Title,
  PostCard,
  PostHeader,
  PostAuthor,
  PostContent,
  PostFooter,
  LikeButton,
  DislikeButton,
  CommentsSection,
  CommentsTitle,
  CommentCard,
  CommentHeader,
  CommentAuthor,
  CommentContent,
  CreateCommentForm,
  TextArea,
  SubmitButton,
  LoadingMessage,
  ErrorMessage,
  EmptyMessage,
} from './styles';

const PostDetail: React.FC = () => {
  useProtectedPage();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentPost, isLoading, error, fetchPostById, createComment, likePost, dislikePost } =
    useGlobalState();
  const { form, onChange, resetForm } = useForm({ content: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      fetchPostById(id);
    }
  }, [id, fetchPostById]);

  const handleBack = () => {
    navigate('/feed');
  };

  const handleCreateComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.content.trim() || !id) return;

    setIsSubmitting(true);
    try {
      await createComment({ content: form.content, postId: id });
      resetForm();
    } catch (err) {
      console.error('Erro ao criar comentário:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (id) {
      likePost(id);
    }
  };

  const handleDislike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (id) {
      dislikePost(id);
    }
  };

  if (isLoading && !currentPost) {
    return (
      <Container>
        <LoadingMessage>Carregando post...</LoadingMessage>
      </Container>
    );
  }

  if (error && !currentPost) {
    return (
      <Container>
        <ErrorMessage>{error}</ErrorMessage>
        <BackButton onClick={handleBack}>Voltar</BackButton>
      </Container>
    );
  }

  if (!currentPost) {
    return (
      <Container>
        <ErrorMessage>Post não encontrado</ErrorMessage>
        <BackButton onClick={handleBack}>Voltar</BackButton>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <BackButton onClick={handleBack}>← Voltar</BackButton>
        <Title>Detalhes do Post</Title>
      </Header>

      <PostCard>
        <PostHeader>
          <PostAuthor>@{currentPost.author.name}</PostAuthor>
        </PostHeader>
        <PostContent>{currentPost.content}</PostContent>
        <PostFooter>
          <div>
            <LikeButton onClick={handleLike}>👍 {currentPost.likes}</LikeButton>
            <DislikeButton onClick={handleDislike}>👎 {currentPost.dislikes}</DislikeButton>
          </div>
        </PostFooter>
      </PostCard>

      <CommentsSection>
        <CommentsTitle>Comentários ({currentPost.comments?.length || 0})</CommentsTitle>

        <CreateCommentForm onSubmit={handleCreateComment}>
          <TextArea
            name="content"
            value={form.content}
            onChange={onChange}
            placeholder="Escreva um comentário..."
            rows={3}
            required
          />
          <SubmitButton type="submit" disabled={isSubmitting || !form.content.trim()}>
            {isSubmitting ? 'Comentando...' : 'Comentar'}
          </SubmitButton>
        </CreateCommentForm>

        {currentPost.comments && currentPost.comments.length > 0 ? (
          <div>
            {currentPost.comments.map((comment) => (
              <CommentCard key={comment.id}>
                <CommentHeader>
                  <CommentAuthor>@{comment.author.name}</CommentAuthor>
                </CommentHeader>
                <CommentContent>{comment.content}</CommentContent>
              </CommentCard>
            ))}
          </div>
        ) : (
          <EmptyMessage>
            Nenhum comentário ainda. Seja o primeiro!
          </EmptyMessage>
        )}
      </CommentsSection>
    </Container>
  );
};

export default PostDetail;

