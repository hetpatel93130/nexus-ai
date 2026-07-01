// "use client";

// import { useCallback, useRef, useState } from "react";
// import { motion } from "framer-motion";

// import AutoResizeTextarea from "./AutoResizeTextarea";
// import AttachmentButton from "./AttachmentButton";
// import AttachmentPreview from "./AttachmentPreview";
// import DragDropOverlay from "./DragDropOverlay";
// import SendButton from "./SendButton";

// interface ChatInputProps {
//     onSend: (message: string, files?: File[]) => void;
//     loading?: boolean;
//     streaming?: boolean;
//     onStop?: () => void;
// }

// export default function ChatInput({
//     onSend,
//     loading = false,
//     streaming = false,
//     onStop,
// }: ChatInputProps) {
//     const textareaRef =
//         useRef<HTMLTextAreaElement>(null);

//     const containerRef =
//         useRef<HTMLDivElement>(null);

//     const [message, setMessage] =
//         useState("");

//     const [files, setFiles] =
//         useState<File[]>([]);

//     const [dragging, setDragging] =
//         useState(false);

//     const clearComposer = useCallback(() => {
//         setMessage("");
//         setFiles([]);

//         textareaRef.current?.focus();
//     }, []);

//     const handleSend = useCallback(() => {
//         if (
//             !message.trim() &&
//             files.length === 0
//         )
//             return;

//         onSend(message.trim(), files);

//         clearComposer();
//     }, [
//         message,
//         files,
//         onSend,
//         clearComposer,
//     ]);

//     const handleFiles = useCallback(
//         (selected: File[]) => {
//             setFiles((prev) => [
//                 ...prev,
//                 ...selected,
//             ]);
//         },
//         []
//     );

//     const removeFile = useCallback(
//         (index: number) => {
//             setFiles((prev) =>
//                 prev.filter(
//                     (_, i) => i !== index
//                 )
//             );
//         },
//         []
//     );
//         const handleDragOver = useCallback(
//         (e: React.DragEvent<HTMLDivElement>) => {
//             e.preventDefault();
//             e.stopPropagation();

//             if (!dragging) {
//                 setDragging(true);
//             }
//         },
//         [dragging]
//     );

//     const handleDragLeave = useCallback(
//         (e: React.DragEvent<HTMLDivElement>) => {
//             e.preventDefault();
//             e.stopPropagation();

//             const related = e.relatedTarget as Node | null;

//             if (
//                 related &&
//                 containerRef.current?.contains(related)
//             ) {
//                 return;
//             }

//             setDragging(false);
//         },
//         []
//     );

//     const handleDrop = useCallback(
//         (e: React.DragEvent<HTMLDivElement>) => {
//             e.preventDefault();
//             e.stopPropagation();

//             setDragging(false);

//             const droppedFiles = Array.from(
//                 e.dataTransfer.files
//             );

//             if (droppedFiles.length) {
//                 handleFiles(droppedFiles);
//             }
//         },
//         [handleFiles]
//     );

//     const disabled =
//         loading || streaming;

//     const canSend =
//         message.trim().length > 0 ||
//         files.length > 0;