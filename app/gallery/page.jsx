"use client";

import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Dialog,
  IconButton,
  Stack,
  Chip,
} from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";
import { projects } from "../data/projectsData";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const allImages = projects.flatMap((p) =>
    p.images.map((image) => ({
      url: image,
      title: p.title,
      category: p.category,
      location: p.location,
    })),
  );
  const categories = [
    "Tous",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];
  const filteredImages =
    selectedCategory === "Tous"
      ? allImages
      : allImages.filter((img) => img.category === selectedCategory);

  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth='xl'>
        <Box sx={{ mb: 6, textAlign: "center" }}>
          <Typography variant='h3' component='h1' gutterBottom>
            Galerie Photo
          </Typography>
          <Typography variant='body1' color='text.secondary' sx={{ mb: 4 }}>
            Explorez notre collection de réalisations en architecture
            d'intérieur
          </Typography>

          <Stack
            direction='row'
            spacing={1}
            justifyContent='center'
            flexWrap='wrap'
            sx={{ gap: 1 }}>
            {categories.map((category) => (
              <Chip
                key={category}
                label={category}
                onClick={() => setSelectedCategory(category)}
                color={selectedCategory === category ? "primary" : "default"}
                sx={{
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}
              />
            ))}
          </Stack>
        </Box>

        <ImageList
          variant='masonry'
          cols={4}
          gap={16}
          sx={{
            "& .MuiImageListItem-root": {
              overflow: "hidden",
              borderRadius: 2,
              cursor: "pointer",
              transition: "transform 0.3s",
              "&:hover": {
                transform: "scale(1.02)",
                "& .MuiImageListItemBar-root": {
                  opacity: 1,
                },
              },
            },
            "@media (max-width: 1200px)": {
              gridTemplateColumns: "repeat(3, 1fr) !important",
            },
            "@media (max-width: 900px)": {
              gridTemplateColumns: "repeat(2, 1fr) !important",
            },
            "@media (max-width: 600px)": {
              gridTemplateColumns: "1fr !important",
            },
          }}>
          {filteredImages.map((image, index) => (
            <ImageListItem
              key={index}
              onClick={() => setSelectedImage(image.url)}>
              <img
                src={image.url}
                alt={image.title}
                loading='lazy'
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                }}
              />
              <ImageListItemBar
                title={image.title}
                subtitle={image.location}
                sx={{
                  opacity: 0,
                  transition: "opacity 0.3s",
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)",
                }}
              />
            </ImageListItem>
          ))}
        </ImageList>

        {filteredImages.length === 0 && (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography variant='h6' color='text.secondary'>
              Aucune image trouvée dans cette catégorie
            </Typography>
          </Box>
        )}

        <Dialog
          open={selectedImage !== null}
          onClose={() => setSelectedImage(null)}
          maxWidth='lg'
          fullWidth
          PaperProps={{
            sx: {
              backgroundColor: "transparent",
              boxShadow: "none",
              overflow: "hidden",
            },
          }}>
          <Box sx={{ position: "relative" }}>
            <IconButton
              onClick={() => setSelectedImage(null)}
              sx={{
                position: "absolute",
                top: 16,
                right: 16,
                backgroundColor: "rgba(0,0,0,0.5)",
                color: "white",
                "&:hover": {
                  backgroundColor: "rgba(0,0,0,0.7)",
                },
                zIndex: 1,
              }}>
              <CloseIcon />
            </IconButton>
            {selectedImage && (
              <Box
                component='img'
                src={selectedImage}
                alt='Image agrandie'
                sx={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  maxHeight: "90vh",
                  objectFit: "contain",
                }}
              />
            )}
          </Box>
        </Dialog>
      </Container>
    </Box>
  );
};

export default Gallery;
