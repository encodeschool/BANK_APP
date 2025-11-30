import { useState } from 'react'
import { useLoginMutation } from '../api/api'
import { useAppDispatch } from '../hooks.ts'
import { setCredentials } from '../features/authSlice'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { TextField, Button, Box, Typography, Alert } from '@mui/material'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [login, { isLoading, error }] = useLoginMutation()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const { token } = await login({ username, password }).unwrap()
      dispatch(setCredentials(token))
      navigate(from, { replace: true })
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <Box maxWidth={400} mx="auto" mt={8} p={4} boxShadow={3} borderRadius={2}>
      <Typography variant="h4" textAlign="center" mb={3}>Bank Login</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Username"
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <Alert severity="error" sx={{ mt: 2 }}>Login failed!</Alert>}
        <Button
          fullWidth
          variant="contained"
          type="submit"
          disabled={isLoading}
          sx={{ mt: 3 }}
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </Button>
        <Typography textAlign="center">
          Do not have an account? <Link to="/register">Sign up here</Link>
        </Typography>
      </form>
    </Box>
  )
}