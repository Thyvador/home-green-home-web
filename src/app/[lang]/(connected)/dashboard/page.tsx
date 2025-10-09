'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Box, Typography, List, ListItem, ListItemText, Dialog, DialogTitle, DialogContent, DialogActions, Button, Alert } from '@mui/material';
import { useAuth } from '@/contexts/AuthContext';
import UserProfileForm from '@/components/UserProfileForm';
import { useLanguage } from '@/contexts/LanguageContext';
import { useObjectives } from '@/contexts/ObjectivesContext';

export default function DashboardPage() {
  const { t } = useTranslation();
  const { user, refreshUser } = useAuth();
  const { currentLang } = useLanguage();
  const { allAvailableObjectives } = useObjectives();

  const [showFirstConnectionModal, setShowFirstConnectionModal] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const userProfileFormRef = useRef<{ handleNameUpdate: () => Promise<boolean>; handleObjectivesUpdate: () => Promise<boolean>; handleEnvironmentUpdate: () => Promise<boolean> }>(null);

  useEffect(() => {
    if (user && (!user.name || !user.objectives || user.objectives.length === 0)) {
      setShowFirstConnectionModal(true);
    }
  }, [user]);

  const handleSaveFirstConnection = async () => {
    if (userProfileFormRef.current) {
      const nameUpdated = await userProfileFormRef.current.handleNameUpdate();
      const objectivesUpdated = await userProfileFormRef.current.handleObjectivesUpdate();
      const environmentUpdated = await userProfileFormRef.current.handleEnvironmentUpdate();

      if (nameUpdated && objectivesUpdated && environmentUpdated) {
        refreshUser();
        setShowFirstConnectionModal(false);
      } else if (!nameUpdated) {
        setMessage({ type: 'error', text: t('dashboard.nameUpdateFailed') });
      } else if (!objectivesUpdated) {
        setMessage({ type: 'error', text: t('dashboard.objectivesUpdateFailed') });
      } else if (!environmentUpdated) {
        setMessage({ type: 'error', text: t('dashboard.environmentUpdateFailed') });
      }
    }
  };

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
          <Typography variant="body2">
            {t('dashboard.underConstruction')}
          </Typography>
        </Box>

        <Box sx={{ width: '100%', mt: 4 }}>
          <Typography component="h2" variant="h5" gutterBottom>
            {t('dashboard.yourObjectives')}
          </Typography>
          {user?.objectives && user.objectives.length > 0 ? (
            <List>
              {user.objectives.map((objectiveId, index) => {
                const objective = allAvailableObjectives.find(obj => obj.id === objectiveId);
                return objective ? (
                  <ListItem key={index}>
                    <ListItemText primary={objective.title} />
                  </ListItem>
                ) : null;
              })}
            </List>
          ) : (
            <Typography variant="body2">
              {t('dashboard.noObjectivesSelected')}
            </Typography>
          )}
        </Box>
      </Box>

      <Dialog open={showFirstConnectionModal} onClose={() => {}} disableEscapeKeyDown>
        <DialogTitle>{t('dashboard.welcomeToHomeGreenHome')}</DialogTitle>
        <DialogContent>
          {message && (
            <Alert severity={message.type} sx={{ mb: 2 }}>
              {message.text}
            </Alert>
          )}
          <Typography sx={{ mb: 2 }}>{t('dashboard.firstConnectionMessage')}</Typography>
          <UserProfileForm
            ref={userProfileFormRef}
            user={user}
            refreshUser={refreshUser}
            hideActionButtons={true}
            onUpdateSuccess={(msg) => setMessage({ type: 'success', text: msg })}
            onUpdateError={(msg) => setMessage({ type: 'error', text: msg })}
            t={t}
            currentLang={currentLang}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleSaveFirstConnection} color="primary" variant="contained">
            {t('dashboard.saveAndContinue')}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
