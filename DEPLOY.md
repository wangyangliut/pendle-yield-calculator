# 部署指南（GitHub + Vercel）

本指南帮助你把当前项目推送到 GitHub，并连接 Vercel 进行免费托管。

## 1. 推送到 GitHub

1) 在 GitHub 创建一个空仓库（不要初始化 README）。
2) 在本地项目根目录执行：

```bash
git init
git add .
git commit -m "init: pendle yield calculator"
```

3) 关联远程仓库并推送：

```bash
git remote add origin https://github.com/<你的用户名>/<你的仓库名>.git
git branch -M main
git push -u origin main
```

## 2. 连接 Vercel 并部署

1) 打开 https://vercel.com/ 并登录。
2) 点击 “New Project”，选择刚创建的 GitHub 仓库。
3) 保持默认配置（Framework 会自动识别为 Next.js）。
4) 点击 “Deploy” 开始部署。

## 3. 之后的更新方式

每次改完代码后：

```bash
git add .
git commit -m "feat: update ui"
git push
```

Vercel 会自动触发重新部署。

## 4. 绑定自定义域名（可选）

1) 在 Vercel 项目页进入 **Settings → Domains**。
2) 输入你的域名（如 `app.example.com`）并添加。
3) 按 Vercel 提示到域名服务商处配置 DNS 解析：
   - CNAME 方式：把子域指向 `cname.vercel-dns.com`。
   - 根域名：按提示添加 A 记录或 ALIAS。
4) DNS 生效后，Vercel 会自动签发 HTTPS 证书。

## 5. 环境变量（如有）

1) 在 Vercel 项目页进入 **Settings → Environment Variables**。
2) 添加变量名和值，并选择环境（Production / Preview / Development）。
3) 代码里通过 `process.env.NEXT_PUBLIC_XXX` 读取公开变量。
4) 更新后需要重新部署才能生效。

## 6. 构建与输出设置（如需调整）

默认设置即可：
- Build Command：`npm run build`
- Output Directory：Next.js 自动处理（无需填写）
- Install Command：`npm install`

如果你想使用 `pnpm` 或 `yarn`，在 Vercel 项目设置中修改对应命令。

## 7. 预览部署与回滚

- 每次推送都会生成一个 **Preview** 预览链接，便于验收。
- 生产环境的回滚可以在 Vercel 的 **Deployments** 页面一键回滚到历史版本。

## 8. 常见问题

- **构建失败**：优先本地执行 `npm run build` 排查。
- **页面空白**：检查是否存在浏览器控制台错误或环境变量缺失。
- **样式缺失**：确认 `globals.css` 与 Tailwind 配置无误。
