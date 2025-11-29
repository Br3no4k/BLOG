import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from '../../hooks/useForm';
import { authService } from '../../services/api';
import { Container, Form, Title, Input, Button, ErrorMessage, LinkText } from './styles';

const Signup: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const { form, onChange, resetForm } = useForm({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await authService.signup(form.name, form.email, form.password);
      localStorage.setItem('token', response.token);
      resetForm();
      navigate('/feed');
    } catch (err: any) {
      setError(err.message || 'Erro ao criar conta');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container>
      <Form onSubmit={handleSubmit}>
        <Title>Cadastro</Title>
        <Input
          type="text"
          name="name"
          value={form.name}
          onChange={onChange}
          placeholder="Nome"
          required
        />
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
          {isLoading ? 'Cadastrando...' : 'Cadastrar'}
        </Button>
        <LinkText>
          Já tem uma conta? <Link to="/login">Faça login</Link>
        </LinkText>
      </Form>
    </Container>
  );
};

export default Signup;

