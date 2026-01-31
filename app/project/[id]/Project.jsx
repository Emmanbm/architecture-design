"use client";

import {
  Box,
  Container,
  Typography,
  Grid,
  Chip,
  Button,
  Divider,
  ImageList,
  ImageListItem,
} from "@mui/material";
import {
  ArrowBack,
  CalendarToday,
  LocationOn,
  Straighten,
  Person,
} from "@mui/icons-material";
import { projects } from "../../data/projectsData";
import { redirect } from "next/navigation";
import Link from "next/link";

const Project = ({ projectId }) => {
  const project = projects.find((p) => p.id === Number(projectId));
  if (!project) redirect("/projects");

  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth='lg'>
        <Button
          component={Link}
          href='/projects'
          startIcon={<ArrowBack />}
          sx={{ mb: 4 }}>
          Retour aux projets
        </Button>

        <Box sx={{ mb: 6 }}>
          <Chip label={project.category} color='primary' sx={{ mb: 2 }} />
          <Typography variant='h3' component='h1' gutterBottom>
            {project.title}
          </Typography>
          <Typography variant='h6' color='text.secondary' gutterBottom>
            {project.description}
          </Typography>
        </Box>

        <Box
          component='img'
          src={project.image}
          alt={project.title}
          sx={{
            width: "100%",
            height: { xs: "300px", md: "500px" },
            objectFit: "cover",
            borderRadius: 2,
            mb: 6,
          }}
        />

        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant='h5' gutterBottom>
              À propos du projet
            </Typography>
            <Typography variant='body1' sx={{ mb: "16px" }}>
              {project.details}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              sx={{
                backgroundColor: "#f5f5f5",
                borderRadius: 2,
                p: 3,
              }}>
              <Typography variant='h6' gutterBottom>
                Informations
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <LocationOn sx={{ mr: 1, color: "text.secondary" }} />
                <Box>
                  <Typography variant='caption' color='text.secondary'>
                    Localisation
                  </Typography>
                  <Typography variant='body2'>{project.location}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <CalendarToday sx={{ mr: 1, color: "text.secondary" }} />
                <Box>
                  <Typography variant='caption' color='text.secondary'>
                    Année
                  </Typography>
                  <Typography variant='body2'>{project.year}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Straighten sx={{ mr: 1, color: "text.secondary" }} />
                <Box>
                  <Typography variant='caption' color='text.secondary'>
                    Surface
                  </Typography>
                  <Typography variant='body2'>{project.area}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Person sx={{ mr: 1, color: "text.secondary" }} />
                <Box>
                  <Typography variant='caption' color='text.secondary'>
                    Client
                  </Typography>
                  <Typography variant='body2'>{project.client}</Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {project.images.length > 1 && (
          <Box sx={{ mb: 6 }}>
            <Typography variant='h5' gutterBottom>
              Galerie
            </Typography>
            <ImageList
              variant='masonry'
              cols={3}
              gap={16}
              sx={{
                "& .MuiImageListItem-root": {
                  overflow: "hidden",
                  borderRadius: 2,
                },
              }}>
              {project.images.map((image, index) => (
                <ImageListItem key={index}>
                  <img
                    src={image}
                    alt={`${project.title} - Image ${index + 1}`}
                    loading='lazy'
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                    }}
                  />
                </ImageListItem>
              ))}
            </ImageList>
          </Box>
        )}

        <Box
          sx={{
            backgroundColor: "primary.main",
            color: "white",
            p: 4,
            borderRadius: 2,
            textAlign: "center",
          }}>
          <Typography variant='h5' gutterBottom>
            Vous avez un projet similaire ?
          </Typography>
          <Typography variant='body1' sx={{ mb: 3 }}>
            Contactez-nous pour discuter de vos besoins et obtenir un devis
            personnalisé
          </Typography>
          <Button
            component={Link}
            href='/contact'
            variant='contained'
            size='large'
            sx={{
              backgroundColor: "white",
              color: "primary.main",
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.9)",
              },
            }}>
            Nous contacter
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Project;
