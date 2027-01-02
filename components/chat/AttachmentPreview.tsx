"use client";

import { memo } from "react";
import {
    File,
    FileImage,
    FileSpreadsheet,
    FileText,
    X,
} from "lucide-react";
import type { ChatAttachment } from "@/types/chat";


interface AttachmentPreviewProps {
    files: ChatAttachment[];
    onRemove: (index: number) => void;
}

function getIcon(file: ChatAttachment) {

    if (file.type.startsWith("image/")) {
        return FileImage;
    }

    if (
        file.type.includes("sheet") ||
        file.name.endsWith(".csv") ||
        file.name.endsWith(".xls") ||
        file.name.endsWith(".xlsx")
    ) {
        return FileSpreadsheet;
    }

    if (
        file.type.includes("pdf") ||
        file.type.includes("text") ||
        file.name.endsWith(".doc") ||
        file.name.endsWith(".docx") ||
        file.name.endsWith(".md")
    ) {
        return FileText;
    }

    return File;
}

function formatSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024)
        return `${(bytes / 1024).toFixed(1)} KB`;

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function AttachmentPreview({
    files,
    onRemove,
}: AttachmentPreviewProps) {
    if (files.length === 0) return null;

    return <div className="nx-attachment-list">
        {files.map((file,index)=>{
            const Icon=getIcon(file);
            return <div key={file.id} role="listitem" className="nx-attachment">
                <span className="nx-attachment-icon">{file.type.startsWith("image/")&&file.url.startsWith("blob:")?<img src={file.url} alt="" draggable={false}/>:<Icon size={19} strokeWidth={1.7}/>}</span>
                <div><p title={file.name}>{file.name}</p><small>{formatSize(file.size)}</small></div>
                <button type="button" className="nx-icon-button" aria-label={`Remove ${file.name}`} onClick={()=>onRemove(index)}><X size={16}/></button>
            </div>;
        })}
    </div>;
}
export default memo(AttachmentPreview);
