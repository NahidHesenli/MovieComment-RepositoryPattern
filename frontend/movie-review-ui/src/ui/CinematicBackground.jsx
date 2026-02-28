import React, { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { Box, IconButton, Tooltip } from "@mui/material";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import { Howl } from "howler";

export default function CinematicBackground() {
    const [ready, setReady] = useState(false);
    const [soundOn, setSoundOn] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => setReady(true));
    }, []);

    const ambient = useMemo(() => {
        return new Howl({
            src: ["/media/ambient.mp3"],
            loop: true,
            volume: 0.25,
            html5: true,
        });
    }, []);

    useEffect(() => {
        if (soundOn) ambient.play();
        else ambient.stop();
        return () => ambient.stop();
    }, [soundOn, ambient]);

    const options = useMemo(
        () => ({
            background: { color: { value: "transparent" } },
            fpsLimit: 60,
            particles: {
                number: { value: 70, density: { enable: true, area: 800 } },
                color: { value: ["#7c3aed", "#22c55e", "#06b6d4", "#f97316", "#e11d48"] },
                links: { enable: true, distance: 130, opacity: 0.12 },
                move: { enable: true, speed: 1.2 },
                opacity: { value: 0.35 },
                size: { value: { min: 1, max: 4 } },
            },
            detectRetina: true,
        }),
        []
    );

    return (
        <Box
            sx={{
                position: "fixed",
                inset: 0,
                zIndex: -1,
                overflow: "hidden",
            }}
        >
            {/* Background Video */}
            <video
                autoPlay
                muted
                loop
                playsInline
                onError={() => { }}
                style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: "saturate(1.2) contrast(1.05) brightness(0.55)",
                    transform: "scale(1.03)",
                }}
            >
                <source src="/media/bg.mp4" type="video/mp4" />
            </video>

            {/* Neon Gradients Overlay */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background:
                        "radial-gradient(circle at 20% 10%, rgba(124,58,237,.35), transparent 45%)," +
                        "radial-gradient(circle at 80% 25%, rgba(34,197,94,.25), transparent 50%)," +
                        "radial-gradient(circle at 60% 90%, rgba(6,182,212,.22), transparent 55%)," +
                        "linear-gradient(180deg, rgba(0,0,0,.55), rgba(0,0,0,.78))",
                    backdropFilter: "blur(2px)",
                }}
            />

            {/* Particles */}
            {ready && (
                <Particles
                    id="tsparticles"
                    options={options}
                    style={{ position: "absolute", inset: 0 }}
                />
            )}

            {/* Sound Toggle */}
            <Box sx={{ position: "absolute", top: 14, right: 14 }}>
                <Tooltip title={soundOn ? "Səsi söndür" : "Səsi aç"}>
                    <IconButton
                        onClick={() => setSoundOn((s) => !s)}
                        sx={{
                            bgcolor: "rgba(255,255,255,.08)",
                            backdropFilter: "blur(10px)",
                            border: "1px solid rgba(255,255,255,.12)",
                        }}
                    >
                        {soundOn ? <VolumeUpIcon /> : <VolumeOffIcon />}
                    </IconButton>
                </Tooltip>
            </Box>
        </Box>
    );
}