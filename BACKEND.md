# ModaUI 后端集成指南

ModaUI 已经支持对接您提供的 **6valley** 后端。通过简单的配置，您可以将 ModaUI 的前端界面与 6valley 的强大功能结合起来。

## 1. 快速连接 6valley

在您的 `.env.local` 文件中添加以下变量，指向您运行中的 6valley 后端地址：

```env
# 您的 6valley 后端 URL (例如: http://your-admin-domain.com)
NEXT_PUBLIC_6VALLEY_URL=http://localhost:8000
```

ModaUI 会自动识别该变量并切换到 `6valley` 适配模式。

## 2. 已实现的接口对接

ModaUI 的 `lib/commerce-6valley.ts` 适配器已完成以下核心功能的对接：

| 功能 | 6valley API 路径 | 说明 |
|:---|:---|:---|
| **商品列表** | `/api/v1/products/latest` | 自动格式化 6valley 的商品数据 |
| **商品详情** | `/api/v1/products/details/{slug}` | 支持详情描述和图片展示 |
| **分类浏览** | `/api/v1/categories` | 将 6valley 分类映射为 ModaUI 系列 |
| **店铺配置** | `/api/v1/config` | 自动获取店铺名称、Logo 等品牌信息 |
| **商品评价** | `/api/v1/products/reviews/{slug}` | 实时展示真实用户评价 |
| **商业页面** | `/api/v1/business-pages` | 对接 FAQ、关于我们等页面 |

## 3. 全栈平台化建议

如果您想打造一个“不靠别人”的完全独立平台，建议：

1.  **部署 6valley 后端**：使用 PHP (Laravel) 环境部署您提供的后台。
2.  **配置跨域 (CORS)**：确保 Laravel 后端允许来自 ModaUI 前端域名的请求。
3.  **定制 API**：您可以根据需要修改 `lib/commerce-6valley.ts` 来支持更多 6valley 的特有功能（如优惠券、积分、多商户切换等）。

---

**ModaUI x 6valley** 组合将为您提供：
- 🚀 **Next.js 15** 的极速前端体验
- 🤖 **AI 驱动** 的交互功能（搜索、助理）
- 📦 **6valley** 成熟稳定的后台管理系统
