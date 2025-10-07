"use client";

import ThemeRegistry from "@/ThemeRegistry";
import { AuthProvider } from "../contexts/AuthContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return <AuthProvider>
    <ThemeRegistry>
      {children}
      </ThemeRegistry>
    </AuthProvider>;
}
