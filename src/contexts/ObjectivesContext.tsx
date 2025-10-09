'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ObjectivesService } from '@/services/api/services/ObjectivesService';
import { Objective } from '@/services/api/models/Objective';
import { useLanguage } from './LanguageContext';
import { Locale } from '@/i18n/i18n-config';

interface ObjectivesContextType {
  allAvailableObjectives: Objective[];
  loadingObjectives: boolean;
  errorObjectives: string | null;
}

const ObjectivesContext = createContext<ObjectivesContextType | undefined>(undefined);

export const ObjectivesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { currentLang } = useLanguage();
  const [allAvailableObjectives, setAllAvailableObjectives] = useState<Objective[]>([]);
  const [loadingObjectives, setLoadingObjectives] = useState<boolean>(true);
  const [errorObjectives, setErrorObjectives] = useState<string | null>(null);

  useEffect(() => {
    const fetchObjectives = async () => {
      setLoadingObjectives(true);
      setErrorObjectives(null);
      try {
        const objectives = await ObjectivesService.getObjectives(currentLang as Locale);
        setAllAvailableObjectives(objectives);
      } catch (error: any) {
        setErrorObjectives(error.body?.message || 'Failed to fetch objectives');
      } finally {
        setLoadingObjectives(false);
      }
    };

    fetchObjectives();
  }, [currentLang]);

  return (
    <ObjectivesContext.Provider value={{ allAvailableObjectives, loadingObjectives, errorObjectives }}>
      {children}
    </ObjectivesContext.Provider>
  );
};

export const useObjectives = () => {
  const context = useContext(ObjectivesContext);
  if (context === undefined) {
    throw new Error('useObjectives must be used within an ObjectivesProvider');
  }
  return context;
};
