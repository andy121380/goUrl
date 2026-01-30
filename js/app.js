// ============================================
// Vue 3 应用配置
// ============================================

const { createApp } = Vue;

/**
 * 分类显示顺序常量
 * 定义分类在界面上的显示顺序
 */
const CATEGORY_ORDER = ['前端框架', 'UI 组件库', '开发工具', 'CSS 框架', '构建工具', 'AI 工具', '学习资源', '设计资源'];

/**
 * 链接数据定义
 * 按分类组织的链接数据，每个分类包含多个链接对象
 * 每个链接包含标题、描述、URL 和图标
 */
const linksData = {
    '前端框架': [
        {
            title: "Vue 3",
            description: "渐进式 JavaScript 框架（最新版）",
            url: "https://cn.vuejs.org",
            icon: "🟢"
        },
        {
            title: "Vue 2",
            description: "渐进式 JavaScript 框架（稳定版）",
            url: "https://v2.cn.vuejs.org",
            icon: "💚"
        },
        {
            title: "React",
            description: "用于构建用户界面的 JavaScript 库",
            url: "https://zh-hans.react.dev",
            icon: "⚛️"
        },
        {
            title: "Angular",
            description: "Google 开发的企业级前端框架",
            url: "https://angular.io",
            icon: "🅰️"
        },
        {
            title: "Svelte",
            description: "编译时框架，无虚拟 DOM，性能出色",
            url: "https://svelte.dev",
            icon: "🔥"
        },
        {
            title: "Next.js",
            description: "React 全栈框架，支持 SSR 和 SSG",
            url: "https://nextjs.org",
            icon: "▲"
        },
        {
            title: "Nuxt.js",
            description: "Vue 全栈框架，支持服务端渲染",
            url: "https://nuxt.com.cn",
            icon: "💚"
        },
        {
            title: "Remix",
            description: "全栈 Web 框架，专注于 Web 标准",
            url: "https://remix.run",
            icon: "💿"
        },
        {
            title: "Astro",
            description: "现代静态网站构建器",
            url: "https://astro.build",
            icon: "🚀"
        },
        {
            title: "Solid.js",
            description: "声明式、高效的 JavaScript UI 库",
            url: "https://www.solidjs.com",
            icon: "🔷"
        }
    ],
    'UI 组件库': [
        {
            title: "Element UI",
            description: "基于 Vue 2 的桌面端组件库",
            url: "https://element.eleme.cn/#/zh-CN",
            icon: "🎨"
        },
        {
            title: "Element Plus",
            description: "基于 Vue 3 的桌面端组件库",
            url: "https://element-plus.org/zh-CN",
            icon: "🎨"
        },
        {
            title: "Vant 4",
            description: "轻量、可定制的 Vue 3 移动端组件库",
            url: "https://vant-ui.github.io/vant/#/zh-CN",
            icon: "📱"
        },
        {
            title: "Vant Weapp",
            description: "轻量、可靠的微信小程序 UI 组件库",
            url: "https://vant.pro/vant-weapp/#/home",
            icon: "📱"
        },
        {
            title: "Arco Design Vue",
            description: "字节跳动出品的企业级 Vue UI 组件库",
            url: "https://arco.design/vue/docs/start",
            icon: "🎨"
        },
        {
            title: "Ant Design",
            description: "企业级 React UI 设计语言和组件库",
            url: "https://ant.design",
            icon: "🐜"
        },
        {
            title: "Material-UI",
            description: "React 的 Material Design 组件库",
            url: "https://mui.com",
            icon: "💎"
        },
        {
            title: "Chakra UI",
            description: "简单、模块化、可访问的 React 组件库",
            url: "https://chakra-ui.com",
            icon: "⚡"
        }
    ],
    '开发工具': [
        {
            title: "GitHub",
            description: "全球最大的代码托管平台，开发者的家园",
            url: "https://github.com",
            icon: "💻"
        },
        {
            title: "Stack Overflow",
            description: "程序员问答社区，解决编程问题的好地方",
            url: "https://stackoverflow.com",
            icon: "💡"
        },
        {
            title: "CodePen",
            description: "前端代码在线编辑器和展示平台",
            url: "https://codepen.io",
            icon: "✏️"
        },
        {
            title: "Can I Use",
            description: "查询浏览器对前端技术的支持情况",
            url: "https://caniuse.com",
            icon: "🔍"
        },
        {
            title: "TypeScript",
            description: "JavaScript 的超集，添加了类型系统",
            url: "https://www.tslang.cn",
            icon: "🔷"
        },
        {
            title: "npm",
            description: "Node.js 包管理器",
            url: "https://www.npmjs.com",
            icon: "📦"
        },
        {
            title: "Yarn",
            description: "快速、可靠、安全的依赖管理工具",
            url: "https://yarnpkg.com",
            icon: "📦"
        },
        {
            title: "pnpm",
            description: "快速、节省磁盘空间的包管理器",
            url: "https://pnpm.io",
            icon: "📦"
        },
        {
            title: "ESLint",
            description: "JavaScript 代码检查工具",
            url: "https://eslint.org",
            icon: "✅"
        },
        {
            title: "Prettier",
            description: "代码格式化工具",
            url: "https://prettier.io",
            icon: "✨"
        }
    ],
    'CSS 框架': [
        {
            title: "Tailwind CSS",
            description: "实用优先的 CSS 框架",
            url: "https://www.tailwindcss.cn",
            icon: "🎨"
        },
        {
            title: "Bootstrap",
            description: "全球最流行的 CSS 框架",
            url: "https://v5.bootcss.com",
            icon: "🅱️"
        },
        {
            title: "Sass",
            description: "强大的 CSS 预处理器",
            url: "https://www.sass.hk",
            icon: "💅"
        }
    ],
    '构建工具': [
        {
            title: "Vite",
            description: "下一代前端构建工具，极速开发体验",
            url: "https://cn.vitejs.dev",
            icon: "⚡"
        },
        {
            title: "Webpack",
            description: "强大的模块打包工具",
            url: "https://webpack.docschina.org",
            icon: "📦"
        }
    ],
    'AI 工具': [
        {
            title: "豆包",
            description: "字节跳动推出的 AI 对话助手",
            url: "https://www.doubao.com",
            icon: "🫘"
        },
        {
            title: "通义千问",
            description: "阿里巴巴推出的大语言模型",
            url: "https://tongyi.aliyun.com",
            icon: "💬"
        },
        {
            title: "文心一言",
            description: "百度推出的知识增强大语言模型",
            url: "https://yiyan.baidu.com",
            icon: "🎯"
        },
        {
            title: "DeepSeek",
            description: "深度求索推出的 AI 对话助手",
            url: "https://www.deepseek.com",
            icon: "🔍"
        },
        {
            title: "Kimi",
            description: "月之暗面推出的长文本 AI 助手",
            url: "https://kimi.moonshot.cn",
            icon: "🌙"
        },
        {
            title: "智谱清言",
            description: "智谱 AI 推出的对话式 AI 助手",
            url: "https://chatglm.cn",
            icon: "💡"
        },
        {
            title: "讯飞星火",
            description: "科大讯飞推出的认知大模型",
            url: "https://xinghuo.xfyun.cn",
            icon: "⭐"
        },
        {
            title: "ChatGPT",
            description: "OpenAI 开发的强大对话式 AI 助手",
            url: "https://chat.openai.com",
            icon: "🤖"
        },
        {
            title: "Gemini",
            description: "Google 推出的多模态 AI 模型",
            url: "https://gemini.google.com",
            icon: "✨"
        },
        {
            title: "Copilot",
            description: "Microsoft 推出的 AI 助手",
            url: "https://copilot.microsoft.com",
            icon: "🚀"
        },
        {
            title: "Evol AI",
            description: "AI 浏览器，提供 Claude Code/Codex/Gemini 国内代理",
            url: "https://www.evolai.cn/?inviteCode=MY3VVWPQ#/",
            icon: "🌐"
        },
        {
            title: "Evol 文档",
            description: "Evol AI 产品使用指南和文档",
            url: "https://www.evolai.cn/docs/guide/introduction.html",
            icon: "📖"
        },
        {
            title: "Claude Code",
            description: "在 VS Code 中使用 Claude 进行 AI 编程",
            url: "https://code.claude.com/docs/en/features-overview",
            icon: "💻"
        }
    ],
    '学习资源': [
        {
            title: "MDN Web Docs",
            description: "Web 开发者权威文档和学习资源",
            url: "https://developer.mozilla.org",
            icon: "📚"
        },
        {
            title: "freeCodeCamp",
            description: "免费的编程学习平台",
            url: "https://www.freecodecamp.org",
            icon: "🎓"
        }
    ],
    '设计资源': [
        {
            title: "Dribbble",
            description: "设计师作品展示和灵感来源",
            url: "https://dribbble.com",
            icon: "🎨"
        },
        {
            title: "Unsplash",
            description: "免费高质量图片素材库",
            url: "https://unsplash.com",
            icon: "📷"
        },
        {
            title: "Google Fonts",
            description: "免费开源字体库",
            url: "https://fonts.google.com",
            icon: "🔤"
        },
        {
            title: "Figma",
            description: "协作式界面设计工具",
            url: "https://www.figma.com",
            icon: "🎨"
        },
    ]
};

