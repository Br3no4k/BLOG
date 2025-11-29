import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from '../../hooks/useForm';
import { authService } from '../../services/api';
import { Container, Form, Title, Input, Button, ErrorMessage, LinkText } from './styles';

const Login: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const { form, onChange, resetForm } = useForm({
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await authService.login(form.email, form.password);
      localStorage.setItem('token', response.token);
      resetForm();
      navigate('/feed');
    } catch (err: any) {
      setError(err.message || 'Erro ao fazer login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container>
      <Form onSubmit={handleSubmit}>
        <Title>Labeddit</Title>
        <Input
          type="email"
          name="email"
          value={form.email}
          onChange={onChange}
          placeholder="Email"
          required
        />
        <Input
          type="password"
          name="password"
          value={form.password}
          onChange={onChange}
          placeholder="Senha"
          required
        />
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Entrando...' : 'Entrar'}
        </Button>
        <LinkText>
          Não tem uma conta? <Link to="/signup">Cadastre-se</Link>
        </LinkText>
      </Form>
    </Container>
  );
};

export default Login;

