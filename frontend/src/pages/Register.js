import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import {
  Container, Box, TextField, Button, Typography, Alert
} from '@mui/material';

function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/auth/register`, form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Typography variant="h4" textAlign="center">Register</Typography>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField label="Username" name="username" onChange={handleChange} fullWidth />
        <TextField label="Email" name="email" onChange={handleChange} fullWidth />
        <TextField label="Password" name="password" type="password" onChange={handleChange} fullWidth />
        <Button variant="contained" size="large" onClick={handleSubmit}>
          Register
        </Button>
        <Typography textAlign="center">
          Already have an account? <Link to="/login">Login</Link>
        </Typography>
      </Box>
    </Container>
  );
}

export default Register;