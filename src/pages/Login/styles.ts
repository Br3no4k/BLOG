import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #3A86FF 0%, #8338EC 50%, #FF006E 100%);
  padding: 20px;
`;

export const Form = styled.form`
  background: #1A1A1A;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 0 30px rgba(58, 134, 255, 0.4), 0 0 60px rgba(131, 56, 236, 0.2);
  border: 1px solid rgba(58, 134, 255, 0.3);
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Title = styled.h1`
  text-align: center;
  color: #3A86FF;
  margin-bottom: 10px;
  font-size: 2.5rem;
  text-shadow: 0 0 20px rgba(58, 134, 255, 0.5);
  font-weight: 700;
`;

export const Input = styled.input`
  padding: 12px 16px;
  background: #1A1A1A;
  border: 2px solid rgba(58, 134, 255, 0.3);
  border-radius: 8px;
  font-size: 16px;
  color: #F7F7F7;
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

export const Button = styled.button`
  padding: 12px;
  background: linear-gradient(135deg, #3A86FF 0%, #8338EC 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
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

export const ErrorMessage = styled.p`
  color: #FF006E;
  font-size: 14px;
  margin: 0;
  text-align: center;
  text-shadow: 0 0 10px rgba(255, 0, 110, 0.5);
`;

export const LinkText = styled.p`
  text-align: center;
  color: rgba(247, 247, 247, 0.7);
  font-size: 14px;
  margin: 0;

  a {
    color: #3A86FF;
    text-decoration: none;
    font-weight: 600;
    transition: all 0.3s;

    &:hover {
      color: #8338EC;
      text-shadow: 0 0 10px rgba(58, 134, 255, 0.5);
    }
  }
`;

