import './globals.css';
import type { Metadata } from 'next';
export const metadata:Metadata={title:'个人期末复习工作台',description:'课程、计划、资料、题库与复习进度'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-CN"><body>{children}</body></html>}
