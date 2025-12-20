# 博客管理指南

本指南将帮助你了解如何使用新的博客管理系统，轻松添加和管理你的博客文章。

## 📁 系统架构

新的博客管理系统采用了 **JSON数据驱动 + 目录化管理** 的设计，主要包含以下文件和目录：

- `blogs-data.json` - 存储所有博客文章的元数据（标题、日期、分类、摘要等）
- `blogs.html` - 博客列表页面，动态从JSON加载博客数据
- `index.html` - 主页，动态加载最新的6篇博客
- `blog-template.html` - 博客文章模板
- `blog-generator.js` - 博客生成脚本，用于快速创建新的博客文章
- `blogs/` - 博客文章目录，每篇博客对应一个子目录
  - `blogs/your-blog/` - 单个博客目录
    - `index.html` - 博客文章内容
    - `images/` - 博客图片目录

## 📁 新的目录结构

```
selfblog/
├── blogs/                    # 博客文章主目录
│   ├── blog-1/               # 单篇博客目录（示例）
│   │   ├── index.html        # 博客文章内容
│   │   └── images/           # 博客图片目录
│   └── blog-2/               # 另一篇博客目录
│       ├── index.html
│       └── images/
├── blogs-data.json           # 博客元数据
├── blogs.html                # 博客列表页
├── index.html                # 主页
├── blog-template.html        # 博客模板
└── blog-generator.js         # 博客生成脚本
```

## 🚀 快速添加新博客

### 方法一：使用博客生成脚本（推荐）

1. **打开终端**，进入博客项目目录

2. **运行生成脚本**：
   ```bash
   node blog-generator.js "博客标题" "分类" "摘要" [图片URL] [自定义文件夹名]
   ```

   示例1：使用自动生成的文件夹名
   ```bash
   node blog-generator.js "如何学习JavaScript" "技术" "这是一篇关于JavaScript学习的详细指南" "https://picsum.photos/seed/js/800/450"
   ```

   示例2：使用自定义文件夹名
   ```bash
   node blog-generator.js "如何学习JavaScript" "技术" "这是一篇关于JavaScript学习的详细指南" "https://picsum.photos/seed/js/800/450" "learn-javascript"
   ```

3. **脚本会自动完成以下工作**：
   - 创建博客文件夹（如：`blogs/learn-javascript/`）
   - 创建 `index.html` 文件（博客内容）
   - 创建 `images/` 文件夹（存储博客图片）
   - 更新 `blogs-data.json` 文件，将新博客添加到列表开头
   - 生成唯一的博客ID
   - 设置当前日期
   - 使用默认图片（如果未提供）

4. **编辑博客内容**：
   - 打开生成的博客文件（如：`blogs/learn-javascript/index.html`）
   - 在正文区域添加你的博客内容
   - 将博客图片放入 `blogs/learn-javascript/images/` 文件夹
   - 保存文件

### 方法二：手动添加（不推荐）

1. **创建博客目录结构**：
   - 在 `blogs/` 目录下创建新的博客文件夹（如：`my-new-blog/`）
   - 在该文件夹下创建 `index.html` 文件
   - 在该文件夹下创建 `images/` 文件夹

2. **编辑博客内容**：
   - 复制 `blog-template.html` 的内容到 `index.html`
   - 替换模板中的占位符（标题、日期、分类等）
   - 添加你的博客正文
   - 将图片放入 `images/` 文件夹

3. **更新博客数据**：
   - 打开 `blogs-data.json` 文件
   - 在数组开头添加新的博客元数据：
     ```json
     {
         "id": "blog-unique-id",
         "title": "博客标题",
         "date": "2025-12-18",
         "category": "分类",
         "excerpt": "博客摘要",
         "image": "图片URL",
         "url": "blogs/your-blog-folder"
     }
     ```

## 📝 博客数据格式

`blogs-data.json` 文件中的每个博客条目包含以下字段：

