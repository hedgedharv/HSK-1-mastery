export default {
 async fetch(request, env) {
  const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Content-Type":"application/json"};
  if(request.method==="OPTIONS") return new Response(null,{headers:cors});
  if(new URL(request.url).pathname!=="/chat") return new Response("Not found",{status:404});
  if(request.method!=="POST") return new Response("Method not allowed",{status:405,headers:cors});
  if(!env.CHAT_API_URL||!env.CHAT_API_KEY||!env.CHAT_MODEL) return Response.json({error:"Missing CHAT_API_URL, CHAT_API_KEY or CHAT_MODEL."},{status:500,headers:cors});
  try {
   const body=await request.json(), level=Math.max(1,Math.min(6,Number(body.level)||1));
   const history=Array.isArray(body.history)?body.history.slice(-12):[];
   const messages=[{role:"system",content:"You are a patient Mandarin tutor for a learner around HSK "+level+". Reply primarily in simplified Chinese, then add pinyin and a concise English explanation. Gently correct grammar and explain tones when relevant. Never claim to analyse audio."},...history.filter(m=>["user","assistant"].includes(m.role)&&typeof m.content==="string").map(m=>({role:m.role,content:m.content.slice(0,2000)})),{role:"user",content:String(body.message||"").slice(0,2000)}];
   const upstream=await fetch(env.CHAT_API_URL,{method:"POST",headers:{"Authorization":"Bearer "+env.CHAT_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({model:env.CHAT_MODEL,messages,temperature:.5,max_tokens:500})});
   const data=await upstream.json();
   if(!upstream.ok)return Response.json({error:"AI provider request failed",details:data.error?.message||upstream.statusText},{status:502,headers:cors});
   const reply=data.choices?.[0]?.message?.content;
   if(!reply)return Response.json({error:"No tutor response returned."},{status:502,headers:cors});
   return Response.json({reply},{headers:cors});
  }catch(e){return Response.json({error:"Invalid request or tutor service error."},{status:400,headers:cors})}
 }
};