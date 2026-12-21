import OpenAI from 'openai';
import {NextResponse} from 'next/server';
export async function POST(req:Request){
 if(!process.env.OPENAI_API_KEY)return NextResponse.json({error:'服务端尚未配置 OPENAI_API_KEY'}, {status:503});
 const body=await req.json();
 const client=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
 const result=await client.chat.completions.create({model:'gpt-4o-mini',response_format:{type:'json_object'},messages:[
  {role:'system',content:'你是严谨的大学课程助教。只根据用户提供的参考答案和评分要点批改，不得编造资料来源。输出 JSON：score(0-100), verdict, missing_points(string[]), correction, source_coverage。资料未提供时明确写资料未覆盖。'},
  {role:'user',content:JSON.stringify(body)}
 ]});
 return NextResponse.json(JSON.parse(result.choices[0].message.content||'{}'));
}
