# 同路 CampusLink

校园活动组队与搭子平台。核心流程为：浏览和筛选活动、查看详情、申请加入、发起者审核、申请人查看结果。

## 技术栈

- Vue 3：构建组件化界面
- Vite：本地开发与生产构建
- Vue Router：页面导航
- Pinia：跨页面状态管理
- GitHub Actions + Pages：自动检查、构建和发布

## 本地运行

要求 Node.js 22，建议全组统一版本。

```bash
npm install
npm run dev
```

质量检查与构建：

```bash
npm run lint
npm run format:check
npm run build
npm run preview
```

## 目录说明

```text
src/
  api/          请求层（当前为 Mock 实现，接后端只改这里）
  components/   可复用组件（activity/ 卡片徽标、common/ 通用组件、layout/ 布局）
  composables/  组合式函数（全局提示、深浅色主题）
  mock/         演示数据与类型/校区/状态字典
  router/       路由配置与登录守卫
  stores/       Pinia 全局状态（用户、筛选条件）
  styles/       全局样式与设计令牌
  utils/        日期、倒计时、类型色等纯函数
  views/        路由页面
public/         静态资源（站点图标）
screenshots/    功能截图
docs/           需求、DDL、报告素材和测试记录
.github/        自动部署、Issue 和 PR 模板
```

## 协作流程

1. 从 `develop` 拉出 `feature/模块名` 分支。
2. 完成一个可验收的小功能并自测。
3. 推送分支，向 `develop` 创建 Pull Request。
4. 至少一位队友检查后合并。
5. 阶段验收通过后，由组长把 `develop` 合并到 `main`。

`main` 代表可提交、可部署版本；`develop` 代表当前集成版本；`feature/*` 只承载一个成员的一项开发任务。

## 分工与进度

详细 DDL 见 [`docs/DDL.md`](docs/DDL.md)。成员姓名、最终模块和贡献比例将在需求冻结后更新。

## 部署

推送到 `main` 后，GitHub Actions 会自动安装依赖、检查代码并生成 `dist/`，随后发布到 GitHub Pages。

线上地址预计为：<https://michangwansui.github.io/frontend-homework-todo/>
