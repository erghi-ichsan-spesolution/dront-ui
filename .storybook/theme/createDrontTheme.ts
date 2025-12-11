import * as locales from '@mui/material/locale';
import { createTheme, type ThemeOptions } from '@mui/material/styles';
import merge from 'lodash.merge';
import themeComponents from './themeComponents';
import themePalette from './themePalette';
import themeShadows from './themeShadows';
import typography from './themeTypography';

export type ThemeMode = 'light' | 'dark';

const appearanceState = {
  activeLanguage: 'en',
  activeMode: 'light',
  activeTheme: 'DRONT_THEME',
  borderRadius: 7,
  headerHeight: 70,
  isContainerFull: false,
  isCardShadow: true,
  sidebar: {
    background: '#0f0f0f',
    isCollapse: false,
    isHover: false,
    isMobile: false,
    itemColor: '#ffffff',
    itemHoverBackground: '#ecf2ff',
    itemHoverColor: '#5d87ff',
    itemSelectedBackground: '#5d87ff',
    itemSelectedColor: '#ffffff',
    miniWidth: 90,
    subheaderColor: '#cccccc',
    subMenuHoverBackground: '#0f0f0f',
    variant: 'dront',
    width: 340
  }
};

const createDrontTheme = (activeMode: ThemeMode = 'light') => {
  const palette = themePalette[activeMode];

  const shadows = themeShadows[activeMode];

  const direction = 'ltr';

  const baseTheme: ThemeOptions = {
    palette: {
      mode: activeMode,
      ...palette
    },
    shape: {
      borderRadius: appearanceState.borderRadius
    },
    direction,
    shadows,
    typography
  };

  const mergedTheme: ThemeOptions = merge(baseTheme, locales);

  const theme = createTheme(mergedTheme);

  theme.components = themeComponents(theme);

  return theme;
};

export default createDrontTheme;
