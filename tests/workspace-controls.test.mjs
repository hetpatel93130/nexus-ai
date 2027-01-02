import test from "node:test";
import assert from "node:assert/strict";
import { readPreferences, defaults } from "../hooks/useWorkspacePreferences.ts";
import { addAttachments } from "../components/chat/composer/attachments.ts";

test("workspace preferences keep valid switches and ignore malformed browser storage",()=>{
    assert.deepEqual(readPreferences(null),defaults);
    assert.deepEqual(readPreferences("not-json"),defaults);
    assert.deepEqual(readPreferences('{"nearby":"true","enterToSend":false,"motion":false,"unknown":true}'),
        {suggestions:true,motion:false,enterToSend:false,nearby:false});
    assert.equal(defaults.nearby,false);
});
test("file selection, paste and drop reject duplicates, empty and unsupported files",()=>{
    const file=new File(["notes"],"notes.txt",{type:"text/plain"});
    const invalid=new File(["bin"],"notes.bin",{type:"application/octet-stream"});
    const empty=new File([],"empty.pdf",{type:"application/pdf"});
    const original=[];
    const result=addAttachments(original,[file,file,invalid,empty]);
    assert.equal(original.length,0);
    assert.equal(result.next.length,1);
    assert.equal(result.next[0].file,file);
    assert.ok(result.notice);
    URL.revokeObjectURL(result.next[0].url);
});
test("attachments enforce cumulative size and count",()=>{
    const files=Array.from({length:9},(_,i)=>new File(["file"],i+".pdf",{type:"application/pdf"}));
    const result=addAttachments([],files);
    assert.equal(result.next.length,8);
    assert.ok(result.notice);
    result.next.forEach(item=>URL.revokeObjectURL(item.url));
    const full=[{size:20*1024*1024,name:"full.pdf"}];
    assert.equal(addAttachments(full,[files[0]]).next.length,1);
});
