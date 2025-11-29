import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GlobalStateProvider } from './context/GlobalState';
import Login from './pages/Login/Login';
import Signup from './pages/Signup/Signup';
import Feed from './pages/Feed/Feed';
import PostDetail from './pages/PostDetail/PostDetail';
import { GlobalStyle } from './styles/GlobalStyle';

const App: React.FC = () => {
  return (
    <GlobalStateProvider>
      <GlobalStyle />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/" element={<Navigate to="/feed" replace />} />
        </Routes>
      </BrowserRouter>
    </GlobalStateProvider>
  );
};

export default App;

