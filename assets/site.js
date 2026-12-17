const SUPPORT_EMAIL = [
  ['fufuguo86+genplayer'].join(''),
  ['gmail', 'com'].join('.')
].join('@');
const queryParams = new URLSearchParams(window.location.search);

const dictionaries = {
  'zh-CN': {
    nav: {
      product: '产品',
      features: '功能',
      scenarios: '场景',
      privacy: '隐私政策',
      feedback: '问题反馈',
      changelog: '版本记录',
      download: 'App Store',
      downloadCn: '中国大陆',
      downloadGlobal: '其他地区',
      home: '首页'
    },
    hero: {
      eyebrow: '全生态本地与远程媒体中心',
      spotlight: '专为 Mac、iPhone、iPad 与 Apple TV 打造的现代全能影音体验',
      title: '把文件、媒体库与播放体验整合成一个更统一的入口。',
      description: 'Gen Player 将本地文件整理、SMB / WebDAV / Alist 远程访问、Jellyfin / Emby / Plex 媒体库与 mpv + VLC 现代双播放内核整合到一套更完整的全生态体验里。',
      primaryCta: '在 App Store 下载',
      primaryCtaCn: 'App Store 下载（中国大陆）',
      primaryCtaGlobal: 'App Store（其他地区）',
      secondaryCta: '查看核心功能',
      proof1: '本地文件 + 远程服务统一管理',
      proof2: '支持离线关联播放与继续观看',
      proof3: '覆盖 Mac · iPhone · iPad · tvOS 全生态',
      note1Label: '当前播放',
      note1Title: '离线优先，缺失时再回退流媒体',
      note2Label: '下一步重点',
      note2Title: '多端同步、下载中心深化、离线关联播放',
      stageBadge: 'macOS 桌面端 · 全生态协同',
      stageTag: '双内核 · 4K HDR',
      stageTitle: '从桌面级多窗口管理到大屏沉浸播放，全平台体验保持连贯。',
      stageBody: '针对 macOS 桌面视窗、移动便携与客厅 Apple TV 深度定制原生交互，无缝串联本地影音、家庭 NAS 与云端媒体库。',
      stagePill1: 'mpv + VLC 双内核',
      stagePill2: 'Jellyfin / Emby / Plex',
      stagePill3: 'SMB / WebDAV / Alist',
      stageMini1Title: '继续观看',
      stageMini1Body: '历史、收藏与库详情无缝同步跳转',
      stageMini2Title: '桌面与移动',
      stageMini2Body: 'Mac 无黑边自适应窗口，移动端离线优先命中',
      stageMini3Title: '隐私设计',
      stageMini3Body: '系统级安全存储与隐私空间，不把敏感凭据留在表面'
    },
    metrics: {
      card1Value: '01',
      card1Title: '一个入口',
      card1Body: '把本地文件、网络协议、云盘和媒体服务器收束到统一导航里。',
      card2Value: '08+',
      card2Title: '多源支持',
      card2Body: '全面支持 SMB、WebDAV、Alist、Jellyfin、Emby、Plex、IPTV 直播与本地文件。',
      card3Value: '4 端',
      card3Title: '全生态覆盖',
      card3Body: '完美原生适配 macOS、iOS、iPadOS 与 tvOS，桌面大屏与移动无缝衔接。',
      card4Value: '双核',
      card4Title: '现代双内核',
      card4Body: 'mpv 高性能硬解与特效双字幕，叠加 VLC 超强格式兼容，随时自由切换。'
    },
    product: {
      eyebrow: '产品定位',
      title: '不是只会“打开文件”，而是把媒体管理、浏览和播放连接起来。',
      description: 'Gen Player 把本地文件、远程连接和媒体库浏览放到同一条使用链路里，让找内容、管理内容和继续播放更顺手。',
      card1Kicker: '为什么是 Gen Player',
      card1Title: '统一入口，而不是功能堆叠。',
      card1Body: '在同一个应用里处理本地文件、远程协议连接和媒体库浏览，让文件管理、海报墙与播放器之间不再断裂。',
      point1Title: 'Mac 桌面原生生产力',
      point1Body: '画幅自适应无黑边播放、窗口置顶、多窗口独立播放、快捷键与实况文本取词。',
      point2Title: '更强一致性',
      point2Body: '历史、收藏、详情定位和上下文菜单行为在 Mac、移动端与 Apple TV 保持统一。',
      point3Title: '更适合媒体使用流',
      point3Body: '围绕“找到内容、继续播放、离线回看”来设计页面关系。'
    },
    flow: {
      eyebrow: '体验链路',
      title: '把典型使用路径做成更顺手的链路。',
      step1Title: '连接你的媒体来源',
      step1Body: '支持本地文件、家庭 NAS (SMB/WebDAV)、Alist 云盘和 Jellyfin / Emby / Plex 媒体服务器。',
      step2Title: '从海报墙或文件列表快速进入',
      step2Body: 'Mac 端支持平滑翻页货架与缩略图切换，多端保持高清晰度海报与剧集结构。',
      step3Title: '优先命中离线文件，再无缝回退流媒体',
      step3Body: '下载中心与播放器链路协同，自动跨季连播并同步回传播放进度至服务器。'
    },
    features: {
      eyebrow: '核心功能',
      title: '围绕文件、连接、播放、隐私和连续体验做一体化设计。',
      description: '从文件管理到远程连接，再到双内核播放、历史和隐私能力，所有核心功能都围绕同一套体验协同工作。',
      macTitle: 'macOS 桌面体验',
      macBody: '支持画幅自适应无黑边、多窗口独立播放、置顶播放、原生画中画、实况文本取词、截图合成与快捷键。',
      playbackTitle: 'mpv + VLC 双内核',
      playbackBody: '默认搭载 mpv 极速渲染与 ASS/SSA 特效双字幕，可随时平滑切换 VLC 内核，通吃几乎所有媒体格式。',
      remoteTitle: '全协议远程连接',
      remoteBody: '全面支持 SMB、WebDAV、Alist，并支持导入 IPTV (M3U) 播放列表与 XMLTV 电子节目指南 (EPG)。',
      libraryTitle: '深度媒体库集成',
      libraryBody: '完美适配 Jellyfin、Emby 与 Plex，提供精美海报墙、16:9 剧照缩略图、自动选集与跨季连播。',
      fileTitle: '本地文件与安全存储',
      fileBody: '支持 macOS 本地文件夹安全书签管理、移动端文件整理、隐私空间与应用锁防护。',
      historyTitle: '智能历史与断点续播',
      historyBody: '统一记录本地与远程媒体的观看进度，无缝回传同步至服务器，让每次播放随时继续。',
      privacyTitle: '隐私与安全',
      privacyBody: '当前没有自建服务器，主要数据在客户设备本地处理，敏感凭据通过系统级安全存储保护。'
    },
    download: {
      eyebrow: '下载中心',
      title: '下载中心正在从 MVP 进化为“离线关联播放”的核心能力。',
      body: '下载中心正在成为离线播放的重要一环，让已下载内容可以更自然地回到详情页和播放器。',
      primaryCta: '告诉我们你的使用场景',
      secondaryCta: '查看隐私与数据处理',
      card1Title: '任务状态机完整化',
      card1Body: '覆盖 queued、downloading、paused、completed、failed、canceled 等完整生命周期。',
      card2Title: '离线文件与媒体项绑定',
      card2Body: '通过 server、remoteItemId 或 remotePath 建立映射，让下载结果真正能回到媒体详情和播放器。',
      card3Title: '优先离线、缺失回退流媒体',
      card3Body: '播放时先命中本地下载，再按原链路回退远程播放，保证体验连贯不打断。'
    },
    support: {
      eyebrow: '支持范围',
      title: '连接你已经在使用的媒体来源，而不是要求你重新迁移生态。',
      smb: '局域网共享与 NAS 高速访问',
      webdav: '兼容 Alist 与多样化 WebDAV 服务',
      jellyfin: '媒体库浏览、详情与历史关联',
      emby: '海报墙浏览与远程播放协同',
      plex: '个人媒体库接入与远程流媒体',
      iptv: 'M3U 频道直播与 XMLTV 节目单',
      local: 'Mac 安全书签、文件 App 与照片导入',
      vlc: 'mpv + VLC 现代双播放内核'
    },
    scenarios: {
      eyebrow: '使用场景',
      title: '既适合 Mac 专业影音与个人整理，也适合家庭服务器与大屏影音室。',
      case1Label: '桌面办公与影音',
      case1Title: 'Mac 桌面专业影音',
      case1Body: '在 Mac 上享受自适应无黑边观影与画中画置顶，支持拖拽播放、视频字幕提取与多窗口独立播放。',
      case2Label: '家庭服务器与大屏',
      case2Title: '家庭 NAS 与 Apple TV 影音室',
      case2Body: '连接 SMB、WebDAV 与家庭媒体库，在客厅 Apple TV 上畅享 4K HDR 大屏海报墙与全景声震撼体验。',
      case3Label: '随身移动漫游',
      case3Title: 'iPhone / iPad 随身观影',
      case3Body: '支持离线下载随身看、手势触控与 iPhone Duo 折叠双屏优化，通勤路上断点无缝接续。'
    },
    roadmap: {
      eyebrow: '路线图',
      title: '继续推进多端同步、下载中心和更完整的离线关联播放。',
      body: '当前重点方向包括下载中心深化、历史/收藏/服务器数据一致性，以及未来的同步与扩展能力。',
      primaryCta: '前往 App Store 下载',
      primaryCtaCn: '前往 App Store（中国大陆）',
      primaryCtaGlobal: 'App Store（其他地区）',
      secondaryCta: '提交问题反馈'
    },
    privacyPage: {
      eyebrow: '隐私政策',
      kicker: '应用数据与隐私说明',
      title: '隐私政策',
      updated: '最后更新：2026-03-20',
      description: '本页说明 Gen Player 在本地媒体、远程服务连接、历史记录、收藏和支持沟通中涉及的数据处理方式。当前没有自建服务器，相关数据主要保存在你的设备上。',
      proof1: '本地优先的数据方向',
      proof2: '敏感信息走安全存储',
      proof3: '历史与收藏由用户控制',
      overviewKicker: '快速概览',
      overviewTitle: '我们如何处理与隐私相关的信息',
      stat1Badge: '本地',
      stat1Label: '数据处理方向',
      stat1Value: '以本地媒体工作流为主',
      stat2Badge: '安全',
      stat2Label: '敏感凭据',
      stat2Value: '设备侧安全存储',
      stat3Badge: '支持',
      stat3Label: '支持联系',
      stat3Value: '通过邮箱进行支持沟通',
      principlesEyebrow: '核心原则',
      principlesTitle: '我们在处理数据时坚持本地优先、安全存储和用户可控。',
      principlesBody: '你可以在这里快速了解三件事：数据主要留在设备上、敏感信息会安全保存，以及相关记录由你自己管理。',
      summary1Badge: '本地',
      summary1Kicker: '本地优先',
      summary1Title: '本地文件处理优先在设备侧完成',
      summary1Body: 'Gen Player 的核心能力围绕本地访问、远程连接和播放体验展开，不以收集用户内容为产品前提；当前没有自建服务器，主要数据处理发生在客户本地设备。',
      summary2Badge: '安全',
      summary2Kicker: '安全处理',
      summary2Title: '敏感信息通过更安全的方式处理',
      summary2Body: '服务器凭据、访问令牌和类似敏感信息应通过设备侧安全存储方案保管，而不是明文公开暴露。',
      summary3Badge: '可控',
      summary3Kicker: '用户可控',
      summary3Title: '历史、收藏和联系信息可由用户主动控制',
      summary3Body: '你可以在应用内删除本地记录，也可以通过支持邮箱联系更新或删除主动提交的反馈信息。',
      section1Title: '1. 我们处理哪些信息',
      section1Body: 'Gen Player 的核心能力以本地文件访问、远程媒体连接和播放体验为主。当前没有自建服务器，应用主要处理你在设备本地使用时产生或主动提供的信息，例如服务器地址、用户名、访问令牌、播放历史、收藏状态，以及你主动发起反馈时填写的联系方式。',
      section2Title: '2. 本地文件与远程服务连接',
      section2Body: '本地文件内容主要在你的设备上处理。对于 SMB、WebDAV、Jellyfin、Emby 等远程服务，应用会在你主动配置后使用对应凭据进行连接。当前没有自建服务器承接这些数据，敏感凭据应通过安全存储方案保存在设备侧，不用于公开展示或出售。',
      section3Title: '3. 历史记录、收藏与个性化功能',
      section3Body: '为了实现继续播放、历史记录、收藏和离线关联等功能，应用会在本地保存必要的媒体标识、进度与偏好设置。你可以在应用内关闭部分历史能力，或删除相关记录。',
      section4Title: '4. 反馈与联系信息',
      section4Body: '当你通过反馈页面、邮件或其他支持渠道联系我们时，我们可能收到你主动提交的邮箱地址、设备信息和问题描述，这些信息仅用于问题排查与用户支持。',
      section5Title: '5. 你的权利',
      section5Body: '你可以请求更新或删除你主动提交的反馈信息，也可以在应用内清理历史/收藏等本地记录。若你对隐私实践有疑问，请通过支持邮箱联系我们。',
      sideEyebrow: '需要帮助？',
      sideTitle: '对隐私实践或数据处理有疑问？',
      sideBody: '如果你想进一步了解本地数据处理方式、支持联系流程，或反馈信息会如何使用，可以直接前往支持与反馈页联系我们。',
      sideCta: '前往支持页面',
      quickFactsKicker: '主要内容',
      quickFactsTitle: '这份说明包括这些内容',
      quickFact1Title: '本地与远程媒体',
      quickFact1Body: '包含本地文件、SMB、WebDAV、Jellyfin、Emby 等来源。',
      quickFact2Title: '历史与收藏',
      quickFact2Body: '说明继续播放、收藏和偏好记录在本地的保存逻辑。',
      quickFact3Title: '支持沟通',
      quickFact3Body: '解释通过邮箱或反馈页主动提交信息时的处理用途。'
    },
    feedbackPage: {
      eyebrow: '问题反馈与支持',
      title: '问题反馈与支持',
      description: '如果你在使用 Gen Player 时遇到问题，欢迎通过下方方式联系。',
      stat1Label: '首选渠道',
      stat1Value: '反馈表单',
      stat2Label: '建议附上',
      stat2Value: '设备信息 + 复现步骤',
      stat3Label: '适用场景',
      stat3Value: '问题反馈、功能建议、使用咨询',
      contactKicker: '联系渠道',
      contactTitle: '如何联系我们',
      contactBody: '如果你遇到问题、想提建议，或需要使用帮助，可以先在这里整理信息，再生成一封待发送邮件。你的反馈不会先提交到我们的服务器。',
      formEyebrow: '邮件草稿',
      formTitle: '填写信息并生成邮件',
      formBody: '填写的信息会先在当前设备上整理成一封待发送邮件，你可以在邮件 App 中确认后再发送。',
      tip1Title: '描述复现步骤',
      tip1Body: '尽量说明媒体来源、触发路径和期望行为，便于更快定位问题。',
      tip2Title: '附上设备信息',
      tip2Body: '机型、系统版本、网络环境与媒体来源类型都很有帮助。',
      tip3Title: '确认后再发送',
      tip3Body: '页面会先生成一封待发送邮件，你可以检查内容后再决定是否发出。',
      formEmail: '你的邮箱',
      formEmailPlaceholder: 'you@example.com',
      formTopic: '问题类型',
      topicBug: 'Bug 反馈',
      topicFeature: '功能建议',
      topicSupport: '使用咨询',
      formDevice: '设备/系统信息',
      formDevicePlaceholder: '例如：MacBook Pro (macOS 15) / iPhone 16 Pro / Jellyfin',
      formMessage: '详细说明',
      formMessagePlaceholder: '请描述问题现象、复现步骤、期望结果，以及是否能够稳定复现。',
      formSubmit: '生成反馈邮件'
    },

    changelogPage: {
      title: '版本更新记录',
      description: '查看各版本的主要改动和上架信息。',
      stat1Label: '最新记录',
      stat1Value: 'v2.0.9',
      stat2Label: '覆盖平台',
      stat2Value: 'Mac · iPhone · iPad · tvOS',
      stat3Label: '日志语言',
      stat3Value: '中文 · English',
      v209Title: 'v2.0.9',
      v209Date: "待上架",
      v209Item1: "新增自动、速度优先和质量优先三种翻译模式（iOS、macOS）。",
      v209Item2: "优化双字幕菜单与选轨体验，支持先点击再拖动第二字幕，减少误触。",
      v209Item3: "播放器和播放列表新增季集编号、当前集数与总集数显示。",
      v209Item4: "iOS 版 Emby 新增「接下来播放」，修复 Jellyfin 跨季续播时播放列表错配的问题。",
      v209Item5: "优化播放器界面流畅度、SMB 音乐封面加载及 Mac 远程媒体打开体验。",
      v208Title: 'v2.0.8',
      v208Date: "发布日期：2026-12-07",
      v208Item1: "新增自动 HDR 与原生 HDR 优化，提升非 HDR 扩展输出与 HDR 画面层次表现（自动 HDR 支持 iOS 与 macOS）。",
      v208Item2: "新增画面预设、默认参数记忆与单视频画面记忆，iOS 与 macOS 支持滑块步进微调。",
      v208Item3: "Mac 跟读模式现已支持远程点播与生成字幕。",
      v208Item4: "修复 macOS 27 上立体声输出初始化失败与进度条悬停预览残留问题。",
      v207Title: 'v2.0.7',
      v207Date: "已上架：iOS、macOS",
      v207Item1: "实况文本支持前后按秒微调画面，抓帧与识别期间顶栏交互更稳定。",
      v207Item2: "优化播放器弹层列表滚动性能与字幕高亮跟随体验。",
      v207Item3: "优化界面显示细节并提升整体稳定性。",
      v206Title: 'v2.0.6',
      v206Date: "已上架：tvOS、macOS",
      v206Item1: "新增跟读模式，方便逐句练习。",
      v206Item2: "实况文本优先展示字幕，查词和翻译更方便。",
      v206Item3: "新增更慢的播放速度，Mac 上可逐帧查看。",
      v206Item4: "音轨和字幕分组显示，当前选中的轨道更容易找到。",
      v206Item5: "iOS 支持全屏文件预览，文件列表可显示音视频时长。",
      v206Item6: "改进 Mac 上的 Finder 拖放，以及 iOS 的下载和连续播放体验。",
      v205Title: 'v2.0.5',
      v205Date: '发布日期：2026-11-06',
      v205Item1: '完善扫描库首页、海报浏览与影片详情。',
      v205Item2: '优化扫描库加载、搜索与封面缓存性能。',
      v205Item3: '改善扫描库导航、续播与收藏体验。',
      v205Item4: '优化 Duo 半折叠播放布局与字幕交互。',
      v205Item5: '修复 Apple TV 返回、文件夹管理及媒体筛选问题。',
      v204Title: 'v2.0.4',
      v204Date: '发布日期：2026-11-01',
      v204Item1: '新增扫描库，集中管理本地与网络文件夹中的媒体。',
      v204Item2: '新增画面调节，支持切换总时长与剩余时间显示。',
      v204Item3: '改进杜比视界兼容性与网络播放缓存。',
      v204Item4: '优化双字幕体验，Mac 版新增画面字幕识别。',
      v204Item5: '新增媒体类型筛选，优化下载隐私保护与收藏体验。',
      v203Title: 'v2.0.3',
      v203Date: '发布日期：2026-10-21',
      v203Item1: '新增视频帧率与动态范围匹配。',
      v203Item2: '改善自动下一集与跨季连播。',
      v203Item3: '修复实时帧率显示、服务器保存和开源许可页面问题。',
      v202Title: 'v2.0.2',
      v202Date: '发布日期：2026-10-18',
      v202Item1: '新增 iPhone Duo 适配，优化折叠屏播放体验。',
      v202Item2: '支持远程文件夹收藏，常用目录快速直达。',
      v202Item3: '优化画中画、后台恢复与字幕显示。',
      v202Item4: '修复已知问题，提升播放稳定性。',
      v201Title: 'v2.0.1',
      v201Date: '发布日期：2026-10-13',
      v201Item1: '新增 iPhone、iPad 和 Mac 的 3D / VR 视频观看功能。',
      v201Item2: '优化倍速播放、音画同步与播放信息显示。',
      v201Item3: '改进字幕匹配、收藏操作与续播同步。',
      v201Item4: '改善 Jellyfin 兼容性，修复多项问题。',
      v200Title: 'v2.0.0',
      v200Date: '发布日期：2026-10-04',
      v200Item1: 'Gen Player 2.0，全新双内核播放体验。',
      v200Item2: '新增 mpv 默认播放内核，保留 VLC 与手动切换。',
      v200Item3: '优化远程缓冲、缓存进度与拖动预览。',
      v200Item4: '增强双字幕与 ASS/SSA 特效，优化音轨生成字幕。',
      v200Item5: '优化媒体库轮播、Mac 列表翻页及 Apple TV 导航。',
      v200Item6: '完善音视频信息与错误提示，修复多项播放问题。',
      v1013Title: 'v1.0.13',
      v1013Date: '发布日期：2026-09-26',
      v1013Item1: '新增字幕浏览，支持搜索字幕、跟随当前对白，点击字幕即可跳转回看。',
      v1013Item2: '图片预览新增实况文本，支持识别、选择和复制图片中的文字。',
      v1013Item3: '增强远程视频的音轨字幕生成，支持更多来源，优化音频读取。',
      v1013Item4: '针对 iPhone Duo 优化媒体浏览与播放器布局，提升不同屏幕形态下的使用体验。',
      v1013Item5: '改进媒体库搜索、Plex 浏览及工具栏显示。',
      v1012Title: 'v1.0.12',
      v1012Date: '发布日期：2026-09-22',
      v1012Item1: '新增实况文本功能，可识别并复制视频画面中的文字。',
      v1012Item2: '增强字幕生成与翻译，支持 Jellyfin、Emby 多音轨选择，优化双语字幕显示与位置设置。',
      v1012Item3: '优化媒体首页、分类浏览与多源搜索，提升选集体验。',
      v1012Item4: '改进视频截图，支持第二字幕合成，Mac 端可自定义保存位置。',
      v1012Item5: '修复文件拖放与界面显示问题，提升使用体验。',
      v1011Title: 'v1.0.11',
      v1011Date: '发布日期：2026-09-13',
      v1011Item1: '新增字幕翻译与音轨生成字幕功能（Beta），支持的设备与系统可用。',
      v1011Item2: '优化播放稳定性、字幕调整与媒体库搜索体验。',
      v1011Item3: '改进 Apple TV 扫码授权及云盘登录体验。',
      v1011Item4: '优化下载管理、文件预览与 macOS 界面交互。',
      v1011Item5: '修复多项已知问题，完善本地化体验。',
      v1010Title: 'v1.0.10',
      v1010Date: '发布日期：2026-09-06',
      v1010Item1: '新增主流云盘与云存储服务接入，支持媒体在线串流播放与离线下载。',
      v1010Item2: '媒体库首页与分类页全新平滑搜索体验，分类浏览与快速定位更加高效。',
      v1010Item3: '优化视频切播、Seek 拖动跳转响应与历史播放进度恢复。',
      v1010Item4: 'macOS 端优化本地文件夹权限保持、音频播放窗口控制与问题反馈体验。',
      v1010Item5: '新增精选及限定应用图标，持续优化界面细节与多项播放稳定性问题。',
      v109Title: 'v1.0.9',
      v109Date: '发布日期：2026-08-28',
      v109Item1: '优化第二字幕解析与乱码过滤，改进竖屏自适应字号。',
      v109Item2: 'Jellyfin、Emby 与 Plex 支持单集与整季从服务器删除及空季清理。',
      v109Item3: '优化媒体库离线索引与懒加载，消除下载过程中的页面滑动卡顿。',
      v109Item4: '历史记录与收藏支持一键直达 IPTV 播放列表并自动定位频道。',
      v109Item5: '修复 iOS 暂停杂音、Apple TV (tvOS) 播放进度同步及 macOS 窗口显示问题。',
      v108Title: 'v1.0.8',
      v108Date: '发布日期：2026-08-23',
      v108Item1: '新增：支持导入 IPTV (M3U) 播放列表与 XMLTV 电子节目指南 (EPG)，支持播放器内查看节目单与频道收藏。',
      v108Item2: '新增：Jellyfin、Emby、Plex 媒体库 16:9 横版缩略图展示模式，海报与剧照自由切换。',
      v108Item3: '优化：macOS 播放器支持按视频画幅自适应无黑边播放、原生画中画 (PiP)、窗口置顶与服务器配置导入导出备份。',
      v108Item4: '优化：提升全平台断点续播、剧集连续播放与后台恢复稳定性。',
      v108Item5: '优化：改进多端媒体卡片排版、tvOS 遥控器焦点导航与暗黑主题图标视觉。',
      v108Item6: '优化：完善 8 种语言本地化翻译，提升远程连接与下载中心稳定性。',
      v107Title: 'v1.0.7',
      v107Date: '发布日期：2026-08-04',
      v107Item1: '新增：支持连接 AList 等 WebDAV 远程存储服务。',
      v107Item2: '新增：支持将播放进度同步上报至 Jellyfin / Emby / Plex 服务器。',
      v107Item3: '优化：全面升级 Apple TV 浅色模式（Light Mode）视觉体验，新增启动闪屏页。',
      v107Item4: '修复：解决 iOS / iPadOS 上的文件列表导航和层级返回问题。',
      v106Title: 'v1.0.6',
      v106Date: '发布日期：2026-07-20',
      v106Item1: '优化播放稳定性与后台恢复体验。',
      v106Item2: '提升远程媒体浏览、搜索与导航稳定性。',
      v106Item3: '改进多语言显示与本地化体验。',
      v105Title: 'v1.0.5',
      v105Date: '发布日期：2026-06-15',
      v105Item1: '优化播放稳定性与后台恢复体验。',
      v105Item2: '提升远程媒体浏览、搜索与导航稳定性。',
      v105Item3: '改进多语言显示与本地化体验。',
      v105Item4: '新增支持第二字幕。',
      v105Item5: '正式支持 Apple TV (tvOS) 平台，提供专为大屏优化的媒体中心体验。',
      v104Title: 'v1.0.4',
      v104Date: '发布日期：2026-04-19',
      v104Item1: '优化播放稳定性与后台恢复体验。',
      v104Item2: '提升远程媒体浏览、搜索与导航稳定性。',
      v104Item3: '改进多语言显示与本地化体验。',
      v104Item4: '优化滑动预览以及播放屏幕缩放。',
      v103Title: 'v1.0.3',
      v103Date: '发布日期：2026-04-12',
      v103Item1: '新增隐私空间：为服务器或文件夹设置访问密码，支持 Face ID / Touch ID / PIN。',
      v103Item2: '修复视频切换黑屏及暂停后音频中断等播放稳定性问题。',
      v103Item3: '提升 Plex / Emby / Jellyfin 兼容性，统一已完成后重播状态机。',
      v103Item4: '完善多语言支持，修复繁体中文资源异常。',
      v102Title: 'v1.0.2',
      v102Date: '发布日期：2026-04-07',
      v102Item1: '新增视频画中画（PiP）支持，采用 VLC 原生帧桥接实现。',
      v102Item2: '完善 Emby 播放兼容性，修复字幕展示与画质切换问题。',
      v102Item3: '开放 8 种语言，并完成全量本地化翻译覆盖。',
      v101Title: 'v1.0.1',
      v101Date: '发布日期：2026-03-28',
      v101Item1: '优化播放器稳定性与播放恢复链路。',
      v101Item2: '改进下载中心和存储管理页面的信息结构。',
      v101Item3: '持续完善 Jellyfin / Emby / Plex 的媒体浏览与图片缓存体验。',
      v100Title: 'v1.0.0',
      v100Date: '发布日期：2026-03-23',
      v100Item1: '首个正式发布版本，提供本地文件与远程媒体一体化体验。',
      v100Item2: '支持 SMB / WebDAV / Jellyfin / Emby / Plex 等主流媒体来源。',
      v100Item3: '包含历史、收藏、下载中心与 VLC 播放内核基础能力。'
    },
    notFoundPage: {
      eyebrow: '页面不存在',
      title: '这个页面不存在，或者已经移动。',
      body: '你可以返回首页继续浏览，或前往隐私政策和问题反馈页面。',
      primaryCta: '返回首页',
      secondaryCta: '问题反馈'
    },
    footer: {
      download: 'App Store 下载',
      downloadCn: 'App Store（中国大陆）',
      downloadGlobal: 'App Store（其他地区）',
      privacy: '隐私政策',
      feedback: '问题反馈',
      changelog: '版本记录',
      home: '首页'
    }
  },
  en: {
    nav: {
      product: 'Product',
      features: 'Features',
      scenarios: 'Scenarios',
      privacy: 'Privacy',
      feedback: 'Support',
      changelog: 'Release Notes',
      download: 'App Store',
      downloadCn: 'China',
      downloadGlobal: 'Global',
      home: 'Home'
    },
    hero: {
      eyebrow: 'Unified Media Center for Apple Ecosystem',
      spotlight: 'Crafted for Mac, iPhone, iPad, and Apple TV with modern media playback',
      title: 'Bring files, libraries, and playback together in one clearer experience.',
      description: 'Gen Player combines local file management, SMB / WebDAV / Alist access, Jellyfin / Emby / Plex libraries, and modern mpv + VLC dual playback engines into one cohesive experience across your Apple devices.',
      primaryCta: 'Download on the App Store',
      primaryCtaCn: 'Download (China App Store)',
      primaryCtaGlobal: 'App Store (Global)',
      secondaryCta: 'Explore features',
      proof1: 'Manage local files and remote services together',
      proof2: 'Built around offline-linked playback and resume flows',
      proof3: 'Native for Mac, iPhone, iPad, and tvOS',
      note1Label: 'Now Playing',
      note1Title: 'Offline first, then stream only when needed',
      note2Label: 'Next Focus',
      note2Title: 'Multi-device sync, deeper downloads, offline-linked playback',
      stageBadge: 'macOS Desktop & Cross-Platform',
      stageTag: 'Dual Engines · 4K HDR',
      stageTitle: 'From desktop multi-window workflows to big-screen cinema, the experience stays unified.',
      stageBody: 'Native interactions tailored for macOS windows, mobile touch, and Apple TV Siri Remote — seamlessly bridging local storage, home NAS, and media servers.',
      stagePill1: 'mpv + VLC Dual Engine',
      stagePill2: 'Jellyfin / Emby / Plex',
      stagePill3: 'SMB / WebDAV / Alist',
      stageMini1Title: 'Continue Watching',
      stageMini1Body: 'Synced history, favorites, and library navigation across all devices',
      stageMini2Title: 'Desktop & Mobile',
      stageMini2Body: 'Aspect-ratio adaptive window on Mac, offline-first on mobile',
      stageMini3Title: 'Privacy & Security',
      stageMini3Body: 'Device-level secure storage with privacy space for credentials'
    },
    metrics: {
      card1Value: '01',
      card1Title: 'One entry point',
      card1Body: 'Bring local files, network protocols, cloud storage, and media servers into one sleek interface.',
      card2Value: '08+',
      card2Title: 'Multi-source support',
      card2Body: 'Covers SMB, WebDAV, Alist, Jellyfin, Emby, Plex, IPTV live channels, and local media.',
      card3Value: '4 Platforms',
      card3Title: 'Full Apple ecosystem',
      card3Body: 'Native on macOS, iOS, iPadOS, and tvOS — seamlessly moving from your desk to the big screen.',
      card4Value: 'Dual Core',
      card4Title: 'mpv + VLC engines',
      card4Body: 'mpv hardware-accelerated rendering with ASS effects, plus VLC format versatility.'
    },
    product: {
      eyebrow: 'Product',
      title: 'More than opening files: a unified cinema hub across Mac, mobile, and living room.',
      description: 'Gen Player brings local storage, NAS connections, media server libraries, and live streams into one cohesive experience designed specifically for Apple hardware.',
      card1Kicker: 'Why Gen Player',
      card1Title: 'A true desktop-class macOS experience, not a scaled-up mobile app.',
      card1Body: 'Built natively for Mac with aspect-ratio adaptive playback, multi-window support, Live Text extraction, snapshot creation, and trackpad gestures.',
      point1Title: 'Mac desktop power',
      point1Body: 'Black-bar free adaptive window sizing, PiP pinning, drag-and-drop, and keyboard shortcuts.',
      point2Title: 'Cross-device consistency',
      point2Body: 'Playback history, resume points, and favorites stay aligned on Mac, mobile, and Apple TV.',
      point3Title: 'High fidelity & smart subtitles',
      point3Body: '4K HDR tone mapping, ASS/SSA dual subtitles, audio subtitle generation, and live translation.'
    },
    flow: {
      eyebrow: 'Experience Flow',
      title: 'The core usage path is designed to feel naturally connected.',
      step1Title: 'Connect your media sources',
      step1Body: 'Mount local folders, SMB shares, WebDAV, Alist, or connect Jellyfin / Emby / Plex servers.',
      step2Title: 'Browse poster walls & thumbnails',
      step2Body: 'Smooth shelf navigation with arrow paging on Mac, and rich 16:9 landscape views across all platforms.',
      step3Title: 'Play with dual engines & sync back',
      step3Body: 'Offline files play first, seasons auto-advance, and watch progress reports back to your server.'
    },
    features: {
      eyebrow: 'Core features',
      title: 'A unified design around files, connectivity, playback, privacy, and continuity.',
      description: 'File management, remote access, playback, history, and privacy features are designed to work together as one experience.',
      macTitle: 'macOS Desktop Features',
      macBody: 'Aspect-ratio adaptive window without black bars, independent multi-windows, PiP pinning, Live Text selection, and snapshot exports.',
      playbackTitle: 'mpv + VLC Dual Core',
      playbackBody: 'Powered by mpv for high-performance rendering and rich ASS subtitle styling, with VLC fallback for maximum codec coverage.',
      remoteTitle: 'Comprehensive Protocols',
      remoteBody: 'Native support for SMB, WebDAV, Alist cloud mounts, plus IPTV (M3U) playlists with XMLTV EPG program guides.',
      libraryTitle: 'Media Server Integration',
      libraryBody: 'Deep Jellyfin, Emby, and Plex support with poster walls, 16:9 episode backdrops, and binge-watching auto play.',
      fileTitle: 'Local Files & Privacy',
      fileBody: 'macOS secure folder bookmarks, iOS file management, privacy space locking with Face ID / Touch ID.',
      historyTitle: 'Smart Resume & Progress Sync',
      historyBody: 'Remembers playback timestamps everywhere and syncs watching state back to your remote servers.',
      privacyTitle: 'Privacy and security',
      privacyBody: 'There is no self-hosted application backend; most data stays on the customer device and sensitive credentials are protected with secure storage.'
    },
    download: {
      eyebrow: 'Download Center',
      title: 'The download center is evolving from an MVP into the core of offline-linked playback.',
      body: 'The download center is becoming a key part of offline playback, helping downloaded media return naturally to details and playback.',
      primaryCta: 'Tell us your use case',
      secondaryCta: 'Review privacy details',
      card1Title: 'A complete task state machine',
      card1Body: 'Cover queued, downloading, paused, completed, failed, and canceled states across the full lifecycle.',
      card2Title: 'Offline files mapped back to media items',
      card2Body: 'Use server, remote item ID, or remote path bindings so downloaded files reconnect cleanly to details and playback.',
      card3Title: 'Offline first, streaming fallback second',
      card3Body: 'Playback should prefer local downloads first and then return to the original remote path when needed.'
    },
    support: {
      eyebrow: 'What it supports',
      title: 'Works with the media sources you already use instead of forcing a new ecosystem.',
      smb: 'LAN shares & Gigabit NAS access',
      webdav: 'Alist & broad WebDAV storage services',
      jellyfin: 'Poster browsing, collections & progress sync',
      emby: 'High-res poster wall & streaming handoff',
      plex: 'Personal media server & remote streaming',
      iptv: 'M3U live playlists with EPG guides',
      local: 'Mac security bookmarks, Files app & photo import',
      vlc: 'mpv + VLC dual playback engines'
    },
    scenarios: {
      eyebrow: 'Scenarios',
      title: 'Designed for Mac productivity, home servers, and cinema on the big screen.',
      case1Label: 'Desktop Productivity',
      case1Title: 'Professional Mac Workspace',
      case1Body: 'Watch in floating PiP while working, drag-and-drop files directly, and copy subtitle text with Live Text.',
      case2Label: 'Private Cloud & Living Room',
      case2Title: 'Home NAS & Apple TV Theater',
      case2Body: 'Stream high-bitrate 4K HDR movies directly from your home NAS to Apple TV with full Siri Remote navigation.',
      case3Label: 'Mobile Roaming',
      case3Title: 'iPhone & iPad on the Go',
      case3Body: 'Save offline downloads for your commute, with iPhone Duo dual-screen folding layout and intuitive touch gestures.'
    },
    roadmap: {
      eyebrow: 'Roadmap',
      title: 'Next up: multi-device sync, a deeper download center, and richer offline-linked playback.',
      body: 'Current priorities include deeper download workflows, consistency across history, favorites, and servers, plus future sync and extensibility.',
      primaryCta: 'Download on the App Store',
      primaryCtaCn: 'App Store (China)',
      primaryCtaGlobal: 'App Store (Global)',
      secondaryCta: 'Send feedback'
    },
    privacyPage: {
      eyebrow: 'Privacy Policy',
      kicker: 'Gen Player data and privacy overview',
      title: 'Privacy Policy',
      updated: 'Last updated: March 20, 2026',
      description: 'This page explains how Gen Player handles data related to local media, remote service connections, history, favorites, and support communication. There is no self-hosted application backend, and related data is primarily stored on your device.',
      proof1: 'Local-first data direction',
      proof2: 'Sensitive data uses secure storage',
      proof3: 'History and favorites stay user-controlled',
      overviewKicker: 'At a glance',
      overviewTitle: 'How privacy-related information is handled',
      stat1Badge: 'LF',
      stat1Label: 'Data direction',
      stat1Value: 'Local-first media workflows',
      stat2Badge: 'SS',
      stat2Label: 'Sensitive credentials',
      stat2Value: 'Device-side secure storage',
      stat3Badge: 'SC',
      stat3Label: 'Support contact',
      stat3Value: 'Email-based troubleshooting',
      principlesEyebrow: 'Core principles',
      principlesTitle: 'Our approach is built around local-first handling, secure storage, and user control.',
      principlesBody: 'The key points are simple: most data stays on your device, sensitive information is stored securely, and your records remain under your control.',
      summary1Badge: 'LF',
      summary1Kicker: 'Local First',
      summary1Title: 'Local file handling is primarily performed on-device',
      summary1Body: 'Gen Player centers on local access, remote connectivity, and playback rather than collecting user content as a product requirement. There is no self-hosted application backend collecting this data centrally.',
      summary2Badge: 'SS',
      summary2Kicker: 'Secure Handling',
      summary2Title: 'Sensitive information is handled through safer device-side storage',
      summary2Body: 'Server credentials, access tokens, and similar secrets should be stored through secure device-side mechanisms rather than exposed in plain form.',
      summary3Badge: 'UC',
      summary3Kicker: 'User Control',
      summary3Title: 'History, favorites, and support details remain under user control',
      summary3Body: 'You can remove local records in the app and contact support to update or delete feedback details you voluntarily submitted.',
      section1Title: '1. Information we process',
      section1Body: 'Gen Player focuses on local file access, remote media connectivity, and playback. There is currently no self-hosted application backend, so the app primarily processes information stored locally on your device or entered by you, such as server addresses, usernames, access tokens, playback history, favorite states, and support contact details.',
      section2Title: '2. Local files and remote connections',
      section2Body: 'Local file content is primarily processed on your device. For SMB, WebDAV, Jellyfin, Emby, and similar services, the app uses credentials only after you configure them. There is no self-hosted application backend receiving these credentials; they should remain in device-side secure storage and are not intended for public display or resale.',
      section3Title: '3. History, favorites, and personalization',
      section3Body: 'To support resume playback, history, favorites, and offline-linked experiences, the app stores necessary media identifiers, progress, and preference settings locally. Users can disable some history behaviors or remove related records inside the app.',
      section4Title: '4. Feedback and contact information',
      section4Body: 'If you contact us through the feedback page, email, or other support channels, we may receive the email address, device details, and issue description that you choose to provide. This information is used only for troubleshooting and user support.',
      section5Title: '5. Your choices',
      section5Body: 'You can request updates or deletion of feedback information you voluntarily submit, and you can clear local records such as history and favorites in the app. If you have privacy questions, please contact the support email.',
      sideEyebrow: 'Need support?',
      sideTitle: 'Questions about privacy or data handling?',
      sideBody: 'If you want more detail on local data handling, support contact flow, or how feedback information is used, the support page is the quickest next step.',
      sideCta: 'Open support page',
      quickFactsKicker: 'Main topics',
      quickFactsTitle: 'This policy covers',
      quickFact1Title: 'Local and remote media',
      quickFact1Body: 'Includes local files, SMB, WebDAV, Jellyfin, Emby, and related sources.',
      quickFact2Title: 'History and favorites',
      quickFact2Body: 'Explains how resume state, favorites, and preference records are stored locally.',
      quickFact3Title: 'Support communication',
      quickFact3Body: 'Covers how voluntarily submitted details are used when you contact support by email or through the feedback page.'
    },
    feedbackPage: {
      eyebrow: 'Support & Feedback',
      title: 'Support and feedback',
      description: 'If you run into issues while using Gen Player, please reach out through the options below.',
      stat1Label: 'Preferred channel',
      stat1Value: 'Contact form',
      stat2Label: 'Best with',
      stat2Value: 'Device info + repro steps',
      stat3Label: 'Works for',
      stat3Value: 'Bug reports, requests, general support',
      contactKicker: 'Contact',
      contactTitle: 'How to contact us',
      contactBody: 'If you run into an issue, want to share a suggestion, or need help, you can prepare the details here and generate a draft email. Your feedback is not submitted to our server first.',
      formEyebrow: 'Email draft',
      formTitle: 'Fill in the details and generate an email',
      formBody: 'Your input is turned into a draft email on the current device, and you can review it in your mail app before sending.',
      tip1Title: 'Describe reproduction steps',
      tip1Body: 'Include the media source, navigation path, and expected behavior whenever possible so issues can be reproduced faster.',
      tip2Title: 'Add device details',
      tip2Body: 'Model, OS version, network context, and source type are all useful clues.',
      tip3Title: 'Review before sending',
      tip3Body: 'The page creates a draft email first, so you can check the details before deciding to send it.',
      formEmail: 'Your email',
      formEmailPlaceholder: 'you@example.com',
      formTopic: 'Topic',
      topicBug: 'Bug report',
      topicFeature: 'Feature request',
      topicSupport: 'General support',
      formDevice: 'Device / OS info',
      formDevicePlaceholder: 'Example: MacBook Pro (macOS 15) / iPhone 16 Pro / Jellyfin',
      formMessage: 'Details',
      formMessagePlaceholder: 'Describe the issue, reproduction steps, expected result, and whether it happens consistently.',
      formSubmit: 'Generate email'
    },
    changelogPage: {
      title: 'Release notes',
      description: 'See what changed in each version and where it is available.',
      stat1Label: 'Latest entry',
      stat1Value: 'v2.0.9',
      stat2Label: 'Platforms',
      stat2Value: 'Mac · iPhone · iPad · tvOS',
      stat3Label: 'Languages',
      stat3Value: '中文 · English',
      v209Title: 'v2.0.9',
      v209Date: "Awaiting release",
      v209Item1: "Added three translation modes on iOS and macOS: Automatic, Prefer Speed, and Prefer Quality.",
      v209Item2: "Improved dual subtitle menus and track selection. Tap or click before dragging secondary subtitles to prevent accidental movement.",
      v209Item3: "Added season and episode numbers, current episode position, and total episode counts to the player and playlists.",
      v209Item4: "Added Next Up for Emby on iOS and fixed incorrect Jellyfin playlists when resuming across seasons.",
      v209Item5: "Improved player responsiveness, SMB album artwork loading, and remote media access on Mac.",
      v208Title: 'v2.0.8',
      v208Date: "Released: 2026-12-07",
      v208Item1: "Added Auto HDR (iOS & macOS) and native HDR Optimization to improve non-HDR expansion and HDR tone and detail.",
      v208Item2: "Added Picture Presets, default picture settings memory, and per-video picture memory, with fine-step slider controls on iOS and macOS.",
      v208Item3: "Mac Shadowing Mode now supports remote streaming and generated subtitles.",
      v208Item4: "Fixed stereo audio initialization on macOS 27 and lingering progress bar hover previews on Mac.",
      v207Title: 'v2.0.7',
      v207Date: "Available on iOS, macOS",
      v207Item1: "Added one-second forward and backward stepping in Live Text with steadier toolbar states while capturing frames.",
      v207Item2: "Improved player sheet scrolling performance and subtitle highlight tracking.",
      v207Item3: "Refined interface details and improved overall stability.",
      v206Title: 'v2.0.6',
      v206Date: "Available on tvOS, macOS",
      v206Item1: "Added Shadowing Mode for practicing one line at a time.",
      v206Item2: "Live Text prioritizes subtitles and makes it easier to look up and translate text.",
      v206Item3: "Added slower playback speeds and frame-by-frame controls on Mac.",
      v206Item4: "Audio and subtitle tracks are grouped, making it easier to see which tracks are selected.",
      v206Item5: "Added full-screen file previews on iOS and audio and video durations in file listings.",
      v206Item6: "Improved Finder drag and drop on Mac, and downloads and continuous playback on iOS.",
      v205Title: 'v2.0.5',
      v205Date: 'Released: 2026-11-06',
      v205Item1: 'Refined scan library home screens, poster browsing, and media details.',
      v205Item2: 'Improved scan library loading, search, and artwork caching.',
      v205Item3: 'Improved scan library navigation, playback resume, and favorites.',
      v205Item4: 'Refined Duo playback layouts and subtitle controls when partially folded.',
      v205Item5: 'Fixed Apple TV back navigation, folder management, and media filtering issues.',
      v204Title: 'v2.0.4',
      v204Date: 'Released: 2026-11-01',
      v204Item1: 'Added scan libraries to organize media from local and network folders.',
      v204Item2: 'Added picture adjustments and a toggle between total and remaining time.',
      v204Item3: 'Improved Dolby Vision compatibility and network playback caching.',
      v204Item4: 'Improved dual subtitles and added on-screen subtitle recognition on Mac.',
      v204Item5: 'Added media type filters and improved download privacy and favorites.',
      v203Title: 'v2.0.3',
      v203Date: 'Released: 2026-10-21',
      v203Item1: 'Added frame rate and dynamic range matching.',
      v203Item2: 'Improved automatic episode playback across seasons.',
      v203Item3: 'Fixed live FPS display, server saving, and open-source license navigation.',
      v202Title: 'v2.0.2',
      v202Date: 'Released: 2026-10-18',
      v202Item1: 'Added iPhone Duo support with improved foldable layouts.',
      v202Item2: 'Added remote folder favorites for quick access.',
      v202Item3: 'Improved Picture in Picture, background recovery, and subtitles.',
      v202Item4: 'Fixed bugs and improved playback stability.',
      v201Title: 'v2.0.1',
      v201Date: 'Released: 2026-10-13',
      v201Item1: 'Added 3D and VR video viewing on iPhone, iPad, and Mac.',
      v201Item2: 'Improved playback speed handling, audio/video sync, and playback information.',
      v201Item3: 'Refined subtitle matching, favorites, and resume syncing.',
      v201Item4: 'Improved Jellyfin compatibility and fixed various issues.',
      v200Title: 'v2.0.0',
      v200Date: 'Released: 2026-10-04',
      v200Item1: 'Gen Player 2.0，全新双内核播放体验。',
      v200Item2: '新增 mpv 默认播放内核，保留 VLC 与手动切换。',
      v200Item3: '优化远程缓冲、缓存进度与拖动预览。',
      v200Item4: '增强双字幕与 ASS/SSA 特效，优化音轨生成字幕。',
      v200Item5: '优化媒体库轮播、Mac 列表翻页及 Apple TV 导航。',
      v200Item6: '完善音视频信息与错误提示，修复多项播放问题。',
      v1013Title: 'v1.0.13',
      v1013Date: 'Released: 2026-09-26',
      v1013Item1: 'Added subtitle browsing: search subtitles, follow the current dialogue, and tap a line to jump to that moment.',
      v1013Item2: 'Added Live Text to image previews to recognize, select, and copy text.',
      v1013Item3: 'Expanded audio-based subtitle generation for remote videos with more sources and improved audio retrieval.',
      v1013Item4: 'Optimized media browsing and player layouts for iPhone Duo across different screen configurations.',
      v1013Item5: 'Refined library search, Plex browsing, and toolbar appearance.',
      v1012Title: 'v1.0.12',
      v1012Date: 'Released: 2026-09-22',
      v1012Item1: 'Added Live Text to recognize and copy text from video frames.',
      v1012Item2: 'Enhanced subtitle generation and translation with multi-track selection for Jellyfin and Emby, plus improved bilingual subtitle display and positioning.',
      v1012Item3: 'Improved media browsing, categories, multi-source search, and episode selection.',
      v1012Item4: 'Enhanced video snapshots with secondary subtitles and custom save locations on Mac.',
      v1012Item5: 'Fixed file drag-and-drop and interface issues for a smoother experience.',
      v1011Title: 'v1.0.11',
      v1011Date: 'Released: 2026-09-13',
      v1011Item1: 'Added subtitle translation and audio-based subtitle generation (Beta) on supported devices and systems.',
      v1011Item2: 'Improved playback stability, subtitle positioning, and media library search.',
      v1011Item3: 'Improved QR authorization for Apple TV and cloud drive sign-in.',
      v1011Item4: 'Refined download management, file previews, and macOS interactions.',
      v1011Item5: 'Fixed various issues and improved localization.',
      v1010Title: 'v1.0.10',
      v1010Date: 'Released: 2026-09-06',
      v1010Item1: 'Added support for popular cloud drive and cloud storage services with streaming and offline downloads.',
      v1010Item2: 'Introduced a smooth expanding search experience in media library and category views.',
      v1010Item3: 'Improved video switching, seek responsiveness, and playback progress resume.',
      v1010Item4: 'Enhanced macOS local folder bookmark retention, audio player window controls, and in-app feedback.',
      v1010Item5: 'Added new curated and exclusive app icons, along with general UI polish and stability improvements.',
      v109Title: 'v1.0.9',
      v109Date: 'Released: 2026-08-28',
      v109Item1: 'Optimized secondary subtitle parsing and responsive font scaling for vertical videos.',
      v109Item2: 'Added server deletion support for individual episodes and seasons on Jellyfin, Emby, and Plex.',
      v109Item3: 'Enhanced media library performance to eliminate scrolling lag during downloads.',
      v109Item4: 'History and Favorites now support jumping directly to IPTV playlists with auto-channel focus.',
      v109Item5: 'Fixed iOS audio pop on pause, tvOS playback progress syncing, and macOS window sizing issues.',
      v108Title: 'v1.0.8',
      v108Date: 'Released: 2026-08-23',
      v108Item1: 'Added IPTV (M3U) playlist and XMLTV EPG program guide support, with in-player guide browsing and channel favorites.',
      v108Item2: 'Added 16:9 landscape thumbnail display mode for Jellyfin, Emby, and Plex media libraries.',
      v108Item3: 'Enhanced macOS player with aspect-ratio adaptive resizing (no black bars), native Picture-in-Picture (PiP), window pinning, and server backup import/export.',
      v108Item4: 'Improved playback resume, TV season auto-play, and background recovery stability across all platforms.',
      v108Item5: 'Refined media card layouts, tvOS Siri Remote focus navigation, and dark mode visuals.',
      v108Item6: 'Updated 8-language localization and improved remote server connectivity and download stability.',
      v107Title: 'v1.0.7',
      v107Date: 'Released: 2026-08-04',
      v107Item1: 'New: Added support for AList and other WebDAV remote storage services.',
      v107Item2: 'New: Sync playback progress directly to Jellyfin, Emby, and Plex servers.',
      v107Item3: 'Optimized: Enhanced Apple TV Light Mode UI and added a startup splash screen.',
      v107Item4: 'Fixed: Resolved file list navigation and hierarchy issues on iOS / iPadOS.',
      v106Title: 'v1.0.6',
      v106Date: 'Released: 2026-07-20',
      v106Item1: 'Improves playback stability and recovery after returning from background.',
      v106Item2: 'Enhances remote media browsing, search, and navigation stability.',
      v106Item3: 'Refines multilingual display and localization behavior.',
      v105Title: 'v1.0.5',
      v105Date: 'Released: 2026-06-15',
      v105Item1: 'Improves playback stability and recovery after returning from background.',
      v105Item2: 'Enhances remote media browsing, search, and navigation stability.',
      v105Item3: 'Refines multilingual display and localization behavior.',
      v105Item4: 'Adds support for external secondary subtitles, with remote/gesture adjustment for position.',
      v105Item5: 'Official support for Apple TV (tvOS) platform, providing a media center experience optimized for the big screen.',
      v104Title: 'v1.0.4',
      v104Date: 'Released: 2026-04-19',
      v104Item1: 'Improves playback stability and recovery after returning from background.',
      v104Item2: 'Enhances remote media browsing, search, and navigation stability.',
      v104Item3: 'Refines multilingual display and localization behavior.',
      v104Item4: 'Improves scrub preview responsiveness and playback screen zoom controls.',
      v103Title: 'v1.0.3',
      v103Date: 'Released: 2026-04-12',
      v103Item1: 'Privacy Space: lock servers or folders with Face ID / Touch ID / PIN.',
      v103Item2: 'Fixed black screen on video switch and audio gap on resume.',
      v103Item3: 'Improved Plex / Emby / Jellyfin compatibility; unified replay state handling.',
      v103Item4: 'Better localization: fixed Traditional Chinese resources and improved translations.',
      v102Title: 'v1.0.2',
      v102Date: 'Released: 2026-04-07',
      v102Item1: 'Added video Picture-in-Picture (PiP) with a native VLC frame bridge.',
      v102Item2: 'Improved Emby playback compatibility; fixed subtitle display and quality switching.',
      v102Item3: 'Shipped 8 languages with complete localization coverage.',
      v101Title: 'v1.0.1',
      v101Date: 'Released: 2026-03-28',
      v101Item1: 'Improved playback stability and resume recovery paths.',
      v101Item2: 'Refined information structure in Download Center and Storage views.',
      v101Item3: 'Continued improvements for Jellyfin / Emby / Plex browsing and image caching.',
      v100Title: 'v1.0.0',
      v100Date: 'Released: 2026-03-23',
      v100Item1: 'First production release with unified local + remote media workflows.',
      v100Item2: 'Support for SMB / WebDAV / Jellyfin / Emby / Plex media sources.',
      v100Item3: 'Shipped baseline history, favorites, download center, and VLC playback capabilities.'
    },
    notFoundPage: {
      eyebrow: 'Page Not Found',
      title: 'This page does not exist, or it has moved.',
      body: 'You can head back to the homepage, or continue to the privacy policy and support pages.',
      primaryCta: 'Back to home',
      secondaryCta: 'Get support'
    },
    footer: {
      download: 'App Store',
      downloadCn: 'App Store (China)',
      downloadGlobal: 'App Store (Global)',
      privacy: 'Privacy',
      feedback: 'Support',
      changelog: 'Release Notes',
      home: 'Home'
    }
  }
};

