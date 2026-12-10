export const languages = {
  en: 'English',
  zh: '中文',
} as const;

export const defaultLang = 'en';

export type Lang = keyof typeof languages;

export const ui = {
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.docs': 'Docs',
    'nav.changelog': 'Changelog',
    'nav.download': 'Download',
    'nav.skip': 'Skip to main content',

    // Account (P1 progressive enhancement)
    'account.sign_in': 'Sign in',
    'account.menu': 'Account menu',
    'account.overview': 'Account center',
    'account.sign_out': 'Sign out',

    // Hero
    'hero.version': 'Chrome Extension · v0.6.0',
    'hero.title': 'Select text → Trigger AI → Continue in chat',
    'hero.subtitle':
      'A lightweight Chrome extension for instant AI assistance on any webpage: inline toolbar, streamed answers, multi-turn floating panel, and dual-engine architecture.',
    'hero.cta.install': 'Install from Chrome Web Store',
    'hero.cta.github': 'View on GitHub',

    // Features
    'features.title': 'Features',
    'features.inline.title': 'Inline AI Toolbar',
    'features.inline.desc':
      'Select text anywhere — toolbar appears instantly with configurable prompt actions, one-click copy, and Edge/system text-to-speech.',
    'features.chat.title': 'Floating Multi-turn Panel',
    'features.chat.desc':
      'Answers stream into a compact floating card. Switch to conversational mode to ask follow-up questions — draggable, pinnable, per-tab isolated memory.',
    'features.actions.title': 'Custom Actions & Rich Templates',
    'features.actions.desc':
      'Turn prompt templates into one-click buttons. Supports {selection}, {pageTitle}, {pageUrl}, {metaDescription}, {surround}, and {uiLanguage} placeholders.',
    'features.providers.title': 'Dual Engine: Zero-setup or BYO-API',
    'features.providers.desc':
      'Official zero-configuration service (no registration or key required), or bring your own API: OpenAI, Anthropic Claude, Gemini, DeepSeek, OpenRouter, and local models via models.dev presets.',

    // Highlights Section
    'highlights.title': 'Engineered for Daily Productivity',
    'highlights.reasoning.title': 'Visible Reasoning & Effort Control',
    'highlights.reasoning.desc': 'Inspect step-by-step thinking processes for reasoning models with configurable low/medium/high effort levels.',
    'highlights.speech.title': 'Smart Voice Reading',
    'highlights.speech.desc': 'Integrated Edge neural TTS and system voices with auto-language detection and speed controls.',
    'highlights.pdf.title': 'Built-in PDF Reader',
    'highlights.pdf.desc': 'Full AI assistance on academic papers and PDF documents — select text, trigger prompts, and analyze research directly in browser.',
    'highlights.privacy.title': 'Privacy & Synchronized Storage',
    'highlights.privacy.desc': "Your API keys live in the extension's own Chrome storage (synced only when you enable Chrome Sync); conversation context stays in memory. Export/import your full setup with JSON backup.",
    'highlights.i18n.title': '7 Interface Languages',
    'highlights.i18n.desc': 'Fully localized in English, 简体中文, 繁體中文, 日本語, 한국어, Русский, and Tiếng Việt — it follows your browser language by default.',

    // Quick Start
    'quickstart.title': 'Quick Start in 30 Seconds',
    'quickstart.step1': 'Install AIction from the Chrome Web Store with one click',
    'quickstart.step2': 'Zero config needed: the official engine is ready out of the box',
    'quickstart.step3': 'Select any paragraph on any website to reveal the inline action bar',
    'quickstart.step4': 'Stream concise answers or switch to your own OpenAI-compatible API key anytime',

    // Footer
    'footer.github': 'GitHub',
    'footer.docs': 'Documentation',
    'footer.changelog': 'Changelog',
    'footer.license': 'GPL-3.0 License',
    'footer.made': 'Made with ❤️ for developers',

    // Common
    'common.learn_more': 'Learn more',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.system': 'System',
    'theme.toggle': 'Toggle theme',
    'nav.toggle_menu': 'Toggle menu',
    'lang.change': 'Change language — current: ',

    // Page
    'page.title': 'AIction - Select text → Trigger AI → Continue in chat',

    // Demo
    'demo.title': 'Demo',
    'demo.alt.toolbar': 'AIction Toolbar on Selection',
    'demo.alt.chat': 'Streamed Answer Card',
    'demo.alt.followup': 'Follow-up Chat in Floating Panel',
    'demo.alt.actions': 'Custom Actions & Prompts',

    // Hero demo
    'hero.chrome': 'Chrome Browser',
    'hero.demo.p1': 'Artificial intelligence (AI) is the simulation of human intelligence processes by computer systems.',
    'hero.demo.p2': 'These processes include learning, reasoning, and self-correction.',
    'hero.demo.p3': 'AI has become an increasingly important topic in modern technology.',
    'hero.demo.explain': 'Explain',
    'hero.demo.translate': 'Translate',
    'hero.demo.summarize': 'Summarize',

    // Footer extra
    'footer.product': 'Product',
    'footer.resources': 'Resources',
    'footer.issues': 'Issues',

    // Privacy
    'privacy.title': 'Privacy Policy - AIction',
    'privacy.description': 'Privacy Policy for the AIction Chrome extension',
    'privacy.heading': 'Privacy Policy',

    // Coming Soon
    'comingsoon.title': 'Coming Soon - AIction',
    'comingsoon.description': 'This page is under construction',
    'comingsoon.heading': 'Coming Soon',
    'comingsoon.message': 'This page is currently being built. Check back soon for updates!',
    'comingsoon.back': 'Back to Home',
  },
  zh: {
    // Nav
    'nav.home': '首页',
    'nav.docs': '文档',
    'nav.changelog': '更新日志',
    'nav.download': '下载',
    'nav.skip': '跳转到主要内容',

    // Account (P1 progressive enhancement)
    'account.sign_in': '登录',
    'account.menu': '账号菜单',
    'account.overview': '账号中心',
    'account.sign_out': '退出登录',

    // Hero
    'hero.version': 'Chrome 扩展 · v0.6.0',
    'hero.title': '选中文本 → 触发 AI → 继续对话',
    'hero.subtitle':
      '轻量级网页划词 AI 辅助 Chrome 扩展：划选即出内联工具栏、答案流式作答、多轮浮动追问，支持零门槛官方免配与自带 API 双引擎。',
    'hero.cta.install': '从 Chrome 应用商店安装',
    'hero.cta.github': '在 GitHub 上查看',

    // Features
    'features.title': '核心特性',
    'features.inline.title': '内联 AI 工具栏',
    'features.inline.desc':
      '在任意网页选中文本，工具栏随选区浮现，集成自定义动作、一键复制与基于 Edge/系统语音的智能朗读。',
    'features.chat.title': '浮动多轮会话面板',
    'features.chat.desc':
      '紧凑卡片流式作答，一键切入追问态。面板可拖拽、可钉住固定，单页面内存独立会话，标签页关闭或刷新即销毁。',
    'features.actions.title': '动作自由定制与丰富占位符',
    'features.actions.desc':
      '提示词模板一键封装为按钮，支持 {selection}、{pageTitle}、{pageUrl}、{metaDescription}、{surround} 与 {uiLanguage} 等占位符。',
    'features.providers.title': '双引擎：官方免配或自填 API',
    'features.providers.desc':
      '开箱即用官方服务（无需注册、免配 Key），或直连你的服务商：OpenAI、Anthropic Claude、Gemini、DeepSeek、OpenRouter 等，预设来自 models.dev。',

    // Highlights Section
    'highlights.title': '为高频效率打造的细节',
    'highlights.reasoning.title': '思维链展示与思考力度',
    'highlights.reasoning.desc': '原生支持推理模型思考过程流式展示，可精细调控 low / medium / high 思考力度。',
    'highlights.speech.title': '多语言文本朗读',
    'highlights.speech.desc': '支持 Edge 在线语音与系统原声，自动根据文本语言匹配发音人，支持语速自由调节。',
    'highlights.pdf.title': '内置 PDF 专业阅读器',
    'highlights.pdf.desc': '文献与电子书无需复制到外部网页，在内置阅读器中直接划词提问、快速提取关键信息与翻译。',
    'highlights.privacy.title': '隐私优先与数据存储',
    'highlights.privacy.desc': '你的 API Key 存放在扩展自己的 Chrome 存储中（仅在你开启 Chrome 同步时跨设备同步），会话上下文只留在内存；支持整份配置一键 JSON 导出与恢复。',
    'highlights.i18n.title': '7 种界面语言原生支持',
    'highlights.i18n.desc': '简体中文、繁體中文、English、日本語、한국어、Русский 与 Tiếng Việt，默认跟随浏览器语言。',

    // Quick Start
    'quickstart.title': '30 秒极速上手',
    'quickstart.step1': '从 Chrome 网上应用店一键安装 AIction 扩展',
    'quickstart.step2': '免去繁琐配置：官方引擎已开箱就绪，直接可用',
    'quickstart.step3': '在任意网页划选文本，轻点浮现的动作按钮流式查看回答',
    'quickstart.step4': '随时在「选项」或工具栏弹窗无缝切换为自己的 API Key 与模型',

    // Footer
    'footer.github': 'GitHub',
    'footer.docs': '文档',
    'footer.changelog': '更新日志',
    'footer.license': 'GPL-3.0 许可证',
    'footer.made': '用 ❤️ 为开发者打造',

    // Common
    'common.learn_more': '了解更多',
    'theme.light': '浅色',
    'theme.dark': '深色',
    'theme.system': '跟随系统',
    'theme.toggle': '切换主题',
    'nav.toggle_menu': '切换菜单',
    'lang.change': '切换语言 — 当前：',

    // Page
    'page.title': 'AIction - 选中文本 → 触发 AI → 继续对话',

    // Demo
    'demo.title': '演示',
    'demo.alt.toolbar': '划词浮现工具栏',
    'demo.alt.chat': '卡片流式作答',
    'demo.alt.followup': '浮动面板追问',
    'demo.alt.actions': '设置页自定义动作',

    // Hero demo
    'hero.chrome': 'Chrome 浏览器',
    'hero.demo.p1': '人工智能（AI）是计算机系统对人类智能过程的模拟。',
    'hero.demo.p2': '这些过程包括学习、推理和自我纠正。',
    'hero.demo.p3': '人工智能已成为现代科技中日益重要的话题。',
    'hero.demo.explain': '解释',
    'hero.demo.translate': '翻译',
    'hero.demo.summarize': '总结',

    // Footer extra
    'footer.product': '产品',
    'footer.resources': '资源',
    'footer.issues': '问题反馈',

    // Privacy
    'privacy.title': '隐私政策 - AIction',
    'privacy.description': 'AIction Chrome 扩展的隐私政策',
    'privacy.heading': '隐私政策',

    // Coming Soon
    'comingsoon.title': '即将推出 - AIction',
    'comingsoon.description': '此页面正在建设中',
    'comingsoon.heading': '即将推出',
    'comingsoon.message': '此页面正在建设中，敬请期待！',
    'comingsoon.back': '返回首页',
  },
} as const;

export type UiKey = keyof (typeof ui)[typeof defaultLang];
