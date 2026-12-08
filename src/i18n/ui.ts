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

    // Hero
    'hero.title': 'Select text → Trigger AI → Continue in chat',
    'hero.subtitle':
      'A lightweight Chrome extension for getting AI help on selected web content: pick an action from the inline toolbar, get streamed answers, and keep asking in a floating panel.',
    'hero.cta.install': 'Install from Chrome Web Store',
    'hero.cta.github': 'View on GitHub',

    // Features
    'features.title': 'Features',
    'features.inline.title': 'Inline AI Toolbar',
    'features.inline.desc':
      'Select text on any page, an inline toolbar appears beside your selection with custom actions, instant copy, and text-to-speech.',
    'features.chat.title': 'Floating Chat Panel',
    'features.chat.desc':
      'Answers stream into a compact floating card. Switch to chat to ask follow-up questions — draggable, pinnable, per-tab session.',
    'features.actions.title': 'Custom Actions',
    'features.actions.desc':
      'Create your own prompt templates with {selection} placeholders. Built-in actions for concise explanation and bilingual translation.',
    'features.providers.title': 'Dual Engine: Official or Custom API',
    'features.providers.desc':
      'Zero-setup official service (no account needed), or connect your own API: OpenAI, Anthropic Claude, Google Gemini, DeepSeek, OpenRouter, and more.',

    // More Features
    'more.title': 'More Features',
    'more.reasoning': 'Reasoning display — view model thinking process and effort levels',
    'more.darkmode': 'Dark mode — auto / light / dark theme',
    'more.pdf': 'PDF viewer — built-in PDF viewer with AI assistance',
    'more.backup': 'Backup & restore — export/import settings as JSON',

    // Quick Start
    'quickstart.title': 'Quick Start',
    'quickstart.step1': 'Install AIction from the Chrome Web Store',
    'quickstart.step2': 'Use the official engine out of the box, or add your custom API key in Options',
    'quickstart.step3': 'Select any text on a webpage to reveal the inline toolbar',
    'quickstart.step4': 'Click an action to stream the answer, then continue asking in the floating chat',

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

    // Hero
    'hero.title': '选中文本 → 触发 AI → 继续对话',
    'hero.subtitle':
      '轻量级 Chrome 扩展，为网页选中内容提供 AI 辅助：划词即出工具栏，流式作答，并在浮动面板中继续追问。',
    'hero.cta.install': '从 Chrome 应用商店安装',
    'hero.cta.github': '在 GitHub 上查看',

    // Features
    'features.title': '功能特性',
    'features.inline.title': '内联 AI 工具栏',
    'features.inline.desc':
      '在任意网页选中文本，工具栏随选区浮现，支持自定义动作、一键复制与朗读，无需切标签页或复制粘贴。',
    'features.chat.title': '浮动对话面板',
    'features.chat.desc':
      '紧凑卡片流式作答，一键切入追问态。面板可拖拽、可钉住，每页独立会话，刷新或关闭标签即销毁。',
    'features.actions.title': '动作自由定制',
    'features.actions.desc':
      '每个动作都是提示词模板，支持 {selection} 占位符。内置结论前置的「解释」与自动判断方向的「中英互译」。',
    'features.providers.title': '双引擎：官方免配或自填 API',
    'features.providers.desc':
      '零配置开箱即用的官方服务（免注册），或接入你自己的模型：OpenAI、Anthropic Claude、Gemini、DeepSeek、OpenRouter 等。',

    // More Features
    'more.title': '更多功能',
    'more.reasoning': '思维链展示 — 支持查看推理过程与思考力度调节',
    'more.darkmode': '深色模式 — 自动 / 浅色 / 深色主题',
    'more.pdf': 'PDF 阅读器 — 内置 PDF 查看器，阅读文献直接划词提问',
    'more.backup': '备份恢复 — 以 JSON 格式一键导入/导出所有配置',

    // Quick Start
    'quickstart.title': '快速上手',
    'quickstart.step1': '从 Chrome 网上应用店安装 AIction 扩展',
    'quickstart.step2': '直接使用官方免配置服务，或在「选项」中填入自己的 API Key',
    'quickstart.step3': '在任意网页划选一段文字，工具栏随即浮现',
    'quickstart.step4': '点击动作查看流式作答，在浮动面板里继续深入追问',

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
