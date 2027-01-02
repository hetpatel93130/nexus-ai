// A small allowlist of local example prompts. Selecting one never invokes a provider.
export const examples = [
    {id:"research",label:"Research",color:"ocean",title:"Explore a question",description:"Compare ideas and make sense of information.",prompt:"Compare solar and wind energy for a small Indian town. Explain the trade-offs."},
    {id:"learn",label:"Learn",color:"mint",title:"Understand something",description:"Break down a difficult concept into clear steps.",prompt:"Explain how a neural network learns, using a simple real-world example."},
    {id:"build",label:"Build",color:"lilac",title:"Build something",description:"Turn an idea into code, a plan or a prototype.",prompt:"Help me build a small web app that organizes my notes into a study plan."},
    {id:"create",label:"Create",color:"peach",title:"Find your next idea",description:"Develop a fresh idea, story or visual concept.",prompt:"Brainstorm three original visual concepts for a futuristic city made of gardens."},
] as const;
