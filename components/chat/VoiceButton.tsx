// "use client";

// import { memo, useEffect, useRef, useState } from "react";
// import { Mic, MicOff } from "lucide-react";
// import { motion } from "framer-motion";

// declare global {
//     interface Window {
//         webkitSpeechRecognition?: new () => SpeechRecognition;
//         SpeechRecognition?: new () => SpeechRecognition;
//     }

//     interface SpeechRecognition extends EventTarget {
//         continuous: boolean;
//         interimResults: boolean;
//         lang: string;

//         start(): void;
//         stop(): void;

//         onresult: ((event: SpeechRecognitionEvent) => void) | null;
//         onend: (() => void) | null;
//         onerror: (() => void) | null;
//     }

//     interface SpeechRecognitionEvent {
//         results: SpeechRecognitionResultList;
//     }

//     interface SpeechRecognitionResultList {
//         readonly length: number;
//         [index: number]: SpeechRecognitionResult;
//     }

//     interface SpeechRecognitionResult {
//         readonly length: number;
//         isFinal: boolean;
//         [index: number]: SpeechRecognitionAlternative;
//     }

//     interface SpeechRecognitionAlternative {
//         transcript: string;
//     }
// }

// interface VoiceButtonProps {
//     disabled?: boolean;
//     onTranscript: (text: string) => void;
// }

// function VoiceButton({
//     disabled = false,
//     onTranscript,
// }: VoiceButtonProps) {
//     const recognitionRef = useRef<SpeechRecognition | null>(null);

//     const [recording, setRecording] = useState(false);

//     useEffect(() => {
//         if (typeof window === "undefined") return;

//         const Recognition =
//             window.SpeechRecognition ||
//             window.webkitSpeechRecognition;

//         if (!Recognition) return;

//         const recognition = new Recognition();

//         recognition.continuous = false;
//         recognition.interimResults = true;
//         recognition.lang = "en-US";

//         recognition.onresult = (event) => {
//             let transcript = "";

//             for (let i = 0; i < event.results.length; i++) {
//                 transcript += event.results[i][0].transcript;
//             }

//             onTranscript(transcript);
//         };

//         recognition.onend = () => {
//             setRecording(false);
//         };

//         recognition.onerror = () => {
//             setRecording(false);
//         };

//         recognitionRef.current = recognition;
//     }, [onTranscript]);

//     const toggleRecording = () => {
//         if (!recognitionRef.current) return;

//         if (recording) {
//             recognitionRef.current.stop();
//         } else {
//             recognitionRef.current.start();
//         }

//         setRecording(!recording);
//     };

//     return (
//         <motion.button
//             whileHover={{
//                 scale: disabled ? 1 : 1.05,
//             }}
//             whileTap={{ scale: 0.94 }}
//             type="button"
//             disabled={disabled}
//             onClick={toggleRecording}
//             className={`
//                 flex
//                 h-11
//                 w-11
//                 shrink-0
//                 items-center
//                 justify-center
//                 rounded-2xl
//                 border
//                 backdrop-blur-xl
//                 transition-all
//                 duration-200
//                 ${recording
//                     ? "border-red-500/30 bg-red-500/15 text-red-300"
//                     : "border-white/10 bg-white/5 text-zinc-300 hover:border-cyan-400/30 hover:bg-white/10 hover:text-cyan-300"
//                 }
//             `}
//             aria-label="Voice input"
//         >
//             {recording ? (
//                 <MicOff size={18} />
//             ) : (
//                 <Mic size={18} />
//             )}
//         </motion.button>
//     );
// }

// export default memo(VoiceButton);