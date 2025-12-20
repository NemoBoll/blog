#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// 博客数据文件路径
const BLOGS_DATA_PATH = path.join(__dirname, 'blogs-data.json');
// 博客模板文件路径
const BLOG_TEMPLATE_PATH = path.join(__dirname, 'blog-template.html');

// 从命令行获取博客信息
const [title, category, excerpt, image, customFolderName] = process.argv.slice(2);

// 检查是否提供了所有必要的参数
if (!title || !category || !excerpt) {
    console.error('用法: node blog-generator.js "博客标题" "分类" "摘要" [图片URL] [自定义文件夹名]');
    console.error('示例1: node blog-generator.js "如何学习JavaScript" "技术" "这是一篇关于JavaScript学习的文章" "https://picsum.photos/seed/js/800/450"');
    console.error('示例2: node blog-generator.js "如何学习JavaScript" "技术" "这是一篇关于JavaScript学习的文章" "https://picsum.photos/seed/js/800/450" "learn-javascript"');
    process.exit(1);
}

// 生成博客ID
const timestamp = new Date().getTime();
const blogId = `blog-${timestamp}`;

// 生成博客文件夹名
// 如果提供了自定义文件夹名，则使用自定义名称，否则使用标题生成
const slugify = (text) => {
    return text.toLowerCase()
        .replace(/[^\w\s-]/g, '') // 移除特殊字符
        .replace(/\s+/g, '-') // 空格替换为连字符
        .replace(/--+/g, '-') // 替换多个连字符为一个
        .trim();
};

const folderName = customFolderName || slugify(title);
const blogFolderPath = path.join(__dirname, 'blogs', folderName);

// 获取当前日期，格式：YYYY-MM-DD
const currentDate = new Date().toISOString().split('T')[0];

// 读取博客数据文件
let blogsData = [];
try {
    const data = fs.readFileSync(BLOGS_DATA_PATH, 'utf8');
    blogsData = JSON.parse(data);
} catch (error) {
    console.error('读取博客数据文件失败:', error.message);
    process.exit(1);
}

// 读取博客模板文件
let blogTemplate = '';
try {
    blogTemplate = fs.readFileSync(BLOG_TEMPLATE_PATH, 'utf8');
} catch (error) {
    console.error('读取博客模板文件失败:', error.message);
    process.exit(1);
}

// 创建博客文件夹和images子文件夹
try {
    // 创建blogs主文件夹（如果不存在）
    if (!fs.existsSync(path.join(__dirname, 'blogs'))) {
        fs.mkdirSync(path.join(__dirname, 'blogs'));
    }
    
    // 创建博客文件夹
    fs.mkdirSync(blogFolderPath, { recursive: true });
    
    // 创建images子文件夹
    const imagesFolderPath = path.join(blogFolderPath, 'images');
    if (!fs.existsSync(imagesFolderPath)) {
        fs.mkdirSync(imagesFolderPath);
    }
    
    console.log(`✅ 已创建博客目录结构: ${folderName}/`);
    console.log(`✅ 已创建图片文件夹: ${folderName}/images/`);
} catch (error) {
    console.error('创建博客文件夹失败:', error.message);
    process.exit(1);
}

// 替换模板中的占位符
const newBlogContent = blogTemplate
    .replace(/\[博客标题\]/g, title)
    .replace(/\[发布日期，格式：2025-12-18\]/g, currentDate)
    .replace(/\[分类名称\]/g, category);

// 保存新的博客文章文件（保存为index.html）
const blogFilePath = path.join(blogFolderPath, 'index.html');
try {
    fs.writeFileSync(blogFilePath, newBlogContent, 'utf8');
    console.log(`✅ 已创建博客文章文件: ${folderName}/index.html`);
} catch (error) {
    console.error('创建博客文章文件失败:', error.message);
    process.exit(1);
}

// 创建新的博客元数据
const newBlogMeta = {
    id: blogId,
    title: title,
    date: currentDate,
    category: category,
    excerpt: excerpt,
    image: image || `https://picsum.photos/seed/${blogId}/800/450`,
    url: `blogs/${folderName}`
};

// 将新博客添加到数据文件的开头
blogsData.unshift(newBlogMeta);

// 保存更新后的博客数据
try {
    fs.writeFileSync(BLOGS_DATA_PATH, JSON.stringify(blogsData, null, 4), 'utf8');
    console.log('✅ 已更新博客数据文件: blogs-data.json');
    console.log('📋 新博客已添加到博客列表的开头');
} catch (error) {
    console.error('更新博客数据文件失败:', error.message);
    process.exit(1);
}

// 显示成功消息
console.log('\n🎉 博客文章生成成功！');
console.log('📝 博客标题:', title);
console.log('📅 发布日期:', currentDate);
console.log('🏷️  分类:', category);
console.log('📁 博客文件夹:', folderName);
console.log('🌐 访问URL:', `blogs/${folderName}`);
console.log('\n💡 后续步骤:');
console.log('1. 将博客图片放入', `${folderName}/images/`);
console.log('2. 编辑', `${folderName}/index.html`, '添加详细内容');
console.log('3. 预览博客效果');
console.log('4. 提交到GitHub Pages');
