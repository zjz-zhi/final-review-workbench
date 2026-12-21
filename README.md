# 个人期末复习工作台（部署起始版）

## 重要说明
这是可部署的 Next.js + Supabase 项目骨架，包含课程/今日任务工作台、数据库迁移和服务端 AI 批改 API。它不是此前声称的“已全部完成”的系统；资料批量解析、PPTX/DOCX/PDF 页码抽取、频次归并、完整刷题/背诵 UI、独立公开只读路由仍需后续开发与验收。

## 本地运行
1. 安装 Node.js 20+
2. `npm install`
3. 复制 `.env.example` 为 `.env.local` 并填写 Supabase 公共 URL/anon key；OpenAI key 仅放服务端变量。
4. `npm run dev`

## Supabase
在 Supabase SQL Editor 执行 `supabase/migrations/001_initial_schema.sql`。
创建 Storage bucket `study-resources`。部署前应进一步收紧 RLS：当前 MVP SQL 的公开读取策略适合公开课程内容，不适合放私人笔记或个人答题记录。

## Vercel
导入 GitHub 仓库，Framework 选择 Next.js。配置：
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `OPENAI_API_KEY`（服务端）
不要把 `.env.local` 或 service-role key 上传到 GitHub。

## GitHub 上传
将 ZIP 解压后，把里面的项目内容上传到仓库根目录（不要把 ZIP 本身当成网站代码）。推荐 GitHub Desktop；网页端也可逐个上传文件，但目录需先在本地保留结构。

## 公开/私人分离
不要直接公开含个人进度的管理界面。后续应增加 `/share/[shareId]` 只读路由、单独的分享数据视图和严格 RLS。公开页面不得返回 attempts/recitations 或个人任务。
