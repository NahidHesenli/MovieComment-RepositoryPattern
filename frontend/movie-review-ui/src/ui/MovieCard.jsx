import React from "react";
import { Card, CardContent, Typography, Chip, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function posterFor(name) {
    // API-də poster yoxdur — random “cinema gradient” + emoji vibe
    const colors = ["#1b1b3a", "#0b3d91", "#2d1e2f", "#123", "#3b1d2a"];
    const c = colors[(name?.length || 0) % colors.length];
    return c;
}

export default function MovieCard({ movie }) {
    return (
        <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <Card sx={{ overflow: "hidden" }}>
                <Box
                    sx={{
                        height: 160,
                        background: `radial-gradient(circle at 20% 10%, rgba(255,255,255,.25), transparent 40%), linear-gradient(135deg, ${posterFor(movie.name)}, #000)`,
                        display: "flex",
                        alignItems: "end",
                        p: 2,
                    }}
                >
                    <Typography variant="h6" sx={{ fontWeight: 900 }}>
                        {movie.name}
                    </Typography>
                </Box>

                <CardContent sx={{ display: "grid", gap: 1.2 }}>
                    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                        <Chip label={`IMDB: ${movie.imdb ?? "N/A"}`} />
                        <Chip label={`Main: ${movie.mainCharacter || "-"}`} variant="outlined" />
                    </Box>

                    <Typography sx={{ opacity: 0.8 }}>
                        Author: <b>{movie.author || "-"}</b>
                    </Typography>

                    <Button
                        component={Link}
                        to={`/movie/${movie.id}`}
                        variant="contained"
                        sx={{ fontWeight: 800 }}
                    >
                        Open details
                    </Button>
                </CardContent>
            </Card>
        </motion.div>
    );
}