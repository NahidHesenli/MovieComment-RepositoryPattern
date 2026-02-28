import React, { useEffect, useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Box } from "@mui/material";

export default function MovieDialog({ open, onClose, onSave, title, initial }) {
    const [form, setForm] = useState({
        name: "",
        description: "",
        author: "",
        mainCharacter: "",
        imdb: "",
    });

    useEffect(() => {
        if (initial) {
            setForm({
                name: initial.name ?? "",
                description: initial.description ?? "",
                author: initial.author ?? "",
                mainCharacter: initial.mainCharacter ?? "",
                imdb: initial.imdb ?? "",
            });
        } else {
            setForm({ name: "", description: "", author: "", mainCharacter: "", imdb: "" });
        }
    }, [initial, open]);

    function change(k, v) {
        setForm((p) => ({ ...p, [k]: v }));
    }

    function submit() {
        const payload = {
            name: form.name,
            description: form.description,
            author: form.author,
            mainCharacter: form.mainCharacter,
            imdb: form.imdb === "" ? null : Number(form.imdb),
        };
        onSave(payload);
    }

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle sx={{ fontWeight: 900 }}>{title}</DialogTitle>
            <DialogContent>
                <Box sx={{ display: "grid", gap: 2, mt: 1 }}>
                    <TextField label="Name" value={form.name} onChange={(e) => change("name", e.target.value)} />
                    <TextField label="Description" value={form.description} onChange={(e) => change("description", e.target.value)} multiline minRows={3} />
                    <TextField label="Author" value={form.author} onChange={(e) => change("author", e.target.value)} />
                    <TextField label="Main Character" value={form.mainCharacter} onChange={(e) => change("mainCharacter", e.target.value)} />
                    <TextField label="IMDB (0-10)" value={form.imdb} onChange={(e) => change("imdb", e.target.value)} />
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
                <Button onClick={onClose}>Cancel</Button>
                <Button variant="contained" onClick={submit} sx={{ fontWeight: 900 }}>
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
}