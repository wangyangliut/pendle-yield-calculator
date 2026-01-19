import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-16 text-slate-900">
      <main className="flex w-full max-w-2xl flex-col gap-6 rounded-3xl border bg-white p-10 shadow-sm">
        <div>
          <h1 className="text-2xl font-semibold">汪洋Pendle 收益计算器</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            进入中文排版版页面，查看收益估算、PT 隐含年化与市场样例。
          </p>
        </div>
        <Link
          className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground"
          href="/pendle_yield_cn"
        >
          打开 pendle_yield_cn 页面
        </Link>
      </main>
    </div>
  );
}
