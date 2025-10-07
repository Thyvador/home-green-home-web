'use client';

import React, { createContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Box, Typography, List, ListItem, ListItemText } from '@mui/material';

export default function DashboardPage() {
  const { t } = useTranslation();
  return (
    <Container component="main" maxWidth="md">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography component="h1" variant="h4" gutterBottom>
          {t('dashboard.title')}
        </Typography>
        <Typography variant="body1" paragraph>
          {t('dashboard.welcomeMessage')}
        </Typography>

        <Box sx={{ width: '100%', mt: 4 }}>
          <Typography component="h2" variant="h5" gutterBottom>
            {t('dashboard.quickStats')}
          </Typography>
          <List>
            <ListItem>
              <ListItemText primary={t('dashboard.stat1')} />
            </ListItem>
            <ListItem>
              <ListItemText primary={t('dashboard.stat2')} />
            </ListItem>
          </List>
        </Box>

        <Box sx={{ width: '100%', mt: 4 }}>
          <Typography component="h2" variant="h5" gutterBottom>
            {t('dashboard.recentActivity')}
          </Typography>
          <Typography variant="body2">
            {t('dashboard.activityPlaceholder')}
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}
