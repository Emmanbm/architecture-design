"use client";

import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { projects } from "../data/projectsData";
import { useState } from "react";
import { ArrowForward } from "@mui/icons-material";
import Link from "next/link";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [selectedStyle, setSelectedStyle] = useState("Tous");
  const categories = [
    "Tous",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];
  const styles = [
    "Tous",
    ...Array.from(new Set(projects.map((p) => p.style))).sort((a, b) =>
      a > b ? 1 : -1,
    ),
  ];
  // const filteredProjects =
  //   selectedCategory === "Tous"
  //     ? projects
  //     : projects.filter((p) => p.category === selectedCategory);

  const filteredProjects =
    selectedStyle === "Tous"
      ? projects
      : projects.filter((p) => p.style === selectedStyle);

  const handleChangeCategory = (category) => {
    setSelectedCategory(category);
    setSelectedStyle("Tous");
  };
  const handleChangeStyle = (style) => {
    setSelectedStyle(style);
    setSelectedCategory("Tous");
  };

  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth='lg'>
        <Box sx={{ mb: 6, textAlign: "center" }}>
          <Typography variant='h3' component='h1' gutterBottom>
            Nos Projets
          </Typography>
          <Typography>
            Découvrez notre portfolio de réalisations d'architecture
          </Typography>

          {/* <Stack
            direction='row'
            spacing={1}
            justifyContent='center'
            flexWrap='wrap'
            sx={{ gap: 1 }}>
            {categories.map((category) => (
              <Chip
                key={category}
                label={category}
                onClick={() => handleChangeCategory(category)}
                color={selectedCategory === category ? "primary" : "default"}
                sx={{ cursor: "pointer", transition: "all 0.3s" }}
              />
            ))}
          </Stack> */}
          <Stack
            direction='row'
            spacing={1}
            justifyContent='center'
            flexWrap='wrap'
            sx={{ gap: 1 }}>
            {styles.map((style) => (
              <Chip
                key={style}
                label={style}
                onClick={() => handleChangeStyle(style)}
                color={selectedStyle === style ? "primary" : "default"}
                sx={{ cursor: "pointer", transition: "all 0.3s" }}
              />
            ))}
          </Stack>
        </Box>

        <Grid container spacing={4}>
          {filteredProjects.map((project) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.id}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: 6,
                  },
                }}>
                <CardMedia
                  component='img'
                  height='280'
                  image={project.image}
                  alt={project.title}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ mb: 2 }}>
                    <Chip
                      label={project.style}
                      size='small'
                      color='primary'
                      variant='outlined'
                    />
                  </Box>
                  <Typography variant='h5' component='h2' gutterBottom>
                    {project.title}
                  </Typography>
                  <Typography
                    variant='body2'
                    color='text.secondary'
                    sx={{ mb: 1 }}>
                    {project.location} • {project.year}
                  </Typography>
                  <Typography variant='body2' paragraph>
                    {project.description}
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    Surface: {project.area}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    component={Link}
                    href={`/project/${project.id}`}
                    size='small'
                    endIcon={<ArrowForward />}>
                    Voir les détails
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {filteredProjects.length === 0 && (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography variant='h6' color='text.secondary'>
              Aucun projet trouvé dans cette catégorie
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default Projects;
