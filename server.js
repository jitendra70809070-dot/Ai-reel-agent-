import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
dotenv.config();
const app=express();
const __dirname=path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({limit:"1mb"}));
app.use(express.static(path.join(__dirname,"public")));
app.get("/api/health",(_req,res)=>res.json({ok:true,keyConfigured:Boolean(process.env.GEMINI_API_KEY)}));
app.post("/api/script",async(req,res)=>{
  try{
    const {topic,style="Motivational",seconds=45}=req.body||{};
    if(!process.env.GEMINI_API_KEY) return res.status(503).json({error:"Server par Gemini API key set nahi hai. .env file mein key add karein."});
    if(!topic||!String(topic).trim()) return res.status(400).json({error:"Topic likhein."});
    const prompt=`तुम एक अनुभवी Hindi YouTube Shorts लेखक और वीडियो निर्देशक हो।
विषय: ${String(topic).slice(0,500)}
शैली: ${style}
लंबाई: ${Math.min(90,Math.max(15,Number(seconds)||45))} सेकंड।
हिंदी में मौलिक, रोचक और बोलने योग्य स्क्रिप्ट बनाओ। शुरुआत में मजबूत hook हो, फिर कहानी/जानकारी, अंत में यादगार निष्कर्ष और छोटा CTA।
JSON के रूप में जवाब दो, कोई markdown fence नहीं:
{"title":"...","voiceover":"पूरा हिंदी narration","scenes":[{"time":"0-5s","visual":"दृश्य का विस्तृत वर्णन","caption":"स्क्रीन पर छोटा टेक्स्ट"}],"youtube_description":"...","hashtags":["#..."]}`;
    const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(process.env.GEMINI_MODEL||"gemini-2.5-flash")}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`,{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseMimeType:"application/json",temperature:0.8}})
    });
    const data=await r.json();
    if(!r.ok) return res.status(r.status).json({error:data?.error?.message||"Gemini API request failed."});
    const raw=data?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||"";
    let result;try{result=JSON.parse(raw)}catch{result={voiceover:raw,title:"आपकी Reel",scenes:[],youtube_description:"",hashtags:[]}}
    res.json({ok:true,result});
  }catch(e){res.status(500).json({error:e.message||"Server error"});}
});
const port=process.env.PORT||3000;
app.listen(port,()=>console.log(`AI Reels Agent running on http://localhost:${port}`));
