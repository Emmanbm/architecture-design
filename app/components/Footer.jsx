"use client";

import {
  Box,
  Container,
  Typography,
  Grid,
  IconButton,
  Link as MuiLink,
} from "@mui/material";
import {
  Facebook,
  Instagram,
  LinkedIn,
  Email,
  Phone,
  LocationOn,
  X as Twitter,
} from "@mui/icons-material";
import Link from "next/link";
import { contacts } from "../data/contactData";

const Footer = () => {
  return (
    <Box
      component='footer'
      sx={{
        backgroundColor: "#1a1a1a",
        color: "white",
        py: 6,
        mt: "auto",
      }}>
      <Container maxWidth='lg'>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant='h6' gutterBottom>
              Architecture&Design
            </Typography>
            <Typography variant='body2' sx={{ mb: 2 }}>
              Créer des espaces uniques qui reflètent votre personnalité et
              subliment votre quotidien.
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton color='inherit' size='small'>
                <Facebook />
              </IconButton>
              <IconButton color='inherit' size='small'>
                <Instagram />
              </IconButton>
              <IconButton color='inherit' size='small'>
                <LinkedIn />
              </IconButton>
              <IconButton color='inherit' size='small'>
                <Twitter />
              </IconButton>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant='h6' gutterBottom>
              Navigation
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <MuiLink
                component={Link}
                href='/'
                color='inherit'
                underline='hover'>
                Accueil
              </MuiLink>
              <MuiLink
                component={Link}
                href='/projects'
                color='inherit'
                underline='hover'>
                Projets
              </MuiLink>
              <MuiLink
                component={Link}
                href='/gallery'
                color='inherit'
                underline='hover'>
                Galerie
              </MuiLink>
              <MuiLink
                component={Link}
                href='/contact'
                color='inherit'
                underline='hover'>
                Contact
              </MuiLink>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant='h6' gutterBottom>
              Contact
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Email fontSize='small' />
                <Typography variant='body2'>architecte@netc.fr</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Email fontSize='small' />
                <Typography variant='body2'>
                  contact@architecture-design.archi
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Phone fontSize='small' />
                <Typography variant='body2'>+33 6 12 59 06 25</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <LocationOn fontSize='small' />
                <Typography variant='body2'>
                  Route de l'Armée des Alpes Sainte-Agnès 06500, France
                </Typography>
              </Box>
            </Box>
          </Grid>
          {/* {contacts.map((contact) => (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Email fontSize='small' />
              <Typography variant='body2'>architecte@netc.fr</Typography>
            </Box>
          ))} */}
        </Grid>
        <Box
          sx={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            mt: 4,
            pt: 3,
            textAlign: "center",
          }}>
          <Typography variant='body2'>
            © {new Date().getFullYear()} Architecture&Design. Tous droits
            réservés.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