/**
 * 创建 Vue 3 应用实例
 */
createApp({
    /**
     * 组件数据
     * @returns {Object} 组件的响应式数据
     */
    data() {
        return {
            // 链接数据（按分类组织）
            linksData: linksData,
            // 当前选中的分类
            currentCategory: 'all',
            // 搜索关键词
            searchQuery: '',
            // 当前主题
            theme: 'light'
        };
    },

    /**
     * 计算属性
     */
    computed: {
        /**
         * 获取所有分类列表
         * @returns {Array} 分类数组
         */
        categories() {
            const uniqueCategories = Object.keys(this.linksData);

            // 按照预定义顺序排序，并添加 'all' 选项
            const sortedCategories = ['all', ...CATEGORY_ORDER.filter(cat =>
                uniqueCategories.includes(cat)
            )];

            // 添加未在排序列表中的分类
            const remainingCategories = uniqueCategories.filter(cat =>
                !CATEGORY_ORDER.includes(cat)
            );

            return [...sortedCategories, ...remainingCategories];
        },

        /**
         * 根据当前分类和搜索关键词过滤链接
         * @returns {Array} 过滤后的链接数组
         */
        filteredLinks() {
            // 根据分类获取链接数据
            let links = [];

            if (this.currentCategory === 'all') {
                // 按预定义顺序合并所有分类的链接
                links = CATEGORY_ORDER.flatMap(category =>
                    this.linksData[category] || []
                );

                // 添加未在排序列表中的分类
                Object.keys(this.linksData).forEach(category => {
                    if (!CATEGORY_ORDER.includes(category)) {
                        links.push(...this.linksData[category]);
                    }
                });
            } else {
                // 直接获取对应分类的数据
                links = this.linksData[this.currentCategory] || [];
            }

            // 如果有搜索关键词，进行搜索过滤
            const query = this.searchQuery.toLowerCase().trim();
            if (query) {
                return links.filter(link =>
                    link.title.toLowerCase().includes(query) ||
                    link.description.toLowerCase().includes(query)
                );
            }

            return links;
        },

        /**
         * 主题图标
         * @returns {string} 主题图标
         */
        themeIcon() {
            return this.theme === 'dark' ? '☀️' : '🌙';
        }
    },

    /**
     * 方法
     */
    methods: {
        /**
         * 切换主题
         */
        toggleTheme() {
            this.theme = this.theme === 'light' ? 'dark' : 'light';
        },

        /**
         * 从 URL 中提取域名
         * @param {string} url - 完整的 URL
         * @returns {string} 域名部分
         */
        getDomain(url) {
            try {
                const urlObj = new URL(url);
                return urlObj.hostname.replace('www.', '');
            } catch (e) {
                return url;
            }
        }
    },

    /**
     * 监听器
     */
    watch: {
        /**
         * 监听主题变化，应用主题并保存到本地存储
         * @param {string} newTheme - 新主题
         */
        theme(newTheme) {
            // 应用主题到 DOM
            document.documentElement.toggleAttribute('data-theme', newTheme === 'dark');
            // 保存到本地存储
            localStorage.setItem('theme', newTheme);
        }
    },

    /**
     * 组件挂载后执行
     * 从本地存储读取主题设置
     */
    mounted() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        this.theme = savedTheme;
    }
}).mount('#app');