const flatten = (obj, prefix = '') =>
  Object.entries(obj).reduce((acc, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(acc, flatten(value, path));
    } else {
      acc[path] = value;
    }
    return acc;
  }, {});

const normalizeLanguage = (value) => {
  if (!value) return null;
  const normalized = value.toLowerCase();
  if (normalized.startsWith('zh')) return 'zh-CN';
  if (normalized.startsWith('en')) return 'en';
  return dictionaries[value] ? value : null;
};

const getQueryLanguage = () => normalizeLanguage(queryParams.get('lang') || queryParams.get('language'));

const getQueryTheme = () => {
  const value = (queryParams.get('theme') || '').toLowerCase();
  return value === 'light' || value === 'dark' ? value : null;
};

const getPreferredLanguage = () => {
  const queryLanguage = getQueryLanguage();
  if (queryLanguage) return queryLanguage;
  const saved = localStorage.getItem('genplayer-language');
  const normalizedSaved = normalizeLanguage(saved);
  if (normalizedSaved) return normalizedSaved;
  return normalizeLanguage(navigator.language) || 'en';
};

const getPreferredTheme = () => {
  const queryTheme = getQueryTheme();
  if (queryTheme) return queryTheme;
  const saved = localStorage.getItem('genplayer-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const applyLanguage = (language) => {
  const dict = flatten(dictionaries[language] || dictionaries.en);
  document.documentElement.lang = language === 'zh-CN' ? 'zh-CN' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (dict[key]) node.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    const key = node.getAttribute('data-i18n-placeholder');
    if (dict[key]) node.setAttribute('placeholder', dict[key]);
  });

  const langToggle = document.getElementById('langToggle');
  if (langToggle) langToggle.textContent = language === 'zh-CN' ? 'EN' : '中';
  localStorage.setItem('genplayer-language', language);
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;
  document.documentElement.style.backgroundColor = theme === 'dark' ? '#070812' : '#f4efe8';
  document.body.setAttribute('data-theme', theme);
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) themeToggle.textContent = theme === 'dark' ? '☀︎' : '◐';
  localStorage.setItem('genplayer-theme', theme);
};

