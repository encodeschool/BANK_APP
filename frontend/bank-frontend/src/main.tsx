// src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'   // ← THIS WAS MISSING!
import App from './App'
import { store } from './store/store'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>               {/* ← ADD THIS */}
          <App />
        </BrowserRouter>              {/* ← AND THIS */}
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
)