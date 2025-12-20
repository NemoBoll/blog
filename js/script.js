// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 1. 移动端菜单切换功能
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');
    const contactForm = document.querySelector('.contact-form');

    // 切换菜单显示/隐藏
    menuToggle.addEventListener('click', function() {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // 点击导航链接后关闭菜单
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 2. 滚动时导航栏样式变化
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. 表单提交处理
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // 简单的表单验证
            if (!name || !email || !message) {
                alert('请填写所有必填字段！');
                return;
            }
            
            // 模拟表单提交
            console.log('表单提交数据：');
            console.log('姓名：', name);
            console.log('邮箱：', email);
            console.log('留言：', message);
            
            // 显示成功消息
            alert('留言发送成功！感谢您的反馈。');
            
            // 重置表单
            contactForm.reset();
        });
    }

    // 4. 添加平滑滚动效果（增强）
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // 计算滚动位置，考虑导航栏高度
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. 滚动动画效果
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 观察所有需要动画的元素
    const animatedElements = document.querySelectorAll('.post-card, .about-content, .contact-form');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // 6. 页面加载完成后的欢迎消息（可选）
    console.log('欢迎访问SelfBlog！');

    // 7. 从JSON文件加载博客数据
    async function loadBlogsData() {
        try {
            const response = await fetch('blogs-data.json');
            console.log('Fetch response status:', response.status);
            if (!response.ok) {
                throw new Error('Failed to load blogs data: ' + response.statusText);
            }
            const data = await response.json();
            console.log('Loaded blogs data:', data);
            return data;
        } catch (error) {
            console.error('Error loading blogs data:', error);
            return [];
        }
    }

    // 8. 渲染博客列表
    function renderBlogList(container, blogs, startIndex, endIndex) {
        container.innerHTML = '';
        
        const blogsToRender = blogs.slice(startIndex, endIndex);
        
        blogsToRender.forEach((blog, index) => {
            const blogItem = document.createElement('article');
            blogItem.className = 'blog-item';
            blogItem.style.animationDelay = `${index * 0.1}s`;
            
            blogItem.innerHTML = `
                <div class="blog-image">
                    <img src="${blog.image}" alt="${blog.title}">
                </div>
                <div class="blog-content">
                    <div class="blog-meta">
                        <span class="blog-date">${blog.date}</span>
                        <span class="blog-category">${blog.category}</span>
                    </div>
                    <h3 class="blog-title">${blog.title}</h3>
                    <p class="blog-excerpt">${blog.excerpt}</p>
                    <a href="${blog.url}" class="btn btn-secondary">阅读更多</a>
                </div>
            `;
            
            container.appendChild(blogItem);
        });
    }

    // 9. 博客页面分页功能
    async function initPagination() {
        const blogsContainer = document.getElementById('blogsContainer');
        console.log('initPagination called, blogsContainer:', blogsContainer);
        if (!blogsContainer) return; // 不是博客页面，不执行分页功能

        // 从JSON加载博客数据
        const blogs = await loadBlogsData();
        console.log('Blogs data in initPagination:', blogs);
        const totalItems = blogs.length;
        const itemsPerPage = 20; // 每页显示20条博客
        const totalPages = Math.ceil(totalItems / itemsPerPage);
        let currentPage = 1;

        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const paginationNumbers = document.querySelector('.pagination-numbers');

        // 动态生成页码按钮
        function generatePaginationNumbers() {
            paginationNumbers.innerHTML = '';
            for (let i = 1; i <= totalPages; i++) {
                const btn = document.createElement('button');
                btn.className = `pagination-number ${i === 1 ? 'active' : ''}`;
                btn.dataset.page = i;
                btn.textContent = i;
                btn.addEventListener('click', () => {
                    currentPage = i;
                    showPage(currentPage);
                });
                paginationNumbers.appendChild(btn);
            }
        }

        // 显示指定页面的博客
        function showPage(page) {
            const startIndex = (page - 1) * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            
            // 渲染博客列表
            renderBlogList(blogsContainer, blogs, startIndex, endIndex);

            // 更新页码按钮状态
            updatePaginationButtons(page);
        }

        // 更新分页按钮状态
        function updatePaginationButtons(page) {
            // 更新上一页/下一页按钮状态
            prevBtn.disabled = page === 1;
            nextBtn.disabled = page === totalPages;

            // 更新页码按钮激活状态
            document.querySelectorAll('.pagination-number').forEach(btn => {
                btn.classList.remove('active');
                if (parseInt(btn.dataset.page) === page) {
                    btn.classList.add('active');
                }
            });
        }

        // 初始化页码按钮事件
        function initPaginationButtons() {
            // 上一页按钮事件
            prevBtn.addEventListener('click', () => {
                if (currentPage > 1) {
                    currentPage--;
                    showPage(currentPage);
                }
            });

            // 下一页按钮事件
            nextBtn.addEventListener('click', () => {
                if (currentPage < totalPages) {
                    currentPage++;
                    showPage(currentPage);
                }
            });
        }

        // 初始化分页功能
        generatePaginationNumbers();
        initPaginationButtons();
        showPage(currentPage);
    }

    // 10. 主页博客列表动态加载
    async function initHomeBlogs() {
        const postsGrid = document.querySelector('.posts-grid');
        console.log('initHomeBlogs called, postsGrid:', postsGrid);
        if (!postsGrid) return; // 不是主页，不执行

        // 从JSON加载博客数据，并只显示最新的6篇
        const blogs = await loadBlogsData();
        console.log('Blogs data in initHomeBlogs:', blogs);
        const latestBlogs = blogs.slice(0, 6);
        
        console.log('Latest blogs to display:', latestBlogs);
        postsGrid.innerHTML = '';
        
        latestBlogs.forEach((blog, index) => {
            console.log('Rendering blog:', blog);
            const postCard = document.createElement('article');
            postCard.className = 'post-card';
            postCard.style.animationDelay = `${index * 0.1}s`;
            
            postCard.innerHTML = `
                <div class="post-image">
                    <img src="${blog.image}" alt="${blog.title}">
                </div>
                <div class="post-content">
                    <div class="post-meta">
                        <span class="post-date">${blog.date}</span>
                        <span class="post-category">${blog.category}</span>
                    </div>
                    <h3 class="post-title">${blog.title}</h3>
                    <p class="post-excerpt">${blog.excerpt}</p>
                    <a href="${blog.url}" class="btn btn-secondary">阅读更多</a>
                </div>
            `;
            
            postsGrid.appendChild(postCard);
        });
    }

    // 初始化功能
    initPagination();
    initHomeBlogs();
});
