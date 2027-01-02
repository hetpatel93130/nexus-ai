import test from "node:test";
import assert from "node:assert/strict";
import { groupHistory } from "../components/spectrum/historyGroups.ts";
import { imageActionState,imageDraft } from "../components/chat/composer/imageDraft.ts";

test("history groups use local calendar boundaries and preserve rows",()=>{
    const now=new Date(2027,0,2,0,5);
    const items=[
        {id:"a",createdAt:new Date(2027,0,2,0,1).getTime()},
        {id:"b",createdAt:new Date(2027,0,1,23,59).getTime()},
        {id:"c",createdAt:new Date(2026,11,28,12).getTime()},
        {id:"d",createdAt:new Date(2026,11,26,23,59).getTime()},
    ];
    assert.deepEqual(groupHistory(items,now).map(([label,rows])=>[label,rows.map(r=>r.id)]),[
        ["Today",["a"]],["Yesterday",["b"]],["Last 7 days",["c"]],["Earlier",["d"]]
    ]);
    assert.deepEqual(groupHistory([],now),[]);
});

test("image button only becomes available with server-confirmed image credits",()=>{
    assert.equal(imageActionState(null).enabled,false);
    assert.equal(imageActionState({imagesEnabled:false,imagesLeft:3}).enabled,false);
    assert.equal(imageActionState({imagesEnabled:true,imagesLeft:0}).enabled,false);
    assert.equal(imageActionState({imagesEnabled:true,imagesLeft:1}).enabled,true);
});
test("image creation prefills editable text; existing image prompts stay unchanged",()=>{
    assert.equal(imageDraft(""),"Create an image of ");
    assert.equal(imageDraft("a sunrise over the mountains"),"Create an image of a sunrise over the mountains");
    assert.equal(imageDraft("Create an image of a sunrise"),"Create an image of a sunrise");
    assert.equal(imageDraft("Photo of a sunrise"),"Photo of a sunrise");
});
