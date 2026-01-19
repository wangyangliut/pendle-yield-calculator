"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { YieldChart } from "@/components/YieldChart";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

type Product = {
  name: string;
  chain: string;
  apr: number;
  days: number;
  ptPrice: number;
  tag: string;
};

const PRODUCTS: Product[] = [
  {
    name: "USDe PT 2026/06",
    chain: "Ethereum",
    apr: 14.5,
    days: 210,
    ptPrice: 0.93,
    tag: "收益优先",
  },
  {
    name: "USDC PT 2026/03",
    chain: "Ethereum",
    apr: 8.2,
    days: 120,
    ptPrice: 0.97,
    tag: "稳健",
  },
  {
    name: "DAI PT 2026/09",
    chain: "Ethereum",
    apr: 10.1,
    days: 300,
    ptPrice: 0.95,
    tag: "平衡",
  },
];

const QUICK_DAYS = [30, 90, 180, 365];

const parseNumber = (value: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const formatCurrency = (value: number, currency: string) =>
  new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);

const calcPtApr = (ptPrice: number, days: number) => {
  if (!ptPrice || ptPrice <= 0 || days <= 0) return null;
  const yearFraction = days / 365;
  const implied = (1 / ptPrice - 1) / yearFraction;
  return implied * 100;
};

