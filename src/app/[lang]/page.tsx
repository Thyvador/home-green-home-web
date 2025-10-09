import Link from 'next/link';
import { getDictionary } from '../../i18n/get-dictionary';
import { i18n, Locale } from '../../i18n/i18n-config';
import { Container, Box, Typography, Button, Grid, AppBar, Toolbar, Card, CardContent, CardMedia } from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLeaf, faBullseye, faTrophy, faUsers, faLightbulb, faCheckCircle, faStar, faAward, faTasks, faHeart, faUserShield, faCrosshairs } from '@fortawesome/free-solid-svg-icons';

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function HomePage(props: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await props.params;
  const dict: any = await getDictionary(lang);

  return (
    <Box component="div">
      <AppBar position="static" sx={{ bgcolor: 'primary.dark' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            {dict.appTitle}
          </Typography>
          <Link href={`/${lang}/login`} passHref>
            <Button color="inherit" sx={{ color: 'white' }}>{dict.login}</Button>
          </Link>
          <Link href={`/${lang}/register`} passHref>
            <Button color="inherit" sx={{ color: 'white' }}>{dict.register}</Button>
          </Link>
        </Toolbar>
      </AppBar>

      <Box
        component="header"
        sx={{
          textAlign: 'center',
          py: 16,
          backgroundColor: 'primary.main',
          color: 'white',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
            {dict.heroTitle}
          </Typography>
          <Typography variant="h5" component="p" sx={{ mb: 5, maxWidth: '800px', mx: 'auto', fontSize: { xs: '1rem', md: '1.25rem' } }}>
            {dict.heroSubtitle}
          </Typography>
          <Link href={`/${lang}/register`} passHref>
            <Button variant="contained" color="secondary" size="large" sx={{ px: 5, py: 1.5, borderRadius: 5, fontWeight: 'bold', boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)' }}>
              {dict.getStarted}
            </Button>
          </Link>
        </Container>
      </Box>

      <Box component="section" sx={{ py: 10, textAlign: 'center', bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main', mb: 6 }}>
            {dict.howItWorksTitle}
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            <Grid item  xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faLeaf} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict.step1Title}
                  </Typography>
                  <Typography variant="body1">{dict.step1Text}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faBullseye} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict.step2Title}
                  </Typography>
                  <Typography variant="body1">{dict.step2Text}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faTrophy} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict.step3Title}
                  </Typography>
                  <Typography variant="body1">{dict.step3Text}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box component="section" sx={{ py: 10, textAlign: 'center', backgroundColor: 'primary.light', color: 'primary.contrastText' }}>
        <Container maxWidth="md">
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold', mb: 6 }}>
            {dict.missionTitle}
          </Typography>
          <Typography variant="h5" component="p" sx={{ maxWidth: '800px', mx: 'auto', fontSize: { xs: '1rem', md: '1.25rem' } }}>
            {dict.missionText}
          </Typography>
        </Container>
      </Box>

      <Box component="section" sx={{ py: 10, textAlign: 'center', bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main', mb: 6 }}>
            {dict['homeContent.whatWeDo.title']}
          </Typography>
          <Typography variant="h5" component="p" sx={{ mb: 4, maxWidth: '800px', mx: 'auto' }}>
            {dict['homeContent.whatWeDo.text']}
          </Typography>

          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main', mt: 8, mb: 6 }}>
            {dict['homeContent.how.title']}
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faUsers} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict['homeContent.how.point1']}
                  </Typography>
                  <Typography variant="body1">{dict['homeContent.how.point1.text']}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faLightbulb} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict['homeContent.how.point2']}
                  </Typography>
                  <Typography variant="body1">{dict['homeContent.how.point2.text']}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faCrosshairs} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict['homeContent.how.point3']}
                  </Typography>
                  <Typography variant="body1">{dict['homeContent.how.point3.text']}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main', mt: 8, mb: 6 }}>
            {dict['homeContent.howToContribute.title']}
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faCheckCircle} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict['homeContent.howToContribute.point1']}
                  </Typography>
                  <Typography variant="body1">{dict['homeContent.howToContribute.point1.text']}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faTasks} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict['homeContent.howToContribute.point2']}
                  </Typography>
                  <Typography variant="body1">{dict['homeContent.howToContribute.point2.text']}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faAward} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict['homeContent.howToContribute.point3']}
                  </Typography>
                  <Typography variant="body1">{dict['homeContent.howToContribute.point3.text']}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main', mt: 8, mb: 6 }}>
            {dict['homeContent.whatsInItForYou.title']}
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faHeart} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict['homeContent.whatsInItForYou.point1']}
                  </Typography>
                  <Typography variant="body1">{dict['homeContent.whatsInItForYou.point1.text']}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faStar} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict['homeContent.whatsInItForYou.point2']}
                  </Typography>
                  <Typography variant="body1">{dict['homeContent.whatsInItForYou.point2.text']}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faAward} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict['homeContent.whatsInItForYou.point3']}
                  </Typography>
                  <Typography variant="body1">{dict['homeContent.whatsInItForYou.point3.text']}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ height: '100%', width: "70vw", display: 'flex', flexDirection: 'column', p: 2, boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)', borderRadius: 2 }}>
                <CardMedia sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
                  <FontAwesomeIcon icon={faUserShield} color="primary" size='lg' />
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
                    {dict['homeContent.whatsInItForYou.point4']}
                  </Typography>
                  <Typography variant="body1">{dict['homeContent.whatsInItForYou.point4.text']}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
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