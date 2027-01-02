import test from "node:test";
import assert from "node:assert/strict";
import { chartRows, resultText, webUrl, suggestion } from "../components/chat/messages/reply.ts";
import { generateConversationTitle } from "../lib/chat/ConversationTitle.ts";

test("calculator and conversion results are available to speech, history and copy", () => {
  const routing = { calculator: { expression: "2+2", result: "4", category: "math" } };
  assert.equal(resultText({ routing, message: "" }), "2+2 = 4");
  assert.equal(resultText({ routing, message: "Stopped", stopped: true }), "Stopped");
  assert.match(suggestion({ routing, message: "", status: "complete" }), /2\+2/);
  assert.equal(
    resultText({
      routing: { calculator: { unitConversion: { value: 1, from: "km", to: "m" }, result: "1000" } },
    }),
    "1 km = 1000 m",
  );
});
test("titles keep equations and multilingual prompts", () => {
  for (const message of ["2+2", "3×7", "नमस्ते"])
    assert.equal(generateConversationTitle([{ sender: "user", message }]), message);
});
test("charts require comparable numeric columns", () => {
  assert.equal(
    chartRows([
      ["A", "1 kg"],
      ["B", "4 kg"],
    ])[0].width,
    25,
  );
  for (const rows of [
    [
      ["A", "2 kg"],
      ["B", "3 km"],
    ],
    [
      ["A", "2"],
      ["B", "no"],
    ],
    [
      ["A", "0"],
      ["B", "0"],
    ],
  ])
    assert.equal(chartRows(rows), undefined);
});
test("citations only resolve web links", () => {
  assert.equal(webUrl("https://example.org/docs"), "https://example.org/docs");
  for (const url of ["#bad", "file:///tmp", "data:text/plain,test"]) assert.equal(webUrl(url), undefined);
});

import { restoreTitle, nextTitle } from "../lib/chat/ConversationTitle.ts";
test("repair exact old titles and respect custom titles",()=>{
 const messages = [{sender:"user",message:"2+2"}];
 assert.equal(restoreTitle("22",messages),"2+2");
 assert.equal(restoreTitle("Lesson 22",messages),"Lesson 22");
 assert.equal(restoreTitle("22",[{...messages[0],titlePinned:true}]),"22");
 assert.equal(restoreTitle("22",[{sender:"user",message:"22"}]),"22");
 assert.equal(restoreTitle("37",[{sender:"user",message:"3×7"}]),"3×7");
});
test("titles move past greetings and retain case and punctuation",()=>{
 const start=[{sender:"user",message:"hii"}];
 const all=[...start,{sender:"user",message:"Learn C++ with NASA data"}];
 assert.equal(nextTitle("New Chat",[],start),"hii");
 assert.equal(nextTitle("hii",start,all),"Learn C++ with NASA data");
 assert.equal(restoreTitle("Hii",all),"Learn C++ with NASA data");
 assert.equal(restoreTitle("New Chat",all),"Learn C++ with NASA data");
});