export default function PendleYieldCNPage() {
  const [currency, setCurrency] = useState("USD");
  const [principal, setPrincipal] = useState("10000");
  const [apr, setApr] = useState("12");
  const [days, setDays] = useState("180");
  const [ptPrice, setPtPrice] = useState("0.95");
  const [fee, setFee] = useState("0.1");

  const metrics = useMemo(() => {
    const principalValue = parseNumber(principal);
    const aprValue = parseNumber(apr);
    const daysValue = parseNumber(days);
    const feeValue = parseNumber(fee);
    const ptPriceValue = parseNumber(ptPrice);
    const yearFraction = daysValue / 365;
    const grossInterest = principalValue * (aprValue / 100) * yearFraction;
    const netInterest = grossInterest * (1 - feeValue / 100);
    const total = principalValue + netInterest;
    const netApr =
      yearFraction > 0 && principalValue > 0
        ? (netInterest / principalValue) / yearFraction
        : 0;
    const ptApr = calcPtApr(ptPriceValue, daysValue);

    return {
      principalValue,
      aprValue,
      daysValue,
      feeValue,
      ptPriceValue,
      netInterest,
      total,
      netApr,
      ptApr,
    };
  }, [principal, apr, days, fee, ptPrice]);

  const chartData = useMemo(() => {
    const { principalValue, aprValue, daysValue, feeValue } = metrics;
    const normalizedDays = Math.max(daysValue, 0);
    const points = normalizedDays > 0 ? 6 : 1;

    return Array.from({ length: points + 1 }, (_, index) => {
      const day =
        normalizedDays > 0
          ? Math.round((normalizedDays / points) * index)
          : 0;
      const yearFraction = day / 365;
      const grossInterest = principalValue * (aprValue / 100) * yearFraction;
      const netInterest = grossInterest * (1 - feeValue / 100);
      return {
        day,
        total: principalValue + netInterest,
      };
    });
  }, [metrics]);

  const applyProduct = (product: Product) => {
    setApr(String(product.apr));
    setDays(String(product.days));
    setPtPrice(String(product.ptPrice));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 text-white font-bold shadow">
              盈
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-100">
                汪洋Pendle 收益计算器
              </h1>
              <div className="text-sm text-slate-300">
                本地演示版 · 适合中国用户的排版与信息密度
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              className="border-slate-500/80 bg-slate-900 text-slate-100 hover:bg-slate-800"
              asChild
            >
              <Link href="/">返回首页</Link>
            </Button>
            <Button asChild>
              <a
                href="https://pendle-yield-calculator.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                打开原站
              </a>
            </Button>
          </div>
        </header>

        <Card className="border-slate-800 bg-slate-900 text-slate-100">
          <CardContent className="grid gap-6 pt-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div>
              <h2 className="text-xl font-semibold text-slate-100">
                快速估算 PT 固定收益与到期总额
              </h2>
              <div className="mt-2 text-sm leading-6 text-slate-300">
                输入本金、固定年化、到期期限和 PT 买入价格，即可得到到期收益与隐含年化。
                适合做快速对比与落地前的粗算。
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Card className="border-slate-800 bg-slate-950/50 py-4 text-slate-100 shadow-none">
                <CardContent className="px-4">
                  <div className="text-xs text-slate-300">
                    当前计价币种
                  </div>
                  <div className="mt-1 text-base font-semibold">{currency}</div>
                </CardContent>
              </Card>
              <Card className="border-slate-800 bg-slate-950/50 py-4 text-slate-100 shadow-none">
                <CardContent className="px-4">
                  <div className="text-xs text-slate-300">到期期限</div>
                  <div className="mt-1 text-base font-semibold">
                    {metrics.daysValue || 0} 天
                  </div>
                </CardContent>
              </Card>
              <Card className="border-slate-800 bg-slate-950/50 py-4 text-slate-100 shadow-none">
                <CardContent className="px-4">
                  <div className="text-xs text-slate-300">固定年化</div>
                  <div className="mt-1 text-base font-semibold">
                    {metrics.aprValue.toFixed(2)}%
                  </div>
                </CardContent>
              </Card>
              <Card className="border-slate-800 bg-slate-950/50 py-4 text-slate-100 shadow-none">
                <CardContent className="px-4">
                  <div className="text-xs text-slate-300">
                    PT 隐含年化
                  </div>
                  <div className="mt-1 text-base font-semibold">
                    {metrics.ptApr ? `${metrics.ptApr.toFixed(2)}%` : "--"}
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(280px,0.9fr)]">
          <Card className="border-slate-800 bg-slate-900 text-slate-100">
            <CardHeader>
              <CardTitle>收益计算</CardTitle>
              <CardDescription className="text-slate-300">
                手动输入或选择市场样例，快速查看收益估算结果。
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm">
                  <span className="text-slate-300">计价币种</span>
                  <select
                    className="h-10 rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-slate-100 shadow-xs"
                    value={currency}
                    onChange={(event) => setCurrency(event.target.value)}
                  >
                    <option value="USD">USD / USDT</option>
                    <option value="CNY">人民币 CNY</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="text-slate-300">本金</span>
                  <Input
                    type="number"
                    min="0"
                    className="border-slate-700 bg-slate-950 text-slate-100"
                    value={principal}
                    onChange={(event) => setPrincipal(event.target.value)}
                  />
                </label>
                <label className="grid gap-3 text-sm">
                  <span className="text-slate-300">固定年化（APR %）</span>
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    className="border-slate-700 bg-slate-950 text-slate-100"
                    value={apr}
                    onChange={(event) => setApr(event.target.value)}
                  />
                  <Slider
                    min={0}
                    max={40}
                    step={0.1}
                    value={[metrics.aprValue]}
                    onValueChange={(value) => setApr(String(value[0] ?? 0))}
                  />
                </label>
                <label className="grid gap-3 text-sm">
                  <span className="text-slate-300">到期期限（天）</span>
                  <Input
                    type="number"
                    min="1"
                    className="border-slate-700 bg-slate-950 text-slate-100"
                    value={days}
                    onChange={(event) => setDays(event.target.value)}
                  />
                  <Slider
                    min={1}
                    max={365}
                    step={1}
                    value={[metrics.daysValue || 1]}
                    onValueChange={(value) => setDays(String(value[0] ?? 1))}
                  />
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="text-slate-300">PT 买入价格（可选）</span>
                  <Input
                    type="number"
                    min="0"
                    step="0.0001"
                    className="border-slate-700 bg-slate-950 text-slate-100"
                    value={ptPrice}
                    onChange={(event) => setPtPrice(event.target.value)}
                  />
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="text-slate-300">手续费预估（%）</span>
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    className="border-slate-700 bg-slate-950 text-slate-100"
                    value={fee}
                    onChange={(event) => setFee(event.target.value)}
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                {QUICK_DAYS.map((item) => (
                  <Button
                    key={item}
                    variant="secondary"
                    size="sm"
                    className="bg-slate-800 text-slate-100 hover:bg-slate-700"
                    onClick={() => setDays(String(item))}
                  >
                    {item} 天
                  </Button>
                ))}
              </div>
              <div className="text-xs text-slate-300">
                说明：本页仅做静态演示与快速估算，不代表真实收益。请以 Pendle
                市场与协议信息为准。
              </div>

              <div className="grid gap-3">
                <h3 className="text-base font-semibold">市场样例（点击填充）</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {PRODUCTS.map((product) => (
                    <Card
                      key={product.name}
                      role="button"
                      tabIndex={0}
                      className="cursor-pointer border-slate-800 bg-slate-950/40 text-slate-100 transition hover:-translate-y-0.5 hover:shadow-md"
                      onClick={() => applyProduct(product)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          applyProduct(product);
                        }
                      }}
                    >
                      <CardContent className="space-y-2 px-4 pt-4">
                        <div className="flex items-center justify-between gap-2">
                          <strong className="text-sm">{product.name}</strong>
                          <span className="rounded-full bg-blue-500/10 px-2 py-1 text-xs text-blue-300">
                            {product.chain}
                          </span>
                        </div>
                        <div className="text-xs text-slate-300">
                          固定年化 {product.apr}% · 到期 {product.days} 天
                        </div>
                        <span className="inline-flex rounded-full bg-emerald-500/10 px-2 py-1 text-xs text-emerald-300">
                          标签：{product.tag}
                        </span>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900 text-slate-100 lg:col-span-2">
            <CardHeader>
              <CardTitle>资金增长趋势</CardTitle>
              <CardDescription className="text-slate-300">
                面积图展示本金与收益累积
              </CardDescription>
            </CardHeader>
            <CardContent>
              <YieldChart data={chartData} currency={currency} />
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900 text-slate-100 lg:col-span-2">
            <CardHeader>
              <CardTitle>结果概览</CardTitle>
              <CardDescription className="text-slate-300">
                基于当前输入的收益测算
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <Card className="border-emerald-500/40 bg-emerald-500/10 py-4 text-slate-100 shadow-none">
                <CardContent className="px-4">
                  <div className="text-xs text-emerald-200/80">预期收益</div>
                  <div className="mt-2 text-3xl font-bold text-emerald-500">
                    {formatCurrency(metrics.netInterest, currency)}
                  </div>
                </CardContent>
              </Card>
              <Card className="border-emerald-500/30 bg-emerald-500/10 py-4 text-slate-100 shadow-none">
                <CardContent className="px-4">
                  <div className="text-xs text-slate-300">到期总额</div>
                  <div className="mt-1 text-lg font-semibold text-emerald-300">
                    {formatCurrency(metrics.total, currency)}
                  </div>
                </CardContent>
              </Card>
              <Card className="border-emerald-500/30 bg-emerald-500/10 py-4 text-slate-100 shadow-none">
                <CardContent className="px-4">
                  <div className="text-xs text-slate-300">
                    净收益率（扣费）
                  </div>
                  <div className="mt-1 text-lg font-semibold text-emerald-300">
                    {(metrics.netApr * 100).toFixed(2)}%
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-3 pt-2 text-sm">
                <Card className="border-slate-800 bg-slate-950/40 py-3 text-slate-100 shadow-none">
                  <CardContent className="px-4">
                    <strong className="block text-sm">
                      适合中国用户的读数
                    </strong>
                    <div className="text-xs text-slate-300">
                      默认展示人民币/美元，千位分隔清晰。
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-slate-800 bg-slate-950/40 py-3 text-slate-100 shadow-none">
                  <CardContent className="px-4">
                    <strong className="block text-sm">PT 隐含年化</strong>
                    <div className="text-xs text-slate-300">
                      PT 价格低于 1 表示折价，收益随期限变化。
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-slate-800 bg-slate-950/40 py-3 text-slate-100 shadow-none">
                  <CardContent className="px-4">
                    <strong className="block text-sm">风险提示</strong>
                    <div className="text-xs text-slate-300">
                      收益不等于保证，注意协议与资产风险。
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
