import { Grid, Card, CardMedia, CardActionArea, Typography, Box } from '@mui/material'
import { Container } from '@mui/material'

const videos = [
  {
    title: 'Mapache comiendo uvas por 10 horas',
    img: 'https://i.ytimg.com/vi/lLSu0UHNZhU/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGHIgZCg7MA8=&rs=AOn4CLA9C9ivpnYQKieuKtanwy9vDT4xjA.jpg',
    url: 'https://youtu.be/lLSu0UHNZhU?si=qLKjiTBa58UgTMRx'
  }
]

function Creador() {
  return (
    <div>
      <h1>Hola! Soy yo, el creador</h1>
      <p>Como podras notar, no hay mucho que ver por aqui, pero mira!, un video de un mapache comiendo uvas por 10 horas.</p>
      <br />
      <br />
      <iframe
        width="80%"
        height="400"
        src="https://www.youtube.com/embed/lLSu0UHNZhU"
        title="YouTube video"
        allowFullScreen
      ></iframe>

    </div>
  )
}

export default Creador