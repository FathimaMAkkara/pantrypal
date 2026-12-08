import { NextRequest,NextResponse } from "next/server";
export async function GET(request:NextRequest){
 const ingredient=request.nextUrl.searchParams.get("ingredient")?.trim();
 if(!ingredient)return NextResponse.json({error:"Provide an ingredient to search for."},{status:400});
 try{const response=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ingredient)}`,{next:{revalidate:3600}});if(!response.ok)throw new Error("Recipe service unavailable");const data=await response.json();return NextResponse.json({meals:data.meals||[]})}
 catch{return NextResponse.json({error:"Recipe search is temporarily unavailable."},{status:502})}
}
