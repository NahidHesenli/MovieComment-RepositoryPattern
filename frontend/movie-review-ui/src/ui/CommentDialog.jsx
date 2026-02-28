import React, { useEffect, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Box,
    IconButton,
    Tooltip,
} from "@mui/material";
import MicIcon from "@mui/icons-material/Mic";
import StopIcon from "@mui/icons-material/Stop";
import toast from "react-hot-toast";

export default function CommentDialog({ open, onClose, onSave, title, initial }) {
    const [form, setForm] = useState({ title: "", text: "" });
    const [listening, setListening] = useState(false);
    const [recRef, setRecRef] = useState(null);

    useEffect(() => {
        if (initial) setForm({ title: initial.title ?? "", text: initial.text ?? "" });
        else setForm({ title: "", text: "" });
    }, [initial, open]);

    function submit() {
        onSave({ title: form.title, text: form.text });
    }

    function startMic() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            toast.error("Speech-to-text bu browserdə işləmir. Chrome istifadə et.");
            return;
        }

        // əgər artıq işləyirsə, stop elə
        if (recRef) {
            try {
                recRef.stop();
            } catch { }
            setRecRef(null);
            setListening(false);
            return;
        }

        const rec = new SpeechRecognition();
        rec.lang = "az-AZ"; // dəstəklənməsə belə yenə işləyə bilər
        rec.interimResults = true;

        setListening(true);
        setRecRef(rec);

        rec.onresult = (e) => {
            const text = Array.from(e.results).map((r) => r[0].transcript).join("");
            setForm((p) => ({ ...p, text }));
        };

        rec.onerror = () => {
            setListening(false);
            setRecRef(null);
            toast.error("Mikrofon xətası oldu (icazə verilib?).");
        };

        rec.onend = () => {
            setListening(false);
            setRecRef(null);
        };

        rec.start();
        toast("🎙️ Danış, mən yazım!");
    }

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle sx={{ fontWeight: 900 }}>{title}</DialogTitle>

            <DialogContent>
                <Box sx={{ display: "grid", gap: 2, mt: 1 }}>
                    <TextField
                        label="Title"
                        value={form.title}
                        onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    />

                    {/* Text + Mic */}
                    <Box sx={{ display: "flex", gap: 1, alignItems: "start" }}>
                        <TextField
                            label="Text"
                            value={form.text}
                            onChange={(e) => setForm((p) => ({ ...p, text: e.target.value }))}
                            multiline
                            minRows={4}
                            fullWidth
                        />

                        <Tooltip title={listening ? "Dinlənilir… stop üçün bas" : "Mikrofonla yaz"}>
                            <IconButton
                                onClick={startMic}
                                sx={{
                                    mt: 0.5,
                                    bgcolor: "rgba(255,255,255,.08)",
                                    border: "1px solid rgba(255,255,255,.12)",
                                    backdropFilter: "blur(10px)",
                                }}
                            >
                                {listening ? <StopIcon /> : <MicIcon />}
                            </IconButton>
                        </Tooltip>
                    </Box>
                </Box>
            </DialogContent>

            <DialogActions sx={{ p: 2 }}>
                <Button
                    onClick={() => {
                        if (recRef) {
                            try {
                                recRef.stop();
                            } catch { }
                        }
                        onClose();
                    }}
                >
                    Cancel
                </Button>

                <Button variant="contained" onClick={submit} sx={{ fontWeight: 900 }}>
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
}