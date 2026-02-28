import React, { useEffect, useMemo, useState } from "react";
import { Box, Button, Grid, TextField, MenuItem, Typography, Card } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Howl } from "howler";

import { api, endpoints } from "../api/api.js";
import MovieCard from "../ui/MovieCard.jsx";
import MovieDialog from "../ui/MovieDialog.jsx";

export default function MoviesPage() {
    const [movies, setMovies] = useState([]);
    const [q, setQ] = useState("");
    const [sort, setSort] = useState("name");
    const [open, setOpen] = useState(false);

    // click sound (public/media/click.mp3)
    const click = useMemo(() => new Howl({ src: ["/media/click.mp3"], volume: 0.6 }), []);

    async function load() {
        try {
            const res = await api.get(endpoints.movies);
            setMovies(res.data);
        } catch (e) {
            toast.error("Movies yüklənmədi");
        }
    }

    useEffect(() => {
        load();
    }, []);

    const filtered = useMemo(() => {
        const s = q.trim().toLowerCase();
        let list = movies.filter((m) => (m.name || "").toLowerCase().includes(s));

        if (sort === "imdb") list = list.sort((a, b) => (b.imdb ?? -1) - (a.imdb ?? -1));
        if (sort === "name") list = list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));

        return list;
    }, [movies, q, sort]);

    async function createMovie(payload) {
        try {
            await api.post(endpoints.movies, payload);

            // WOW effects
            click.play();
            confetti({ particleCount: 120, spread: 70, origin: { y: 0.2 } });

            toast.success("Movie əlavə olundu");
            setOpen(false);
            await load();
        } catch {
            toast.error("Əlavə etmək alınmadı");
        }
    }

    return (
        <Box>
            {/* HERO WOW SECTION */}
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
                <Card
                    sx={{
                        mb: 3,
                        overflow: "hidden",
                        borderRadius: 4,
                        border: "1px solid rgba(255,255,255,.14)",
                        bgcolor: "rgba(0,0,0,.35)",
                        backdropFilter: "blur(14px)",
                        boxShadow: "0 20px 60px rgba(0,0,0,.45)",
                    }}
                >
                    <div style={{ position: "relative", height: 260 }}>
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                    "radial-gradient(circle at 15% 15%, rgba(124,58,237,.45), transparent 45%)," +
                                    "radial-gradient(circle at 85% 25%, rgba(34,197,94,.30), transparent 55%)," +
                                    "radial-gradient(circle at 60% 90%, rgba(6,182,212,.28), transparent 55%)," +
                                    "linear-gradient(180deg, rgba(0,0,0,.10), rgba(0,0,0,.68))",
                            }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                padding: 22,
                                display: "grid",
                                alignContent: "center",
                                gap: 10,
                            }}
                        >
                            <Typography variant="h3" sx={{ fontWeight: 950, letterSpacing: -1 }}>
                                🎥 Movie Comment Experience
                            </Typography>
                            <Typography sx={{ opacity: 0.88, maxWidth: 860, fontSize: 16 }}>
                                Rəngli neon UI • Animations • Sound • Confetti • Interactive movie dashboard
                            </Typography>

                            <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mt: 1 }}>
                                <Button
                                    variant="contained"
                                    startIcon={<AddIcon />}
                                    onClick={() => {
                                        click.play();
                                        setOpen(true);
                                    }}
                                    sx={{ fontWeight: 900, px: 2.2, py: 1.1, borderRadius: 999 }}
                                >
                                    ✨ Add Movie
                                </Button>

                                <Button
                                    variant="outlined"
                                    onClick={() => {
                                        click.play();
                                        toast("Tip: Movie aç → comment əlavə et → edit/delete et 😄");
                                    }}
                                    sx={{ fontWeight: 900, borderRadius: 999 }}
                                >
                                    🚀 Tips
                                </Button>
                            </Box>
                        </div>
                    </div>
                </Card>
            </motion.div>

            {/* PAGE HEADER */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <Typography variant="h4" sx={{ fontWeight: 900, mb: 1 }}>
                    Movies
                </Typography>
                <Typography sx={{ opacity: 0.75, mb: 3 }}>
                    Axtar, sırala, aç — comment-ləri idarə et.
                </Typography>
            </motion.div>

            {/* FILTERS */}
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 3 }}>
                <TextField value={q} onChange={(e) => setQ(e.target.value)} label="Search by name" fullWidth />

                <TextField select label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} sx={{ minWidth: 180 }}>
                    <MenuItem value="name">Name</MenuItem>
                    <MenuItem value="imdb">IMDB</MenuItem>
                </TextField>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => {
                        click.play();
                        setOpen(true);
                    }}
                    sx={{ fontWeight: 800 }}
                >
                    Add Movie
                </Button>
            </Box>

            {/* GRID */}
            <Grid container spacing={2}>
                {filtered.map((m) => (
                    <Grid item xs={12} sm={6} md={4} key={m.id}>
                        <MovieCard movie={m} />
                    </Grid>
                ))}
            </Grid>

            <MovieDialog open={open} onClose={() => setOpen(false)} onSave={createMovie} title="Add a Movie" />
        </Box>
    );
}