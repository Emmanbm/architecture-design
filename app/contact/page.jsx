"use client";

import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";
import { Email, Phone, LocationOn, Send } from "@mui/icons-material";

const INITIAL_VALUES = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_VALUES);

  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form data:", formData);
    setOpenSnackbar(true);
    setFormData(INITIAL_VALUES);
  };
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth='lg'>
        {/* Header */}
        <Box sx={{ mb: 6, textAlign: "center" }}>
          <Typography variant='h3' component='h1' gutterBottom>
            Contactez-nous
          </Typography>
          <Typography variant='body1' color='text.secondary'>
            Parlez-nous de votre projet, nous serons ravis de vous accompagner
          </Typography>
        </Box>

        <Grid container spacing={6}>
          {/* Contact Information */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ mb: 4 }}>
              <Typography variant='h5' gutterBottom>
                Nos Coordonnées
              </Typography>
              <Typography variant='body2' color='text.secondary' paragraph>
                N'hésitez pas à nous contacter par téléphone, email ou en
                visitant notre studio.
              </Typography>
            </Box>

            <Paper
              elevation={0}
              sx={{ p: 3, mb: 3, backgroundColor: "#f5f5f5" }}>
              <Box sx={{ display: "flex", alignItems: "flex-start", mb: 3 }}>
                <Box
                  sx={{
                    backgroundColor: "primary.main",
                    color: "white",
                    borderRadius: "50%",
                    p: 1.5,
                    mr: 2,
                  }}>
                  <LocationOn />
                </Box>
                <Box>
                  <Typography variant='h6' gutterBottom>
                    Adresse
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    Route de l'Armée des Alpes
                    <br />
                    06500 Sainte-Agnès, France
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", alignItems: "flex-start", mb: 3 }}>
                <Box
                  sx={{
                    backgroundColor: "primary.main",
                    color: "white",
                    borderRadius: "50%",
                    p: 1.5,
                    mr: 2,
                  }}>
                  <Phone />
                </Box>
                <Box>
                  <Typography variant='h6' gutterBottom>
                    Téléphone
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    +33 6 12 59 06 25
                    <br />
                    Lun - Ven: 9h00 - 18h00
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                <Box
                  sx={{
                    backgroundColor: "primary.main",
                    color: "white",
                    borderRadius: "50%",
                    p: 1.5,
                    mr: 2,
                  }}>
                  <Email />
                </Box>
                <Box>
                  <Typography variant='h6' gutterBottom>
                    Email
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    architecte@netc.fr
                    <br />
                    contact@architecture-design.archi
                  </Typography>
                </Box>
              </Box>
            </Paper>

            {/* Map Placeholder */}
            <Box
              sx={{
                width: "100%",
                height: 300,
                backgroundColor: "#e0e0e0",
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
              <Typography variant='body2' color='text.secondary'>
                Carte Google Maps
              </Typography>
            </Box>
          </Grid>

          {/* Contact Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper elevation={2} sx={{ p: 4 }}>
              <Typography variant='h5' gutterBottom>
                Envoyez-nous un message
              </Typography>
              <Typography variant='body2' color='text.secondary' sx={{ mb: 3 }}>
                Remplissez le formulaire ci-dessous et nous vous répondrons dans
                les plus brefs délais.
              </Typography>

              <form onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label='Nom complet'
                      name='name'
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label='Email'
                      name='email'
                      type='email'
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label='Téléphone'
                      name='phone'
                      type='tel'
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label='Sujet'
                      name='subject'
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label='Message'
                      name='message'
                      multiline
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button
                      type='submit'
                      variant='contained'
                      size='large'
                      endIcon={<Send />}
                      fullWidth>
                      Envoyer le message
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Paper>
          </Grid>
        </Grid>

        {/* Success Snackbar */}
        <Snackbar
          open={openSnackbar}
          autoHideDuration={6000}
          onClose={() => setOpenSnackbar(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
          <Alert
            onClose={() => setOpenSnackbar(false)}
            severity='success'
            variant='filled'>
            Votre message a été envoyé avec succès ! Nous vous répondrons
            bientôt.
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default Contact;