const initializeFeedbackForm = () => {
  const form = document.getElementById('feedbackForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const language = localStorage.getItem('genplayer-language') || getPreferredLanguage();
    const isZh = language === 'zh-CN';
    const subjectMap = {
      bug: isZh ? 'Gen Player Bug 反馈' : 'Gen Player Bug Report',
      feature: isZh ? 'Gen Player 功能建议' : 'Gen Player Feature Request',
      support: isZh ? 'Gen Player 使用咨询' : 'Gen Player Support Request'
    };
    const topic = formData.get('topic') || 'bug';
    const body = [
      isZh ? '反馈来源：Gen Player 官网反馈页' : 'Source: Gen Player website feedback page',
      `${isZh ? '邮箱' : 'Email'}: ${formData.get('email') || ''}`,
      `${isZh ? '设备信息' : 'Device / OS'}: ${formData.get('device') || ''}`,
      `${isZh ? '详细说明' : 'Details'}:\n${formData.get('message') || ''}`
    ].join('\n\n');
    const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subjectMap[topic])}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });
};

const initializeRevealObserver = () => {
  const nodes = document.querySelectorAll('.reveal-on-scroll');
  if (!nodes.length) return;

  if (!('IntersectionObserver' in window)) {
    nodes.forEach((node) => node.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: '0px 0px -40px 0px' }
  );

  nodes.forEach((node) => observer.observe(node));
};

const initialize = () => {
  const language = getPreferredLanguage();
  const theme = getPreferredTheme();

  applyLanguage(language);
  applyTheme(theme);

  document.getElementById('year')?.replaceChildren(document.createTextNode(String(new Date().getFullYear())));

  document.getElementById('langToggle')?.addEventListener('click', () => {
    const current = localStorage.getItem('genplayer-language') || language;
    applyLanguage(current === 'zh-CN' ? 'en' : 'zh-CN');
  });

  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const current = document.body.getAttribute('data-theme') || theme;
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  initializeFeedbackForm();
  initializeRevealObserver();
};

initialize();
