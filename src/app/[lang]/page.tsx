import Link from 'next/link';
import { getDictionary } from '../../i18n/get-dictionary';
import { i18n, Locale } from '../../i18n/i18n-config';
import { Container, Box, Typography, Button, Grid, AppBar, Toolbar } from '@mui/material';

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function HomePage(props: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);

  return (
    <Box component="div">
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {dict.appTitle}
          </Typography>
          <Link href={`/${lang}/login`} passHref>
            <Button color="inherit">{dict.login}</Button>
          </Link>
          <Link href={`/${lang}/register`} passHref>
            <Button color="inherit">{dict.register}</Button>
          </Link>
        </Toolbar>
      </AppBar>

      <Box
        component="header"
        sx={{
          textAlign: 'center',
          py: 12,
          backgroundColor: 'primary.light',
          color: 'primary.contrastText',
        }}
      >
        <Container>
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            {dict.heroTitle}
          </Typography>
          <Typography variant="h5" component="p" sx={{ mb: 4, maxWidth: '800px', mx: 'auto' }}>
            {dict.heroSubtitle}
          </Typography>
          <Link href={`/${lang}/register`} passHref>
            <Button variant="contained" color="secondary" size="large">
              {dict.getStarted}
            </Button>
          </Link>
        </Container>
      </Box>

      <Box component="section" sx={{ py: 8, textAlign: 'center' }}>
        <Container>
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main' }}>
            {dict.howItWorksTitle}
          </Typography>
          <Grid container spacing={4} justifyContent="center" sx={{ mt: 4 }}>
            <Grid item xs={12} sm={4}>
              <Box>
                <Typography variant="h5" component="h3" gutterBottom>
                  {dict.step1Title}
                </Typography>
                <Typography variant="body1">{dict.step1Text}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box>
                <Typography variant="h5" component="h3" gutterBottom>
                  {dict.step2Title}
                </Typography>
                <Typography variant="body1">{dict.step2Text}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box>
                <Typography variant="h5" component="h3" gutterBottom>
                  {dict.step3Title}
                </Typography>
                <Typography variant="body1">{dict.step3Text}</Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box component="section" sx={{ py: 8, textAlign: 'center', backgroundColor: 'primary.light', color: 'primary.contrastText' }}>
        <Container>
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
            {dict.missionTitle}
          </Typography>
          <Typography variant="h5" component="p" sx={{ maxWidth: '800px', mx: 'auto' }}>
            {dict.missionText}
          </Typography>
        </Container>
      </Box>

      <Box
        component="footer"
        sx={{
          py: 3,
          textAlign: 'center',
          backgroundColor: '#333',
          color: '#fff',
        }}
      >
        <Container>
          <Typography variant="body2">{dict.copyright}</Typography>
        </Container>
      </Box>
    </Box>
  );
}