| 字段名   | 类型   | 描述                     | 示例值                                |
|----------|--------|--------------------------|-------------------------------------|
| `id`     | 字符串 | 唯一标识符               | `blog-1635789012345`                 |
| `title`  | 字符串 | 博客标题                 | `如何学习JavaScript`                  |
| `date`   | 字符串 | 发布日期（YYYY-MM-DD）   | `2025-12-18`                         |
| `category` | 字符串 | 博客分类               | `技术`                                |
| `excerpt` | 字符串 | 博客摘要                 | `这是一篇关于JavaScript学习的指南`    |
| `image`  | 字符串 | 博客图片URL              | `https://picsum.photos/seed/js/800/450` |
| `url`    | 字符串 | 博客目录路径             | `blogs/learn-javascript`             |

## 🔧 自定义设置

### 修改每页显示的博客数量

在 `js/script.js` 文件中修改 `itemsPerPage` 变量：

```javascript
const itemsPerPage = 20; // 每页显示20条博客
```

### 修改主页显示的博客数量

在 `js/script.js` 文件中修改 `initHomeBlogs` 函数中的切片数量：

```javascript
const latestBlogs = blogs.slice(0, 6); // 显示最新的6篇博客
```

### 修改博客模板

编辑 `blog-template.html` 文件，你可以：
- 修改页面结构
- 添加自定义样式
- 修改响应式设计
- 添加新的功能模块

## 📊 分页功能

博客列表页面 `blogs.html` 具有自动分页功能：

- 每页显示20条博客（可自定义）
- 自动生成页码按钮
- 支持上一页/下一页导航
- 自动禁用边界按钮

## 🎨 博客文章样式

博客文章支持以下内容格式：

- 标题（h2, h3等）
- 段落文本
- 图片
- 无序列表和有序列表
- 引用块
- 行内代码和代码块
- 表格

## 📱 响应式设计

整个博客系统采用了响应式设计：

- 桌面端：博客列表横向布局
- 平板/移动端：博客列表纵向布局
- 自适应字体大小和间距
- 触摸友好的交互元素

## 🧪 测试博客系统

1. **本地测试**：
   ```bash
   # 启动本地HTTP服务器
   python -m http.server 8000
   ```
   然后在浏览器中访问 `http://localhost:8000`

2. **检查JSON格式**：
   使用在线JSON验证工具检查 `blogs-data.json` 文件是否格式正确

3. **检查浏览器控制台**：
   打开浏览器开发者工具，查看是否有JavaScript错误

## 📚 最佳实践

1. **使用有意义的标题**：让读者一眼就能了解博客内容
2. **保持摘要简洁**：摘要应在150-200字之间
3. **使用高质量图片**：图片尺寸建议为800x450像素
4. **分类清晰**：使用一致的分类名称
5. **目录命名规范**：使用小写字母、连字符分隔，避免特殊字符
6. **图片管理**：将所有博客图片放入对应博客的images文件夹中
7. **定期备份**：定期备份 `blogs-data.json` 和 `blogs/` 目录
8. **测试链接**：确保所有链接都能正常工作
9. **使用相对路径**：博客文章中引用图片时使用相对路径（如：`./images/example.jpg`）

## 🔍 故障排除

### 博客列表不显示

- 检查 `blogs-data.json` 文件格式是否正确
- 检查浏览器控制台是否有错误
- 确保 `blogs-data.json` 文件位于项目根目录

### 新添加的博客不显示

- 检查 `blogs-data.json` 文件中是否包含新博客的元数据
- 检查元数据中的 `url` 字段是否与实际文件名匹配
- 清除浏览器缓存后刷新页面

### 博客生成脚本运行失败

- 确保安装了Node.js
- 检查命令参数是否正确
- 检查文件权限是否允许写入

## 📄 许可证

本博客管理系统采用 MIT 许可证，你可以自由使用和修改。

---

使用这个新的博客管理系统，你可以轻松添加和管理大量博客文章，无需手动修改HTML文件。系统会自动处理博客列表的生成和分页，让你专注于创作优质内容！
