import { useEffect, useRef, useState } from "react";
import { AiOutlineAudio, AiOutlineAudioMuted } from "react-icons/ai";
import "../../index.css"
import Logo from "../../assets/logo.png"
import AnimationSound from "../page/animation-sound";

const Input = () => {
    const [isRecording, setIsRecording] = useState(false);
    const [messages, setMessages] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Audio playback state
    const [audioURL, setAudioURL] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);

    // MediaRecorder refs
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);

    // 🎙 Start recording
    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const recorder = new MediaRecorder(stream);

            mediaRecorderRef.current = recorder;
            audioChunksRef.current = [];

            recorder.ondataavailable = (e) => {
                if (e.data.size > 0) audioChunksRef.current.push(e.data);
            };

            recorder.onstop = () => {
                const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
                const url = URL.createObjectURL(blob);

                setMessages((prev) => [...prev, url]);
                setAudioURL(url); // Play tugmasi uchun
                // setSeconds(0);
            };

            recorder.start();
            setIsRecording(true);
            // setIsPaused(false);
            setIsModalOpen(true); // Modal ochilsin yozish boshida
        } catch (err) {
            if (err.name === "NotAllowedError") alert("Mikrofonga ruxsat berilmadi");
            else if (err.name === "NotFoundError") alert("Mikrofon topilmadi");
            else console.error("Microphone error:", err);
        }
    };

    // ⏹ Stop recording
    const stopRecording = () => {
        if (!mediaRecorderRef.current) return;
        mediaRecorderRef.current.stop();
        mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
        setIsRecording(false);
        // setIsPaused(false);
        setIsModalOpen(false); // Modal yopilsin yozish tugagach
    };

    const closeModal = () => {
        if (isRecording) {
            stopRecording()
        }
        setIsModalOpen(false)
    }

    // Audio tugaganda state reset
    useEffect(() => {
        if (!audioRef.current) return;
        audioRef.current.onended = () => setIsPlaying(false);
    }, [audioURL]);

    return (
        <div >
            <div className="chat-container">
                <div id="messages" className="messages">
                    {messages.map((url, i) => (
                        <div key={i} className="audio-bubble">
                            <audio src={url} controls />
                        </div>
                    ))}
                </div>

                {/* Composer */}
                <div className="composer">
                    <input
                        id="message_input"
                        className="input"
                        type="text"
                        placeholder="Xabar yozing..."
                        autoComplete="off"
                    />

                    {/* Recording controls */}
                    {!isRecording ? (
                        <button className="send-btn" onClick={startRecording}>
                            <AiOutlineAudio style={{ color: "white" }} />
                        </button>
                    ) : (
                        <>
                            <button className="send-btn" onClick={startRecording}>
                                <AiOutlineAudioMuted style={{ color: "white" }} />
                            </button>
                        </>
                    )}

                    <button id="sendBtn" className="send-btn" aria-label="Yuborish" >
                        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                            <line x1="22" y1="2" x2="11" y2="13" />
                            <polygon points="22 2 15 22 11 13 2 9 22 2" />
                        </svg>
                    </button >
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="sound__modal">
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div class="logo__center">
                            <div className="logo__primary">
                                <img src={Logo} alt="DonoxonSI Logo" />
                                <span class="logo-text" style={{ display: "none" }}>D</span>
                            </div>

                            <AnimationSound />
                            <div>
                                <button onClick={closeModal} className="send-btn">X</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Input