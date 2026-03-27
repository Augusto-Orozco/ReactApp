import { Grid, Card, CardMedia, CardActionArea, Typography, Box } from '@mui/material'
import { Container } from '@mui/material'

const videos = [
  {
    title: 'Silencio interrumpido',
    img: 'https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/7e9f3e5c-2712-584c-b371-e6376a5c34e3/0af98422-8d5d-5204-9f00-361f34eddb23.jpg',
    url: 'https://youtu.be/YmHZI03a_Yo?si=x0vfGQ6S9Sj-Npz5'
  },
  {
    title: 'Bring Me The Lo-Files',
    img: 'https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/9a80fb90-c48f-5668-8853-5b9cda3a4a65/0af98422-8d5d-5204-9f00-361f34eddb23.jpg',
    url: 'https://www.youtube.com/live/DsBdp-x13UM?si=UWlkcIZx4rMhu9hm'
  },
  {
    title: 'Lofi',
    img: 'https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6ecf27ae6d337a86ff21ccdfd1250fb4915966c5f7cda74544aefc477ebaa241d23bee35ecd0a6fc95cb7b25a3eec5cb8c',
    url: 'https://www.youtube.com/live/jfKfPfyJRdk?si=wNhQGNZzse3Hu1qs'
  },
  {
    title: 'Counter',
    img: 'https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e6d73286e12cb857cb11909ca9e9258a8dda43a1aa8510b87bf2b93f1a2dd613429c461cd92483484fcbe094150aa98b1',
    url: 'https://youtu.be/IoL3Nh8u0zQ?si=CY313XvmGsthklOB'
  },
  {
    title: 'Mystery Video',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUsIokH5rvczevs2Kg75JfgZQxMF5QTkJpfA&s',
    url: 'https://www.youtube.com/watch?v=oHg5SJYRHA0'
  },
  {
    title: 'Bouncing DVD Logo',
    img: 'https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/0190f309-502b-567a-a1eb-c7d8b60256ef/0af98422-8d5d-5204-9f00-361f34eddb23.jpg',
    url: 'https://youtu.be/5mGuCdlCcNM?si=8CfFFwsc-tbqGS3-'
  }
]

function Dashboard() {
  return (
    <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'center' }}>
        <Box width="100%" maxWidth="lg" p={3}>
          <Typography variant="h4" mb={3}>
            Algún video para estudiar?...
          </Typography>
    
          <Grid container spacing={2}>
            {videos.map((video) => (
              <Grid item xs={12} sm={6} md={3} key={video.url} sx={{ display: 'flex' }}>
                <Card sx={{ width: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#1e1e1e', color: 'white', transition: '0.3s', '&:hover': {transform: 'scale(1.03)'} }}>
                  <CardActionArea onClick={() => window.open(video.url, '_blank')}>
                    <CardMedia
                      component="img"
                      height="175"
                      image={video.img}
                      alt={video.title}
                      sx={{
                        width: '100%',
                        objectPosition: 'center'
                      }}
                    />
                  </CardActionArea>
                  <Typography align="center" p={1}>
                    {video.title}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
  )
}

export default Dashboard