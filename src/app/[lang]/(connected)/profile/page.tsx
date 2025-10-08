'use client';

import React, { useState, useEffect } from 'react';

import { Container, Typography, TextField, Button, Box, Alert, Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { UsersService } from '@/services/api/services/UsersService';
import { useRouter, usePathname } from 'next/navigation';
import { i18n, Locale } from '@/i18n/i18n-config';
import UserProfileForm from '@/components/UserProfileForm';
import { useLanguage } from '@/contexts/LanguageContext';


export default function ProfilePage() {
  const { user, isAuthenticated, refreshUser } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const { currentLang, setLanguage } = useLanguage();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      setMessage({ type: 'error', text: t('profilePage.notAuthenticated') });
    }
  }, [isAuthenticated, t]);

  const handlePasswordChange = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage(null);

    if (newPassword !== confirmNewPassword) {
      setMessage({ type: 'error', text: t('profilePage.passwordsDoNotMatch') });
      return;
    }

    if (!user?.email) {
      setMessage({ type: 'error', text: t('profilePage.userEmailNotFound') });
      return;
    }

    try {
      await UsersService.putUsersMe({
          password: currentPassword,
          newPassword
      });
      setMessage({ type: 'success', text: t('profilePage.passwordUpdatedSuccessfully') });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      refreshUser();
    } catch (error: any) {
      setMessage({ type: 'error', text: error.body?.message || t('profilePage.passwordUpdateFailed') });
    }
  };

  const handleChangeLanguage = (event: any) => {
    const newLocale = event.target.value as Locale;
    setLanguage(newLocale);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {t('profilePage.title')}
      </Typography>

      {message && (
        <Alert severity={message.type} sx={{ mb: 2 }}>
          {message.text}
        </Alert>
      )}

      <UserProfileForm
        user={user}
        refreshUser={refreshUser}
        onUpdateSuccess={(msg) => setMessage({ type: 'success', text: msg })}
        onUpdateError={(msg) => setMessage({ type: 'error', text: msg })}
        t={t}
        currentLang={currentLang}
      />

      <Box component="form" onSubmit={handlePasswordChange} sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>{t('profilePage.changePassword')}</Typography>
        <TextField
          label={t('profilePage.currentPassword')}
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label={t('profilePage.newPassword')}
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label={t('profilePage.confirmNewPassword')}
          type="password"
          value={confirmNewPassword}
          onChange={(e) => setConfirmNewPassword(e.target.value)}
          fullWidth
          margin="normal"
          required
        />
        <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
          {t('profilePage.updatePassword')}
        </Button>
      </Box>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>{t('profilePage.language')}</Typography>
        <FormControl fullWidth margin="normal">
          <InputLabel id="language-select-label">{t('profilePage.language')}</InputLabel>
          <Select
            labelId="language-select-label"
            id="language-select"
            value={currentLang}
            label={t('profilePage.language')}
            onChange={handleChangeLanguage}
          >
            {i18n.locales.map((locale) => (
              <MenuItem key={locale} value={locale}>
                {locale.toUpperCase()}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </Container>
  );
}
