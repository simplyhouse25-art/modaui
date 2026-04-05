# ModaUI 部署指南 (2026 Edition)

ModaUI 是一个基于 Next.js 16 App Router 构建的 AI 原生电商平台。项目支持 Docker 自托管和传统服务器部署。

## 1. Docker 部署 (推荐)

项目内置了针对 Bun 优化的 `Dockerfile`，支持生产级 `standalone` 输出。

### 快速启动
1.  **构建镜像**:
    ```bash
    docker build -t modaui-store .
    ```
2.  **运行容器**:
    ```bash
    docker run -p 3000:3000 \
      -e OPENAI_API_KEY=your_key \
      -e YNS_API_KEY=your_key \
      modaui-store
    ```

## 2. 传统服务器部署 (PM2 / Bun)

如果你在 VPS 上直接运行：

1.  **安装依赖**: `bun install`
2.  **构建项目**: `bun run build`
3.  **启动服务**: `bun start` (或使用 PM2: `pm2 start "bun start" --name modaui`)

## 3. 核心环境变量清单

无论何种部署方式，务必配置以下变量：

### AI 与 核心引擎
- `OPENAI_API_KEY`: 用于驱动“专家团队”和“一键开店”的 OpenAI 密钥。
- `YNS_API_KEY`: Commerce Kit SDK 密钥（从 [yns.store](https://yns.store/manage/settings/api) 获取）

### 基础配置
- `NEXT_PUBLIC_STORE_NAME`: 商店名称
- `NEXT_PUBLIC_PRIMARY_COLOR`: 品牌主色调（如：#000000）

### 支付 (Stripe)
- `STRIPE_SECRET_KEY`: Stripe 私钥。
- `STRIPE_WEBHOOK_SECRET`: Stripe Webhook 签名密钥。

## 4. 自动化运维与 AI 专家
部署上线后，ModaUI 内置的“专家团队”将自动激活：
- **Architect**: 监控全站性能与 Core Web Vitals。
- **Growth Hacker**: 实时分析销售漏斗与 RFM 客户画像。
- **IoT Engineer**: 维持边缘节点心跳与数据对齐。

---
*ModaUI: Autonomous Commerce, Intelligence First.*
