import React from "react";
import { createRoot } from "react-dom/client";
import { CssBaseline, Box } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import ThemeControlBox from "./Components/ThemeControls/ThemeControlBox";

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "class", // Optional: helps Electron handle dark mode classes
  },
  colorSchemes: {
    dark: true,
  },
});

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: "flex",
          w: "100%",
          h: "100%",
          alignItems: "center",
          justifyContent: "center",
          color: "text.primary",
          bgcolor: "background.default",
          p: 3,
        }}
      >
        <ThemeControlBox />
      </Box>
    </ThemeProvider>
  );
};

const root = createRoot(document.body);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
