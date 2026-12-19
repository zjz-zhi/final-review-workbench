import { BookOpen, CalendarDays, ChevronRight, CircleCheck, Plus, Target } from "lucide-react";
import { Shell } from './components/nav';

const cards = [
  { icon: CalendarDays, label: "距离最近考试", value: "尚未设置", hint: "添加课程和考试日期后显示倒计时", color: "bg-indigo-50 text-indigo-600" },
  { icon: Target, label: "今日任务", value: "0 / 0", hint: "完成课程设置后生成今日任务", color: "bg-emerald-50 text-emerald-600" },
  { icon: CircleCheck, label: "待回炉错题", value: "0 道", hint: "刷题后自动收集错题", color: "bg-amber-50 text-amber-600" },
];

export default function HomePage() {
  return <Shell><section className="min-w-0"><header className="mb-7 flex items-center justify-between"><div><p className="mb-1 text-sm text-slate-500">个人学习空间</p><h1 className="text-2xl font-bold tracking-tight">今天，开始掌握最重要的内容</h1></div><a href="/courses" className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm"><Plus size={17}/>添加课程</a></header>
      <div className="grid gap-4 sm:grid-cols-3">{cards.map(({icon: Icon, ...card}) => <div key={card.label} className="rounded-2xl bg-white p-5 shadow-sm"><div className="mb-5 flex items-center justify-between"><span className={`rounded-xl p-2.5 ${card.color}`}><Icon size={19}/></span><ChevronRight size={17} className="text-slate-300"/></div><p className="text-sm text-slate-500">{card.label}</p><p className="mt-1 text-2xl font-bold">{card.value}</p><p className="mt-2 text-xs text-slate-400">{card.hint}</p></div>)}</div>
      <div className="mt-6 rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/50 px-6 py-12 text-center"><div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm"><BookOpen size={26}/></div><h2 className="text-lg font-semibold">先添加你的第一门课程</h2><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">设置课程、考试日期和章节后，工作台会根据考试进度、掌握度和错题自动安排今天的复习任务。</p><button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"><Plus size={17}/>添加课程</button></div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2"><EmptyPanel title="今日任务" text="完成课程设置后，这里会显示 3-5 个最值得今天完成的任务。"/><EmptyPanel title="待回炉错题" text="答错的题目会自动进入这里，帮助你集中解决薄弱点。"/></div>
    </section></Shell>;
}
function EmptyPanel({ title, text }: { title: string; text: string }) { return <div className="rounded-2xl bg-white p-5 shadow-sm"><h2 className="font-semibold">{title}</h2><div className="mt-8 rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-400">{text}</div></div>; }
