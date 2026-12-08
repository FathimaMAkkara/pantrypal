import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
export async function POST(request:NextRequest){
 try{
  const {items,preferences}=await request.json();
  if(!Array.isArray(items)||items.length===0)return NextResponse.json({error:"Add at least one pantry ingredient first."},{status:400});
  const groqKey=process.env.GROQ_API_KEY;
  const openaiKey=process.env.OPENAI_API_KEY;
  if(!groqKey&&!openaiKey)return NextResponse.json({error:"AI is not configured yet. Add GROQ_API_KEY or OPENAI_API_KEY to your environment to turn on personalized ideas.",fallback:true},{status:503});
  const useGroq=Boolean(groqKey);
  const client=new OpenAI({apiKey:groqKey||openaiKey,baseURL:useGroq?"https://api.groq.com/openai/v1":undefined});
  const model=useGroq?(process.env.GROQ_MODEL||"openai/gpt-oss-20b"):(process.env.OPENAI_MODEL||"gpt-4o-mini");
  const result=await client.chat.completions.create({model,temperature:0.7,messages:[
   {role:"system",content:"You are PantryPal's practical food-waste cooking assistant. Suggest one tasty, safe, low-waste recipe based on ingredients the user already owns. Return valid JSON only with keys title, intro, minutes (number), servings (number), ingredients (array of strings), steps (array of strings), wasteTip. Do not claim an ingredient is available unless listed; mark extras as optional pantry staples. Keep steps easy and concise."},
   {role:"user",content:`Pantry ingredients (prioritize those expiring soon): ${items.map((i:{name:string;quantity:number;unit:string;expires:string})=>`${i.name} (${i.quantity} ${i.unit}, best by ${i.expires})`).join(", ")}. Preferences: ${preferences||"No preferences"}. Make one feasible recipe.`}
  ]});
  const content=result.choices[0]?.message.content||"";const json=content.replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"");
  return NextResponse.json(JSON.parse(json));
 }catch(error){console.error("PantryPal AI error",error);const status=typeof error==="object"&&error!==null&&"status" in error?Number((error as {status?:unknown}).status):0;if(status===401)return NextResponse.json({error:"The AI provider rejected this API key. Check the key in your server environment."},{status:401});if(status===429)return NextResponse.json({error:"The AI provider has reached a usage or credit limit. Check its billing and rate limits."},{status:429});return NextResponse.json({error:"Could not create a recipe right now. Please try again."},{status:500})}
}
