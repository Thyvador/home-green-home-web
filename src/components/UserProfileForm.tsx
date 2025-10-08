'use client';
import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Alert, Checkbox, FormControlLabel, FormGroup, Typography } from '@mui/material';
import { UsersService } from '@/services/api/services/UsersService';
import { ObjectivesService } from '@/services/api/services/ObjectivesService';
import { User } from '@/services/api';
import { Locale } from '@/i18n/i18n-config';
import { Objective } from '@/services/api/models/Objective';
import { Environment } from '@/services/api/models/Environment';
import { Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import { TFunction } from 'react-i18next';

interface UserProfileFormProps {
  user: User | null;
  refreshUser: () => Promise<void>;
  onUpdateSuccess?: (message: string) => void;
  onUpdateError?: (message: string) => void;
  hideActionButtons?: boolean;
  currentLang: Locale;
  t: TFunction; // Accept t as a prop
}

const UserProfileForm = React.forwardRef<{
  handleNameUpdate: () => Promise<boolean>;
  handleObjectivesUpdate: () => Promise<boolean>;
  handleEnvironmentUpdate: () => Promise<boolean>;
}, UserProfileFormProps>(({ user, refreshUser, onUpdateSuccess, onUpdateError, hideActionButtons,currentLang,  t }, ref) => {

  const [editableName, setEditableName] = useState(user?.name || '');
  const [selectedObjectives, setSelectedObjectives] = useState<string[]>(user?.objectives || []);
  const [allAvailableObjectives, setAllAvailableObjectives] = useState<Objective[]>([]);
  const [selectedEnvironment, setSelectedEnvironment] = useState<Environment>(user?.environment || Environment.CITY);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    setEditableName(user?.name || '');
    setSelectedObjectives(user?.objectives || []);
    setSelectedEnvironment(user?.environment || Environment.CITY);
  }, [user]);

  useEffect(() => {
    const fetchObjectives = async () => {
      try {
        const objectives = await ObjectivesService.getObjectives(currentLang as Locale);
        setAllAvailableObjectives(objectives);
      } catch (error: any) {
        setMessage({ type: 'error', text: error.body?.message || t('profilePage.fetchObjectivesFailed') });
        onUpdateError?.(error.body?.message || t('profilePage.fetchObjectivesFailed'));
      }
    };

    fetchObjectives();
  }, [t, onUpdateError]);

  const handleNameUpdate = async () => {
    setMessage(null);
    if (!user?.email) {
      setMessage({ type: 'error', text: t('profilePage.userEmailNotFound') });
      onUpdateError?.(t('profilePage.userEmailNotFound'));
      return false;
    }
    try {
      await UsersService.putUsersMe({ name: editableName });
      setMessage({ type: 'success', text: t('profilePage.nameUpdatedSuccessfully') });
      onUpdateSuccess?.(t('profilePage.nameUpdatedSuccessfully'));
      return true;
    } catch (error: any) {
      setMessage({ type: 'error', text: error.body?.message || t('profilePage.nameUpdateFailed') });
      onUpdateError?.(error.body?.message || t('profilePage.nameUpdateFailed'));
      return false;
    }
  };

  const handleObjectivesUpdate = async () => {
    setMessage(null);
    if (!user?.email) {
      setMessage({ type: 'error', text: t('profilePage.userEmailNotFound') });
      onUpdateError?.(t('profilePage.userEmailNotFound'));
      return false;
    }
    try {
      await UsersService.putUsersMe({ objectives: selectedObjectives});
      setMessage({ type: 'success', text: t('profilePage.objectivesUpdatedSuccessfully') });
      onUpdateSuccess?.(t('profilePage.objectivesUpdatedSuccessfully'));
      return true;
    } catch (error: any) {
      setMessage({ type: 'error', text: error.body?.message || t('profilePage.objectivesUpdateFailed') });
      onUpdateError?.(error.body?.message || t('profilePage.objectivesUpdateFailed'));
      return false;
    }
  };

  const handleEnvironmentUpdate = async () => {
    setMessage(null);
    if (!user?.email) {
      setMessage({ type: 'error', text: t('profilePage.userEmailNotFound') });
      onUpdateError?.(t('profilePage.userEmailNotFound'));
      return false;
    }
    try {
      await UsersService.putUsersMe({ environment: selectedEnvironment });
      setMessage({ type: 'success', text: t('profilePage.environmentUpdatedSuccessfully') });
      onUpdateSuccess?.(t('profilePage.environmentUpdatedSuccessfully'));
      return true;
    } catch (error: any) {
      setMessage({ type: 'error', text: error.body?.message || t('profilePage.environmentUpdateFailed') });
      onUpdateError?.(error.body?.message || t('profilePage.environmentUpdateFailed'));
      return false;
    }
  };

  const handleObjectiveChange = (objective: Objective) => {
    setSelectedObjectives((prevSelected) =>
      prevSelected.includes(objective.id)
        ? prevSelected.filter((o) => o !== objective.id)
        : [...prevSelected, objective.id]
    );
  };

  React.useImperativeHandle(ref, () => ({
    handleNameUpdate,
    handleObjectivesUpdate,
    handleEnvironmentUpdate,
  }));

  return (
    <Box>
      {message && (
        <Alert severity={message.type} sx={{ mb: 2 }}>
          {message.text}
        </Alert>
      )}

      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom>{t('profilePage.userInfo')}</Typography>
        <TextField
          label={t('profilePage.name')}
          value={editableName}
          onChange={(e) => setEditableName(e.target.value)}
          fullWidth
          margin="normal"
        />
        <TextField
          label={t('profilePage.email')}
          value={user?.email || ''}
          fullWidth
          margin="normal"
          disabled
          InputProps={{ readOnly: true }}
        />
        {!hideActionButtons && (
          <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleNameUpdate}>
            {t('profilePage.updateName')}
          </Button>
        )}
      </Box>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>{t('profilePage.userObjectives')}</Typography>
        <FormGroup>
          {allAvailableObjectives.map((objective) => (
            <FormControlLabel
              key={objective.id}
              control={
                <Checkbox
                  checked={selectedObjectives.includes(objective.id)}
                  onChange={() => handleObjectiveChange(objective)}
                />
              }
              label={objective.title}
            />
          ))}
        </FormGroup>
        {!hideActionButtons && (
          <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleObjectivesUpdate}>
            {t('profilePage.updateObjectives')}
          </Button>
        )}
      </Box>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>{t('profilePage.environment')}</Typography>
        <FormControl fullWidth margin="normal">
          <InputLabel id="environment-select-label">{t('profilePage.environment')}</InputLabel>
          <Select
            labelId="environment-select-label"
            id="environment-select"
            value={selectedEnvironment}
            label={t('profilePage.environment')}
            onChange={(e) => setSelectedEnvironment(e.target.value as Environment)}
          >
            {Object.values(Environment).map((env) => (
              <MenuItem key={env} value={env}>
                {t(`profilePage.environmentOptions.${env}`)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        {!hideActionButtons && (
          <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleEnvironmentUpdate}>
            {t('profilePage.updateEnvironment')}
          </Button>
        )}
      </Box>
    </Box>
  );
});

export default UserProfileForm;
