import { useState } from 'react'
import { TextField, Button, Box, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'

function Login({ setIsAuth }) {
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = () => {
    if (user && password) {
      setIsAuth(true)
      navigate('/dashboard')
    } else {
      alert('Llena todos los campos')
    }
  }

  return (
    <Box
      display="flex"
      flexDirection="column"
      gap={2}
      width="300px"
      margin="100px auto"
    >
      <Typography variant="h5">Login</Typography>

      <TextField
        label="Usuario"
        variant="outlined"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      />

      <TextField
        label="Contraseña"
        type="password"
        variant="outlined"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button variant="contained" onClick={handleLogin}>
        Iniciar Sesión
      </Button>
    </Box>
  )
}

export default Login