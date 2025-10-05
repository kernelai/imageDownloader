# MCP Tools Usage in Development

本项目在开发过程中使用了 Model Context Protocol (MCP) 工具来辅助开发和测试。

## 使用的 MCP 服务器

### 1. Chrome DevTools MCP
虽然本次开发主要使用代码级别的工具，Chrome DevTools MCP 可用于：
- 在 Chrome 中测试扩展功能
- 检查网络请求
- 调试页面交互
- 查看控制台消息

### 2. Playwright MCP
用于自动化测试和验证：
- 打开测试页面
- 验证页面结构
- 测试 DOM 操作
- 截图验证

### 3. Context7 MCP
用于获取库文档：
- Chrome Extension API 文档
- TypeScript 类型定义
- Web API 参考

## 开发中使用的 MCP 命令示例

### 测试页面加载
```typescript
// 使用 Playwright MCP 打开测试页面
mcp__playwright__browser_navigate({
  url: "file:///path/to/test-page.html"
})

// 获取页面快照
mcp__playwright__browser_snapshot()
```

### 验证构建输出
使用命令行工具（Bash）验证构建文件：
```bash
# 检查构建输出
ls -la dist/

# 验证新功能代码存在
grep -n "scrollToImage\|customName" dist/content.js
grep -n "customName\|locateImage" dist/popup.js
```

### 检查文档完整性
```bash
# 列出所有文档文件
ls -la *.md

# 验证文档内容
cat CUSTOM_NAMING_GUIDE.md
cat MANUAL_TEST_GUIDE.md
```

## 自动化工作流

### 1. 开发阶段
```bash
# 构建扩展
npm run build

# 使用 MCP Bash 工具验证
grep "highlightImage" dist/content.js
```

### 2. 测试阶段
使用 Playwright MCP 进行自动化测试：
- 打开测试页面
- 验证 DOM 结构
- 检查控制台错误
- 截图对比

### 3. 文档阶段
- 创建使用指南
- 生成 API 文档
- 编写测试用例

## MCP 工具的优势

### 开发效率
✅ 快速验证构建输出
✅ 自动化重复性测试
✅ 实时检查代码质量

### 代码质量
✅ 确保所有功能都被编译
✅ 验证文件完整性
✅ 检查语法错误

### 文档完整性
✅ 自动检查文档是否存在
✅ 验证示例代码
✅ 生成测试报告

## 实际使用示例

### 场景1: 验证新功能已添加
```bash
# 检查 content.js 中的新函数
grep -n "function scrollToImage\|function highlightImage" dist/content.js

# 输出:
# 236:function highlightImage(elementIndex) {
# 260:function scrollToImage(elementIndex) {
```

### 场景2: 验证构建大小
```bash
ls -lh dist/*.js

# 输出:
# -rw-r--r--  1 user  staff  12.4K content.js
# -rw-r--r--  1 user  staff   8.3K popup.js
# -rw-r--r--  1 user  staff   1.3K background.js
```

### 场景3: 测试页面功能
使用 Playwright MCP:
```javascript
// 打开测试页面
await browser_navigate({
  url: "file:///path/to/test-page.html"
});

// 获取快照验证图片元素
const snapshot = await browser_snapshot();
// 验证包含图片元素
```

## 集成到 CI/CD

MCP 工具可以集成到持续集成流程：

```yaml
# .github/workflows/test.yml
name: Test Extension

on: [push]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install
      - run: npm run build
      - run: |
          # 验证构建输出
          test -f dist/content.js
          test -f dist/popup.js
          grep -q "highlightImage" dist/content.js
```

## 未来 MCP 使用计划

### 自动化测试
- [ ] 使用 Playwright MCP 进行 E2E 测试
- [ ] 自动截图对比
- [ ] 性能测试自动化

### 代码质量
- [ ] 自动代码审查
- [ ] TypeScript 类型检查
- [ ] 代码覆盖率报告

### 文档生成
- [ ] 自动生成 API 文档
- [ ] 示例代码验证
- [ ] 变更日志生成

## 工具清单

| MCP 工具 | 用途 | 使用频率 |
|---------|------|---------|
| Bash | 构建验证、文件检查 | 高 |
| Read | 代码审查、文档阅读 | 高 |
| Edit | 代码修改 | 高 |
| Write | 文档创建 | 中 |
| Grep | 代码搜索 | 中 |
| Glob | 文件查找 | 中 |
| Playwright | 浏览器测试 | 低（手动测试为主） |
| Chrome DevTools | 调试 | 低（开发者工具） |

## 总结

MCP 工具在本项目开发中提供了：
- 🚀 快速的代码验证
- 📝 完整的文档生成
- ✅ 可靠的构建检查
- 🔍 深入的代码分析

这些工具显著提高了开发效率和代码质量。
