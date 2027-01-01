/** Conservative preflight for compressed Office files. Refuse unsupported ZIP variants
 * and oversized declared decompressed contents before passing bytes to a parser. */
export function validateArchive(bytes:Uint8Array):void {
    const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    if(bytes.length<22||view.getUint32(0,true)!==0x04034b50)throw new Error("Invalid Office archive.");
    let eocd=-1;
    for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--) {
        if(view.getUint32(i,true)===0x06054b50 && i+22+view.getUint16(i+20,true)===bytes.length){eocd=i;break;}
    }
    if(eocd<0)throw new Error("Invalid archive directory.");
    const disk=view.getUint16(eocd+4,true),centralDisk=view.getUint16(eocd+6,true),entries=view.getUint16(eocd+10,true);
    const directorySize=view.getUint32(eocd+12,true),start=view.getUint32(eocd+16,true);
    if(disk||centralDisk||entries>2000||start+directorySize!==eocd)throw new Error("Unsupported Office archive.");
    let position=start,total=0;
    for(let i=0;i<entries;i++) {
        if(position+46>eocd||view.getUint32(position,true)!==0x02014b50)throw new Error("Invalid archive entry.");
        const flags=view.getUint16(position+8,true);
        const compressed=view.getUint32(position+20,true),uncompressed=view.getUint32(position+24,true);
        const nameLength=view.getUint16(position+28,true),extraLength=view.getUint16(position+30,true),commentLength=view.getUint16(position+32,true);
        const localOffset=view.getUint32(position+42,true);
        if(flags&1||uncompressed===0xffffffff||compressed===0xffffffff||localOffset>=start||uncompressed>32*1024*1024)
            throw new Error("Encrypted or oversized archive entry.");
        total+=uncompressed;
        if(total>80*1024*1024)throw new Error("Office archive expands beyond the allowed size.");
        position+=46+nameLength+extraLength+commentLength;
    }
    if(position!==eocd)throw new Error("Invalid archive directory length.");
}
export function validateAttachmentBytes(file:{name:string;type:string},bytes:Uint8Array) {
    const name=file.name.toLowerCase();
    if(/\.(?:docx|xlsx)$/.test(name)||file.type.includes("openxmlformats"))validateArchive(bytes);
    if(file.type==="application/pdf"&&!new TextDecoder().decode(bytes.subarray(0,5)).startsWith("%PDF-"))
        throw new Error("Invalid PDF signature.");
    if(file.type==="image/png"&&!(bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71))throw new Error("Invalid PNG.");
    if(file.type==="image/jpeg"&&!(bytes[0]===255&&bytes[1]===216&&bytes[2]===255))throw new Error("Invalid JPEG.");
    if(file.type==="image/webp"&&!(new TextDecoder().decode(bytes.subarray(0,4))==="RIFF"&&new TextDecoder().decode(bytes.subarray(8,12))==="WEBP"))throw new Error("Invalid WebP.");
    if(file.type==="image/gif"&&!/^GIF8[79]a$/.test(new TextDecoder().decode(bytes.subarray(0,6))))throw new Error("Invalid GIF.");
}
