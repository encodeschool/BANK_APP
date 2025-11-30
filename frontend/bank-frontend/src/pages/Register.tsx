// src/pages/Register.tsx
import { useState } from 'react'
import { useRegisterMutation } from '../api/api'
import { TextField, Button, Box, Typography, Alert, CircularProgress } from '@mui/material'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [register, { isLoading, isSuccess, error }] = useRegisterMutation()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await register({ username, email, password }).unwrap()
      navigate('/login')
    } catch (err) {
      console.error('Registration failed', err)
    }
  }

  return (
    <Box maxWidth={400} mx="auto" mt={8} p={4} boxShadow={3} borderRadius={2}>
      <Typography variant="h4" textAlign="center" mb={3}>
        Create Account
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Username"
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <TextField
          fullWidth
          label="Email"
          type="email"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {isSuccess && <Alert severity="success" sx={{ mt: 2 }}>Account created! Go to login.</Alert>}
        {error && <Alert severity="error" sx={{ mt: 2 }}>Registration failed!</Alert>}

        <Button
          fullWidth
          variant="contained"
          type="submit"
          disabled={isLoading}
          sx={{ mt: 3, mb: 2 }}
        >
          {isLoading ? <CircularProgress size={24} /> : 'Register'}
        </Button>

        <Typography textAlign="center">
          Already have an account? <Link to="/login">Login here</Link>
        </Typography>
      </form>
    </Box>
  )
}