# 个人期末复习工作台

## 本地运行

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Supabase

在 Supabase SQL Editor 执行 `supabase/migrations/0001_initial_schema.sql`，然后将项目 URL 和 anon key 写入 `.env.local`。OpenAI Key 只放在 `OPENAI_API_KEY`，不要以 `NEXT_PUBLIC_` 开头。

## 已实现页面

- `/` 今日工作台空状态
- `/courses` 课程添加
- `/resources` 资料选择与题库预览
- `/practice` 单题刷题、查看答案、跳过、忽略
- `/recitation` 背诵提示和检测结果
- `/topics` 掌握度、错题数和复习时间

## Vercel 部署

导入 Git 仓库后，在 Vercel Project Settings → Environment Variables 配置：

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
OPENAI_API_KEY
```

部署前执行 `npm run build`。OpenAI 请求只能放在 `app/api/**/route.ts` 或 Server Action 中。
