import React, { useMemo, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { CssBaseline, AppBar, Toolbar, Typography, IconButton, Container } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { Toaster } from "react-hot-toast";
import CinematicBackground from "./ui/CinematicBackground.jsx";

import MoviesPage from "./pages/MoviesPage.jsx";
import MovieDetailsPage from "./pages/MovieDetailsPage.jsx";

export default function App() {
    const [mode, setMode] = useState("dark");

    const theme = useMemo(
        () =>
            createTheme({
                palette: { mode },
                shape: { borderRadius: 18 },
            }),
        [mode]
    );

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <CinematicBackground />
            <Toaster position="top-right" />

            <AppBar position="sticky" elevation={0} color="transparent">
                <Toolbar sx={{ gap: 2 }}>
                    <Typography
                        component={Link}
                        to="/"
                        variant="h6"
                        sx={{ textDecoration: "none", color: "inherit", fontWeight: 800 }}
                    >
                        🎬 Movie Comment
                    </Typography>

                    <div style={{ flex: 1 }} />

                    <IconButton onClick={() => setMode((m) => (m === "dark" ? "light" : "dark"))}>
                        {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
                    </IconButton>
                </Toolbar>
            </AppBar>

            <Container sx={{ py: 3 }}>
                <Routes>
                    <Route path="/" element={<MoviesPage />} />
                    <Route path="/movie/:id" element={<MovieDetailsPage />} />
                </Routes>
            </Container>
        </ThemeProvider>
    );
}