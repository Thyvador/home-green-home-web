import { createTheme } from '@mui/material/styles';

const themeJson = {
    "description": "TYPE: CUSTOM\nMaterial Theme Builder export 2025-08-22 10:44:18",
    "seed": "#1D5D51",
    "coreColors": {
        "primary": "#1D5D51",
        "secondary": "#FF7F11",
        "tertiary": "#50B4C8",
        "error": "#DC3545",
        "neutral": "#F9F9F0",
        "neutralVariant": "#333333"
    },
    "extendedColors": [],
    "schemes": {
        "light": {
            "primary": "#056B5C",
            "surfaceTint": "#056B5C",
            "onPrimary": "#FFFFFF",
            "primaryContainer": "#A0F2DE",
            "onPrimaryContainer": "#005145",
            "secondary": "#8B4F25",
            "onSecondary": "#FFFFFF",
            "secondaryContainer": "#FFDBC8",
            "onSecondaryContainer": "#6F3810",
            "tertiary": "#006877",
            "onTertiary": "#FFFFFF",
            "tertiaryContainer": "#A4EEFF",
            "onTertiaryContainer": "#004E5A",
            "error": "#904A4A",
            "onError": "#FFFFFF",
            "errorContainer": "#FFDAD9",
            "onErrorContainer": "#733334",
            "background": "#F5FBF7",
            "onBackground": "#171D1B",
            "surface": "#F9FAEF",
            "onSurface": "#1A1C16",
            "surfaceVariant": "#DBE4E6",
            "onSurfaceVariant": "#3F484A",
            "outline": "#6F797A",
            "outlineVariant": "#BFC8CA",
            "shadow": "#000000",
            "scrim": "#000000",
            "inverseSurface": "#2F312A",
            "inverseOnSurface": "#F0F2E6",
            "inversePrimary": "#84D6C3",
            "primaryFixed": "#A0F2DE",
            "onPrimaryFixed": "#00201A",
            "primaryFixedDim": "#84D6C3",
            "onPrimaryFixedVariant": "#005145",
            "secondaryFixed": "#FFDBC8",
            "onSecondaryFixed": "#321300",
            "secondaryFixedDim": "#FFB689",
            "onSecondaryFixedVariant": "#6F3810",
            "tertiaryFixed": "#A4EEFF",
            "onTertiaryFixed": "#001F25",
            "tertiaryFixedDim": "#83D2E4",
            "onTertiaryFixedVariant": "#004E5A",
            "surfaceDim": "#D9DBD0",
            "surfaceBright": "#F9FAEF",
            "surfaceContainerLowest": "#FFFFFF",
            "surfaceContainerLow": "#F3F5E9",
            "surfaceContainer": "#EDEFE4",
            "surfaceContainerHigh": "#E8E9DE",
            "surfaceContainerHighest": "#E2E3D8"
        },
        "dark": {
            "primary": "#84D6C3",
            "surfaceTint": "#84D6C3",
            "onPrimary": "#00382F",
            "primaryContainer": "#005145",
            "onPrimaryContainer": "#A0F2DE",
            "secondary": "#FFB689",
            "onSecondary": "#512300",
            "secondaryContainer": "#6F3810",
            "onSecondaryContainer": "#FFDBC8",
            "tertiary": "#83D2E4",
            "onTertiary": "#00363F",
            "tertiaryContainer": "#004E5A",
            "onTertiaryContainer": "#A4EEFF",
            "error": "#FFB3B2",
            "onError": "#561D1F",
            "errorContainer": "#733334",
            "onErrorContainer": "#FFDAD9",
            "background": "#0E1513",
            "onBackground": "#DEE4E1",
            "surface": "#12140E",
            "onSurface": "#E2E3D8",
            "surfaceVariant": "#3F484A",
            "onSurfaceVariant": "#BFC8CA",
            "outline": "#899294",
            "outlineVariant": "#3F484A",
            "shadow": "#000000",
            "scrim": "#000000",
            "inverseSurface": "#E2E3D8",
            "inverseOnSurface": "#2F312A",
            "inversePrimary": "#056B5C",
            "primaryFixed": "#A0F2DE",
            "onPrimaryFixed": "#00201A",
            "primaryFixedDim": "#84D6C3",
            "onPrimaryFixedVariant": "#005145",
            "secondaryFixed": "#FFDBC8",
            "onSecondaryFixed": "#321300",
            "secondaryFixedDim": "#FFB689",
            "onSecondaryFixedVariant": "#6F3810",
            "tertiaryFixed": "#A4EEFF",
            "onTertiaryFixed": "#001F25",
            "tertiaryFixedDim": "#83D2E4",
            "onTertiaryFixedVariant": "#004E5A",
            "surfaceDim": "#12140E",
            "surfaceBright": "#373A33",
            "surfaceContainerLowest": "#0C0F09",
            "surfaceContainerLow": "#1A1C16",
            "surfaceContainer": "#1E211A",
            "surfaceContainerHigh": "#282B24",
            "surfaceContainerHighest": "#33362E"
        }
    }
};

const { schemes } = themeJson;

const mapSchemeToPalette = (scheme: any) => ({
  primary: {
    main: scheme.primary,
    contrastText: scheme.onPrimary,
  },
  secondary: {
    main: scheme.secondary,
    contrastText: scheme.onSecondary,
  },
  error: {
    main: scheme.error,
    contrastText: scheme.onError,
  },
  background: {
    default: scheme.background,
    paper: scheme.surface,
  },
  text: {
    primary: scheme.onSurface,
    secondary: scheme.onSurfaceVariant,
  },
  divider: scheme.outline,
});

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    ...mapSchemeToPalette(schemes.light),
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    ...mapSchemeToPalette(schemes.dark),
  },
});