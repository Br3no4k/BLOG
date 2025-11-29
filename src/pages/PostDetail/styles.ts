import styled from 'styled-components';

export const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  background: #1A1A1A;
  min-height: 100vh;
`;

export const Header = styled.header`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
  padding: 20px;
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid rgba(58, 134, 255, 0.3);
  border-radius: 12px;
  box-shadow: 0 0 20px rgba(58, 134, 255, 0.2);
  backdrop-filter: blur(10px);
`;

export const BackButton = styled.button`
  padding: 8px 16px;
  background: linear-gradient(135deg, #3A86FF 0%, #8338EC 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
  box-shadow: 0 0 15px rgba(58, 134, 255, 0.3);

  &:hover {
    box-shadow: 0 0 25px rgba(58, 134, 255, 0.6);
    transform: translateY(-2px);
  }
`;

export const Title = styled.h1`
  color: #3A86FF;
  margin: 0;
  font-size: 1.5rem;
  text-shadow: 0 0 20px rgba(58, 134, 255, 0.5);
  font-weight: 700;
`;

export const PostCard = styled.div`
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid rgba(58, 134, 255, 0.3);
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 0 20px rgba(58, 134, 255, 0.15);
  margin-bottom: 30px;
`;

export const PostHeader = styled.div`
  margin-bottom: 12px;
`;

export const PostAuthor = styled.span`
  font-weight: 600;
  color: #3A86FF;
  font-size: 14px;
  text-shadow: 0 0 10px rgba(58, 134, 255, 0.5);
`;

export const PostContent = styled.p`
  color: #F7F7F7;
  line-height: 1.6;
  margin: 12px 0;
  white-space: pre-wrap;
`;

export const PostFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid rgba(58, 134, 255, 0.2);
`;

export const LikeButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  color: #80ED99;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 6px;
  transition: all 0.2s;
  margin-right: 10px;

  &:hover {
    background: rgba(128, 237, 153, 0.1);
    text-shadow: 0 0 10px rgba(128, 237, 153, 0.5);
  }
`;

export const DislikeButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  color: #FF006E;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 6px;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 0, 110, 0.1);
    text-shadow: 0 0 10px rgba(255, 0, 110, 0.5);
  }
`;

export const CommentsSection = styled.section`
  background: rgba(26, 26, 26, 0.8);
  border: 1px solid rgba(58, 134, 255, 0.3);
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 0 20px rgba(58, 134, 255, 0.15);
`;

export const CommentsTitle = styled.h2`
  color: #F7F7F7;
  margin-bottom: 20px;
  font-size: 1.3rem;
  text-shadow: 0 0 10px rgba(58, 134, 255, 0.3);
`;

export const CommentCard = styled.div`
  padding: 15px;
  border-bottom: 1px solid rgba(58, 134, 255, 0.2);
  margin-bottom: 15px;

  &:last-child {
    border-bottom: none;
    margin-bottom: 0;
  }
`;

export const CommentHeader = styled.div`
  margin-bottom: 8px;
`;

export const CommentAuthor = styled.span`
  font-weight: 600;
  color: #3A86FF;
  font-size: 14px;
  text-shadow: 0 0 10px rgba(58, 134, 255, 0.5);
`;

export const CommentContent = styled.p`
  color: #F7F7F7;
  line-height: 1.6;
  margin: 0;
  white-space: pre-wrap;
`;

export const CreateCommentForm = styled.form`
  margin-bottom: 30px;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const TextArea = styled.textarea`
  padding: 12px;
  background: #1A1A1A;
  border: 2px solid rgba(58, 134, 255, 0.3);
  border-radius: 8px;
  font-size: 16px;
  font-family: inherit;
  color: #F7F7F7;
  resize: vertical;
  transition: all 0.3s;

  &::placeholder {
    color: rgba(247, 247, 247, 0.5);
  }

  &:focus {
    outline: none;
    border-color: #3A86FF;
    box-shadow: 0 0 15px rgba(58, 134, 255, 0.4);
  }
`;

export const SubmitButton = styled.button`
  padding: 12px;
  background: linear-gradient(135deg, #3A86FF 0%, #8338EC 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  align-self: flex-end;
  min-width: 120px;
  box-shadow: 0 0 20px rgba(58, 134, 255, 0.3);

  &:hover:not(:disabled) {
    box-shadow: 0 0 30px rgba(58, 134, 255, 0.6);
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    box-shadow: none;
  }
`;

export const LoadingMessage = styled.p`
  text-align: center;
  color: rgba(247, 247, 247, 0.7);
  padding: 40px;
`;

export const ErrorMessage = styled.p`
  text-align: center;
  color: #FF006E;
  padding: 20px;
  background: rgba(255, 0, 110, 0.1);
  border: 1px solid rgba(255, 0, 110, 0.3);
  border-radius: 8px;
  margin-bottom: 20px;
  text-shadow: 0 0 10px rgba(255, 0, 110, 0.5);
`;

export const EmptyMessage = styled.p`
  text-align: center;
  color: rgba(247, 247, 247, 0.6);
  padding: 20px;
`;
