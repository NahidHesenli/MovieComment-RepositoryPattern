import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Divider,
    Typography,
    IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import toast from "react-hot-toast";
import ReactPlayer from "react-player";
import { motion } from "framer-motion";

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip as RTooltip } from "recharts";

import { api, endpoints } from "../api/api.js";
import MovieDialog from "../ui/MovieDialog.jsx";
import CommentDialog from "../ui/CommentDialog.jsx";

export default function MovieDetailsPage() {
    const { id } = useParams();
    const nav = useNavigate();

    const [movie, setMovie] = useState(null);
    const [editOpen, setEditOpen] = useState(false);

    const [commentOpen, setCommentOpen] = useState(false);
    const [editComment, setEditComment] = useState(null);

    // UI-only trailer suggestion (API-də yoxdur)
    const trailerUrl = useMemo(() => {
        const q = encodeURIComponent(movie?.name || "movie trailer");
        return `https://www.youtube.com/results?search_query=${q}`;
    }, [movie?.name]);

    async function load() {
        try {
            const res = await api.get(endpoints.movieById(id));
            setMovie(res.data);
        } catch {
            toast.error("Movie tapılmadı");
            nav("/");
        }
    }

    useEffect(() => {
        load();
    }, [id]);

    async function updateMovie(payload) {
        try {
            await api.put(endpoints.movieById(id), payload);
            toast.success("Movie update olundu");
            setEditOpen(false);
            await load();
        } catch {
            toast.error("Update alınmadı");
        }
    }

    async function deleteMovie() {
        try {
            await api.delete(endpoints.movieById(id));
            toast.success("Movie silindi");
            nav("/");
        } catch {
            toast.error("Silinmədi");
        }
    }

    async function addComment(payload) {
        try {
            await api.post(endpoints.comments, payload);
            toast.success("Comment əlavə olundu");
            setCommentOpen(false);
            await load();
        } catch {
            toast.error("Comment əlavə olunmadı");
        }
    }

    async function updateComment(payload) {
        try {
            await api.put(endpoints.commentById(editComment.id), payload);
            toast.success("Comment update olundu");
            setEditComment(null);
            await load();
        } catch {
            toast.error("Update alınmadı");
        }
    }

    async function deleteComment(commentId) {
        try {
            await api.delete(endpoints.commentById(commentId));
            toast.success("Comment silindi");
            await load();
        } catch {
            toast.error("Silinmədi");
        }
    }

    function speak(text) {
        try {
            const u = new SpeechSynthesisUtterance(text);
            u.lang = "az-AZ";
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(u);
        } catch {
            toast.error("Text-to-speech işləmir (browser).");
        }
    }

    if (!movie) return null;

    // CHART DATA (comment text length)
    const chartData = (movie.comments || []).slice(0, 10).map((c, i) => ({
        name: `C${i + 1}`,
        len: (c.text || "").length,
    }));

    return (
        <Box sx={{ display: "grid", gap: 2 }}>
            {/* TOP BAR */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <IconButton onClick={() => nav("/")}>
                    <ArrowBackIcon />
                </IconButton>

                <Typography variant="h4" sx={{ fontWeight: 900 }}>
                    {movie.name}
                </Typography>

                <div style={{ flex: 1 }} />

                <Button startIcon={<EditIcon />} onClick={() => setEditOpen(true)} variant="outlined">
                    Edit
                </Button>

                <Button
                    startIcon={<DeleteIcon />}
                    onClick={deleteMovie}
                    color="error"
                    variant="contained"
                    sx={{ fontWeight: 900 }}
                >
                    Delete
                </Button>
            </Box>

            {/* MOVIE INFO + TRAILER */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <Card
                    sx={{
                        overflow: "hidden",
                        borderRadius: 4,
                        border: "1px solid rgba(255,255,255,.12)",
                        bgcolor: "rgba(0,0,0,.30)",
                        backdropFilter: "blur(14px)",
                    }}
                >
                    <CardContent sx={{ display: "grid", gap: 1.5 }}>
                        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                            <Chip label={`IMDB: ${movie.imdb ?? "N/A"}`} />
                            <Chip label={`Author: ${movie.author || "-"}`} variant="outlined" />
                            <Chip label={`Main: ${movie.mainCharacter || "-"}`} variant="outlined" />
                        </Box>

                        <Typography sx={{ opacity: 0.88 }}>
                            {movie.description || "No description."}
                        </Typography>

                        <Divider />

                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Typography variant="h6" sx={{ fontWeight: 900 }}>
                                🎞️ Trailer (multimedia)
                            </Typography>
                            <div style={{ flex: 1 }} />
                            <Button
                                variant="outlined"
                                onClick={() => speak(`${movie.name}. ${movie.description || ""}`)}
                                sx={{ fontWeight: 900, borderRadius: 999 }}
                            >
                                🔊 Read Movie
                            </Button>
                        </Box>

                        <Box sx={{ borderRadius: 3, overflow: "hidden" }}>
                            <ReactPlayer
                                url={"https://www.youtube.com/watch?v=dQw4w9WgXcQ"} // demo
                                width="100%"
                                height="320px"
                                controls
                            />
                        </Box>

                        <Typography sx={{ opacity: 0.72 }}>
                            İstəsən sonradan API-yə <b>TrailerUrl</b> əlavə edib DB-dən gətirərik.
                        </Typography>

                        <Button variant="text" onClick={() => window.open(trailerUrl, "_blank")}>
                            YouTube-da axtar
                        </Button>
                    </CardContent>
                </Card>
            </motion.div>

            {/* CHART SECTION */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                <Card
                    sx={{
                        borderRadius: 4,
                        border: "1px solid rgba(255,255,255,.12)",
                        bgcolor: "rgba(0,0,0,.30)",
                        backdropFilter: "blur(14px)",
                    }}
                >
                    <CardContent>
                        <Typography variant="h6" sx={{ fontWeight: 900, mb: 1 }}>
                            📊 Comment Activity (text length)
                        </Typography>

                        {(chartData.length === 0) ? (
                            <Typography sx={{ opacity: 0.7 }}>Chart üçün comment yoxdur.</Typography>
                        ) : (
                            <div style={{ height: 240 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData}>
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <RTooltip />
                                        <Bar dataKey="len" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </motion.div>

            {/* COMMENTS */}
            <Card
                sx={{
                    borderRadius: 4,
                    border: "1px solid rgba(255,255,255,.12)",
                    bgcolor: "rgba(0,0,0,.30)",
                    backdropFilter: "blur(14px)",
                }}
            >
                <CardContent sx={{ display: "grid", gap: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Typography variant="h6" sx={{ fontWeight: 900 }}>
                            💬 Comments ({movie.comments?.length ?? 0})
                        </Typography>

                        <div style={{ flex: 1 }} />

                        <Button variant="contained" sx={{ fontWeight: 900 }} onClick={() => setCommentOpen(true)}>
                            Add Comment
                        </Button>
                    </Box>

                    <Divider />

                    <Box sx={{ display: "grid", gap: 1.2 }}>
                        {(movie.comments || []).map((c) => (
                            <Card
                                key={c.id}
                                variant="outlined"
                                sx={{
                                    borderRadius: 3,
                                    bgcolor: "rgba(255,255,255,.03)",
                                    borderColor: "rgba(255,255,255,.12)",
                                }}
                            >
                                <CardContent sx={{ display: "grid", gap: 1 }}>
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                        <Typography sx={{ fontWeight: 900 }}>{c.title}</Typography>
                                        <div style={{ flex: 1 }} />

                                        <Button
                                            size="small"
                                            variant="outlined"
                                            onClick={() => speak(`${c.title}. ${c.text}`)}
                                            sx={{ borderRadius: 999, fontWeight: 800 }}
                                        >
                                            🔊 Speak
                                        </Button>

                                        <IconButton onClick={() => setEditComment(c)}>
                                            <EditIcon />
                                        </IconButton>

                                        <IconButton onClick={() => deleteComment(c.id)} color="error">
                                            <DeleteIcon />
                                        </IconButton>
                                    </Box>

                                    <Typography sx={{ opacity: 0.88 }}>{c.text}</Typography>
                                </CardContent>
                            </Card>
                        ))}

                        {(!movie.comments || movie.comments.length === 0) && (
                            <Typography sx={{ opacity: 0.7 }}>Hələ comment yoxdur.</Typography>
                        )}
                    </Box>
                </CardContent>
            </Card>

            {/* DIALOGS */}
            <MovieDialog
                open={editOpen}
                onClose={() => setEditOpen(false)}
                onSave={updateMovie}
                title="Edit Movie"
                initial={movie}
            />

            <CommentDialog
                open={commentOpen}
                onClose={() => setCommentOpen(false)}
                onSave={(payload) => addComment({ ...payload, movieId: movie.id })}
                title="Add Comment"
            />

            <CommentDialog
                open={!!editComment}
                onClose={() => setEditComment(null)}
                onSave={(payload) => updateComment({ ...payload, movieId: movie.id })}
                title="Edit Comment"
                initial={editComment}
            />
        </Box>
    );
}