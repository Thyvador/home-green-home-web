"use client";

import ThemeRegistry from "@/ThemeRegistry";
import { AuthProvider } from "../contexts/AuthContext";
import i18n from "../i18n/i18n";
import { I18nextProvider } from "react-i18next";
import { LanguageProvider } from "../contexts/LanguageContext";
import { ObjectivesProvider } from "../contexts/ObjectivesContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <LanguageProvider>
        <ObjectivesProvider>
          <I18nextProvider i18n={i18n}>
            <ThemeRegistry>
              {children}
            </ThemeRegistry>
          </I18nextProvider>
        </ObjectivesProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}
