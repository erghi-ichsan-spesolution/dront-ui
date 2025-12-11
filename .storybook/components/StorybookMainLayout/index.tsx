import React, { useState } from 'react';
import { ThemeProvider, CssBaseline, Box, Typography } from '@mui/material';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { createDrontTheme, type ThemeMode } from '../../theme';
import ThemeModeSwitch from '../ThemeModeSwitch';

interface StorybookMainLayoutProps extends React.PropsWithChildren {
  title?: string;
}

const StorybookMainLayout = ({ children, title }: StorybookMainLayoutProps) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const theme = createDrontTheme(themeMode);

  const onChangeMode: (_: React.ChangeEvent<HTMLInputElement>, checked: boolean) => void = (_, checked) => {
    setThemeMode(checked ? 'dark' : 'light');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <MuiAppBar sx={{ position: 'fixed', top: 0, left: 0 }}>
        <Toolbar sx={{ justifyContent: 'end' }}>
          <ThemeModeSwitch value={themeMode === 'light'} onChange={onChangeMode} />
        </Toolbar>
      </MuiAppBar>

      <Box component="main" mt={6} py={2}>
        <Typography variant="h2" component="h1" mb={2}>
          {title}
        </Typography>

        {children}
      </Box>
    </ThemeProvider>
  );
};

export default StorybookMainLayout;
