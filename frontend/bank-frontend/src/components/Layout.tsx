// src/components/Layout.tsx
import { Outlet, Link as RouterLink } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import { useAppDispatch } from '../hooks'
import { logout } from '../features/authSlice'

export default function Layout() {
  const dispatch = useAppDispatch()

  const handleLogout = () => {
    dispatch(logout())
  }

  return (
    <>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            FakeBank
          </Typography>

          <Button color="inherit" component={RouterLink} to="/">
            Dashboard
          </Button>
          <Button color="inherit" component={RouterLink} to="/transactions">
            Transactions
          </Button>
          <Button color="inherit" component={RouterLink} to="/account">
            Account
          </Button>
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* This is where Dashboard, Transactions, etc. will be rendered */}
      <Box component="main" sx={{ p: 3, minHeight: 'calc(100vh - 64px)', bgcolor: '#f5f5f5' }}>
        <Outlet />
      </Box>
    </>
  )
}