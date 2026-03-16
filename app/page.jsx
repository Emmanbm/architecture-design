"use client";

import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import { ArrowForward, Check } from "@mui/icons-material";
import { projects } from "./data/projectsData";
import { services } from "./data/servicesData";
import Link from "next/link";

const Home = () => {
  const featuredProjects = projects.slice(0, 3);

  return (
    <Box>
      <Box
        sx={{
          position: "relative",
          height: { xs: "60vh", md: "90vh" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://plus.unsplash.com/premium_photo-1754513910289-4f092beac05b?q=80&w=1460&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
          // backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1747992021633-762a63985d01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbmVyJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2OTg2OTU2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          textAlign: "center",
        }}>
        <Container maxWidth='md'>
          <Typography
            variant='h2'
            component='h1'
            gutterBottom
            sx={{
              fontWeight: 700,
              fontSize: { xs: "2.5rem", md: "3.5rem" },
            }}>
            Imaginons l'espace dont vous rêvez
          </Typography>
          <Typography
            variant='h5'
            sx={{
              mb: 4,
              fontSize: { xs: "1.2rem", md: "1.5rem" },
            }}>
            Une architecture contemporaine, pensée pour vous
          </Typography>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "center",
              flexWrap: "wrap",
            }}>
            <Button
              component={Link}
              href='/projects'
              variant='contained'
              size='large'
              endIcon={<ArrowForward />}
              sx={{
                backgroundColor: "white",
                color: "text.primary",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.9)",
                },
              }}>
              Découvrir nos projets
            </Button>
            <Button
              component={Link}
              href='/contact'
              variant='outlined'
              size='large'
              sx={{
                borderColor: "white",
                color: "white",
                "&:hover": {
                  borderColor: "white",
                  backgroundColor: "rgba(255,255,255,0.1)",
                },
              }}>
              Nous contacter
            </Button>
          </Box>
        </Container>
      </Box>
      <Container maxWidth='lg' sx={{ py: 8 }}>
        <Typography variant='h3' component='h2' align='center' gutterBottom>
          Nos Services
        </Typography>
        <Typography
          variant='body1'
          align='center'
          sx={{ mb: 6, color: "text.secondary" }}>
          Un accompagnement complet pour concrétiser vos projets
        </Typography>
        <Grid container spacing={4}>
          {services.map((service) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={service.id}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    backgroundColor: "primary.main",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                  }}>
                  <Check />
                </Box>
                <Typography variant='h6' gutterBottom>
                  {service.title}
                </Typography>
                <Typography variant='body2' color='text.secondary'>
                  {service.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ backgroundColor: "#f5f5f5", py: 8 }}>
        <Container maxWidth='lg'>
          <Typography variant='h3' component='h2' align='center' gutterBottom>
            Projets Récents
          </Typography>
          <Typography
            variant='body1'
            align='center'
            sx={{ mb: 6, color: "text.secondary" }}>
            Découvrez nos dernières réalisations
          </Typography>
          <Grid container spacing={4}>
            {featuredProjects.map((project) => (
              <Grid size={{ xs: 12, md: 4 }} key={project.id}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "transform 0.3s",
                    "&:hover": {
                      transform: "translateY(-8px)",
                    },
                  }}>
                  <CardMedia
                    component='img'
                    height='250'
                    image={project.image}
                    alt={project.title}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant='h5' component='h3'>
                      {project.title}
                    </Typography>
                    <Typography
                      variant='body2'
                      color='text.secondary'
                      sx={{ mb: 2 }}>
                      {project.category} • {project.location}
                    </Typography>
                    <Typography variant='body2'>
                      {project.description}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button
                      component={Link}
                      href={`/project/${project.id}`}
                      size='small'
                      endIcon={<ArrowForward />}>
                      Voir le projet
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ textAlign: "center", mt: 4 }}>
            <Button
              component={Link}
              href='/projects'
              variant='outlined'
              size='large'
              endIcon={<ArrowForward />}>
              Voir tous les projets
            </Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth='lg' sx={{ py: 8 }}>
        <Grid container spacing={6} alignItems='center'>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant='h3' component='h2' gutterBottom>
              Notre Approche
            </Typography>
            <Typography sx={{ mb: "16px" }} color='text.secondary'>
              Nous croyons que chaque espace raconte une histoire unique. Notre
              mission est de créer des intérieurs qui reflètent votre
              personnalité tout en optimisant fonctionnalité et esthétique.
            </Typography>
            <Typography sx={{ mb: "16px" }} color='text.secondary'>
              Avec plus de 10 ans d'expérience, nous avons accompagné des
              dizaines de clients dans la réalisation de leurs projets, du
              simple réaménagement à la rénovation complète.
            </Typography>
            <Box sx={{ mt: 3 }}>
              <Button
                component={Link}
                href='/contact'
                variant='contained'
                size='large'>
                Parlez-nous de votre projet
              </Button>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              component='img'
              src='https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzY5NzkwNTgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
              alt='Notre approche'
              sx={{
                width: "100%",
                height: "auto",
                borderRadius: 2,
                boxShadow: 3,
              }}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Home;
