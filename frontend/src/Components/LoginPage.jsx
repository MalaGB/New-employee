import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Container,
  Form,
  Button,
  Alert,
} from 'react-bootstrap';

const LoginPage = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:8081/api/auth/login', formData);
      console.log('Login response:', res.data);
      localStorage.setItem('token', res.data.jwt);
      navigate('/employees');
    } catch (err) {
      console.error('Login error:', err.response || err.message);
      setError('Invalid username or password');
    }
  };

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: '100vh',
        backgroundColor: '#121212',
        color: '#f1f1f1',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div style={{ width: '100%', maxWidth: 400 }} className="px-4">
        <h2 className="text-center mb-4 fw-bold text-light">
          Log In
        </h2>

        {error && <Alert variant="danger" className="text-center">{error}</Alert>}

        <Form onSubmit={handleSubmit} noValidate>
          <Form.Group controlId="username" className="mb-3">
            <Form.Label className="fw-semibold text-light">Username</Form.Label>
            <Form.Control
              type="text"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
              autoComplete="username"
              required
              size="lg"
              style={{
                backgroundColor: '#1e1e1e',
                color: '#f1f1f1',
                border: '1px solid #444',
              }}
            />
          </Form.Group>

          <Form.Group controlId="password" className="mb-4">
            <Form.Label className="fw-semibold text-light">Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
              size="lg"
              style={{
                backgroundColor: '#1e1e1e',
                color: '#f1f1f1',
                border: '1px solid #444',
              }}
            />
          </Form.Group>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-100 fw-semibold"
            style={{
              backgroundColor: '#0d6efd',
              border: 'none',
              padding: '10px',
            }}
          >
            Login
          </Button>
        </Form>

        <div className="text-center mt-4" style={{ fontSize: '0.9rem' }}>
          <div>
            New user?{' '}
            <a href="/register" className="text-decoration-none" style={{ color: '#0d6efd' }}>
              Register now
            </a>
          </div>
          <div>
            Forgot your password?{' '}
            <a href="/forgot-password" className="text-decoration-none" style={{ color: '#0d6efd' }}>
              Reset here
            </a>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default LoginPage;
