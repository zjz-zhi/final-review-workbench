'use client';
import {useEffect,useState} from 'react';
import {supabase} from '@/lib/supabase';
type Course={id:string;name:string;exam_date:string|null;credits:number|null};
type Task={id:string;title:string;task_date:string;estimated_minutes:number;priority:string;status:string;course_id:string|null};
const fallbackCourses:Course[]=[
{id:'c1',name:'线性代数',exam_date:null,credits:0},
{id:'c2',name:'数据结构与算法',exam_date:null,credits:0},
{id:'c3',name:'数据库',exam_date:null,credits:0},
{id:'c4',name:'软件工程二（笔试）',exam_date:null,credits:0},
{id:'c5',name:'计算机组成原理',exam_date:null,credits:0}
];
export default function Home(){
 const [courses,setCourses]=useState<Course[]>(fallbackCourses),[tasks,setTasks]=useState<Task[]>([]),[title,setTitle]=useState(''),[course,setCourse]=useState(''),[notice,setNotice]=useState('正在连接云端数据…');
 const today=new Date().toISOString().slice(0,10);
 async function load(){
  if(!supabase){setNotice('尚未配置 Supabase：当前为预览模式。部署前请填写环境变量并执行数据库 SQL。');return}
  const [c,t]=await Promise.all([supabase.from('courses').select('*').order('name'),supabase.from('tasks').select('*').eq('task_date',today).order('created_at')]);
  if(c.data?.length)setCourses(c.data as Course[]);
  if(t.data)setTasks(t.data as Task[]);
  setNotice(c.error||t.error?'云端连接失败，请检查 Supabase 配置和 SQL。':'云端已连接，今日任务会自动保存。');
 }
 useEffect(()=>{load()},[]);
 async function addTask(){
  if(!title.trim())return;
  if(!supabase){setNotice('请先配置 Supabase，才能持久化任务。');return}
  const row={title:title.trim(),task_date:today,estimated_minutes:30,priority:'中',status:'待完成',course_id:course||null};
  const {data,error}=await supabase.from('tasks').insert(row).select().single();
  if(error){setNotice(error.message);return}
  setTasks(v=>[...v,data as Task]);setTitle('');
 }
 async function updateTask(id:string,patch:Partial<Task>){
  if(!supabase)return;
  const {error}=await supabase.from('tasks').update(patch).eq('id',id);
  if(error){setNotice(error.message);return}
  setTasks(v=>v.map(x=>x.id===id?{...x,...patch}:x));
 }
 return <main className="max-w-6xl mx-auto p-5 md:p-9">
  <header className="flex flex-wrap items-center justify-between gap-4 mb-8"><div><p className="text-sm text-slate-500">PERSONAL STUDY SPACE</p><h1 className="text-3xl font-bold mt-1">期末复习工作台</h1><p className="text-slate-500 mt-2">今天学什么、哪里薄弱、还剩多少。</p></div><span className="text-xs rounded-full bg-blue-50 text-blue-800 px-3 py-2">个人版 · 云端数据</span></header>
  <div className="panel mb-6"><div className="font-semibold">系统状态</div><p className="text-sm text-slate-600 mt-2">{notice}</p></div>
  <section className="grid md:grid-cols-3 gap-4 mb-6">
   <div className="panel"><p className="text-slate-500 text-sm">课程数量</p><p className="text-3xl font-bold mt-2">{courses.length}</p></div>
   <div className="panel"><p className="text-slate-500 text-sm">今日任务</p><p className="text-3xl font-bold mt-2">{tasks.length}</p></div>
   <div className="panel"><p className="text-slate-500 text-sm">待完成</p><p className="text-3xl font-bold mt-2">{tasks.filter(t=>t.status!=='已完成').length}</p></div>
  </section>
  <section className="grid lg:grid-cols-[1.2fr_.8fr] gap-6">
   <div className="panel"><div className="flex justify-between items-center"><h2 className="text-xl font-bold">今日任务</h2><span className="text-sm text-slate-500">{today}</span></div>
    <div className="mt-4 space-y-3">{tasks.length===0?<p className="text-slate-500 py-8 text-center">还没有今日任务，添加第一项吧。</p>:tasks.map(t=><div key={t.id} className="border rounded-xl p-3 flex items-center gap-3"><input type="checkbox" checked={t.status==='已完成'} onChange={e=>updateTask(t.id,{status:e.target.checked?'已完成':'待完成'})}/><div className="flex-1"><div className={t.status==='已完成'?'line-through text-slate-400':'font-medium'}>{t.title}</div><div className="text-xs text-slate-500 mt-1">{t.estimated_minutes} 分钟 · {t.priority}优先级</div></div><button className="btn2 text-sm" onClick={()=>updateTask(t.id,{task_date:new Date(Date.now()+86400000).toISOString().slice(0,10)})}>挪到明天</button></div>)}</div>
    <div className="mt-5 flex flex-col sm:flex-row gap-2"><input className="border rounded-lg px-3 py-2 flex-1" placeholder="添加今日任务…" value={title} onChange={e=>setTitle(e.target.value)}/><select className="border rounded-lg px-3 py-2" value={course} onChange={e=>setCourse(e.target.value)}><option value="">选择课程</option>{courses.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select><button className="btn" onClick={addTask}>添加任务</button></div>
   </div>
   <div className="panel"><h2 className="text-xl font-bold">课程</h2><div className="mt-4 space-y-3">{courses.map(c=><div key={c.id} className="border-b pb-3"><div className="font-semibold">{c.name}</div><div className="text-xs text-slate-500 mt-1">{c.exam_date?'考试日期：'+c.exam_date:'尚未设置考试日期'}</div></div>)}</div><p className="text-xs text-slate-500 mt-4">课程可在 Supabase courses 表中维护；公开只读页面可单独部署。</p></div>
  </section>
  <footer className="text-xs text-slate-400 mt-8">提示：OpenAI 与 Supabase 密钥只配置在部署平台的服务端环境变量中，不要写入前端代码或提交到 GitHub。</footer>
 </main>
}
