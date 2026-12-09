/* ICX Mendix Agentic Development – Start · course content (bilingual)
   Block types: h, p, steps, prompt, tip, note, warn, check, letter, cards, table, flow, code, download, accordion, quiz */
window.COURSE = {
  title: "ICX Mendix Agentic Development",
  subtitle: "Start · Lato Service Desk",
  version: "Studio Pro 11.16",
  author: "Mendix ICX Team",
  sections: [
    /* ───────────────────── INTRODUCTION ───────────────────── */
    {
      name: { en: "Introduction", zh: "课程介绍" },
      lessons: [
        {
          id: "welcome", minutes: 5,
          title: { en: "Welcome to Lato", zh: "欢迎加入 Lato" },
          blocks: [
            { t: "p", en: "Welcome to <b>ICX Mendix Agentic Development</b>. In the next two hours you will join Lato Bicycles as a Mendix developer and build a complete business application end to end – not by dragging every widget yourself, but by <b>directing AI agents</b> that work on the Mendix model while you define, review and decide.", zh: "欢迎参加 <b>ICX Mendix Agentic Development</b>。接下来的两个小时里，您将作为 Mendix 开发者加入 Lato Bicycles，端到端构建一个完整的业务应用——不是亲手拖拽每一个控件，而是<b>指挥 AI 智能体</b>在 Mendix 模型上工作，由您负责定义、审查和决策。" },
            { t: "cards", items: [
              { icon: "🎯", en: "<b>Immersive</b><br>You are a Lato developer with a real business brief.", zh: "<b>沉浸式</b><br>您是 Lato 的开发者，接到真实的业务需求。" },
              { icon: "🤖", en: "<b>Agentic</b><br>Maia Make and your own agent build the app with you.", zh: "<b>智能体驱动</b><br>Maia Make 与您自带的智能体和您一起构建应用。" },
              { icon: "🧭", en: "<b>Structured</b><br>Define → Generate → Review → Ship, lesson by lesson.", zh: "<b>结构化</b><br>定义 → 生成 → 审查 → 交付，逐课推进。" }
            ]},
            { t: "h", en: "Meet the Lato team", zh: "认识 Lato 团队" },
            { t: "table", head: [{ en: "Persona", zh: "角色" }, { en: "Role", zh: "职位" }, { en: "What they need", zh: "他们的诉求" }], rows: [
              ["Guido", { en: "Head of Customer Service", zh: "客户服务负责人" }, { en: "Sponsor of the Service Desk app", zh: "Service Desk 应用的发起人" }],
              ["Anna", { en: "Service Manager", zh: "服务经理" }, { en: "Approve critical dispatches, see workload", zh: "审批紧急派工，掌握工作量" }],
              ["Tom", { en: "Technician", zh: "维修技师" }, { en: "Clear, triaged tickets with bike data", zh: "分诊清晰、附带车辆信息的工单" }],
              ["Lisa", { en: "Bike Owner", zh: "车主" }, { en: "Report a problem in under a minute", zh: "一分钟内完成报修" }],
              ["Wendy", { en: "Head of IT", zh: "IT 负责人" }, { en: "Governed, reviewable, secure AI development", zh: "可治理、可审查、安全的 AI 开发" }]
            ]},
            { t: "h", en: "Before you start", zh: "开始之前" },
            { t: "check", items: [
              { en: "Mendix Studio Pro <b>11.16</b> (or newer) installed and you can sign in with your Mendix account.", zh: "已安装 Mendix Studio Pro <b>11.16</b>（或更新版本），并可使用 Mendix 账号登录。" },
              { en: "Internet access (Maia uses the Mendix platform AI service).", zh: "可访问互联网（Maia 使用 Mendix 平台 AI 服务）。" },
              { en: "Downloaded the <b>Starter Kit</b> (AGENTS.md, skills, user stories, project context).", zh: "已下载 <b>Starter Kit</b>（AGENTS.md、Skills、用户故事、项目背景）。" },
              { en: "Optional for Part 3: VS Code with GitHub Copilot, or Claude Code / Cursor – any MCP client that supports Streamable HTTP.", zh: "第三部分可选：VS Code + GitHub Copilot，或 Claude Code / Cursor 等任何支持 Streamable HTTP 的 MCP 客户端。" }
            ]},
            { t: "download", file: "../starter-kit/", en: "Starter Kit folder", zh: "Starter Kit 素材包" }
          ]
        },
        {
          id: "brief", minutes: 3,
          title: { en: "What are we building?", zh: "我们要构建什么？" },
          blocks: [
            { t: "h", en: "Lato Service Desk", zh: "Lato 售后服务台" },
            { t: "letter", from: "Guido", en: "Dear Lato Developer,<br><br>Our e-bike sales are growing fast – and so are service requests. Today they arrive by phone and e-mail, nobody knows which ones are urgent, and a battery overheating report once waited three days.<br><br>We want a <b>Service Desk</b> app: owners report a problem in under a minute, every ticket is triaged automatically, critical safety issues need Anna's approval before a technician is dispatched, and owners rate the repair afterwards.<br><br>We heard Mendix now builds with AI agents. Show us how fast – and how controlled – that can be.<br><br>Guido", zh: "亲爱的 Lato 开发者：<br><br>我们的电动自行车销量增长迅猛，售后服务请求也随之激增。目前请求通过电话和邮件进入，没人知道哪些最紧急——曾有一个电池过热的报修等了整整三天。<br><br>我们需要一个 <b>Service Desk</b> 应用：车主一分钟内完成报修，每张工单自动分诊，涉及安全的紧急工单必须经 Anna 审批后再派技师，维修完成后由车主评分。<br><br>听说 Mendix 现在可以借助 AI 智能体来构建应用。请向我们证明它能有多快——又能有多可控。<br><br>Guido" },
            { t: "h", en: "Success criteria", zh: "成功标准" },
            { t: "check", items: [
              { en: "Bike owners can raise a validated service ticket.", zh: "车主可以提交经过校验的服务工单。" },
              { en: "Every ticket is triaged automatically (category, priority, warranty).", zh: "每张工单自动分诊（类别、优先级、保修状态）。" },
              { en: "A workflow dispatches technicians; critical tickets need manager approval.", zh: "工作流派发技师；紧急工单需服务经理审批。" },
              { en: "Owners give feedback after the repair; the ticket is closed.", zh: "维修完成后车主评价，工单关闭。" },
              { en: "Everything is built by agents, reviewed by you, and committed to version control.", zh: "全部由智能体构建、由您审查，并提交到版本控制。" }
            ]},
            { t: "flow", items: [
              { en: "Raise ticket", zh: "车主报修" }, { en: "Auto triage", zh: "自动分诊" }, { en: "Manager approval<br><small>(critical only)</small>", zh: "经理审批<br><small>（仅紧急）</small>" }, { en: "Technician repair", zh: "技师维修" }, { en: "Owner feedback", zh: "车主评价" }
            ]},
            { t: "h", en: "Course map · 2 hours", zh: "课程地图 · 2 小时" },
            { t: "table", head: [{ en: "Part", zh: "部分" }, { en: "Lessons", zh: "课时" }, { en: "Agent", zh: "智能体" }, { en: "Time", zh: "时长" }], rows: [
              [{ en: "Introduction", zh: "介绍" }, { en: "Lato · Brief · Agentic Mendix", zh: "Lato · 需求 · Mendix AI 驱动开发" }, "—", "15'"],
              [{ en: "Build 1 – Define & Generate", zh: "构建 1 – 定义与生成" }, { en: "App & context · Data · Pages · Logic · Review & commit", zh: "应用与上下文 · 数据 · 页面 · 逻辑 · 审查与提交" }, "Maia Make", "60'"],
              [{ en: "Build 2 – Process & Security", zh: "构建 2 – 流程与安全" }, { en: "Security · Dispatch workflow", zh: "安全 · 派工工作流" }, "Maia Make", "25'"],
              [{ en: "Build 3 – Bring Your Own Agent", zh: "构建 3 – 自带智能体" }, { en: "Studio Pro MCP · Feedback story · Team knowledge", zh: "Studio Pro MCP · 评价故事 · 团队知识" }, "Copilot / Claude Code", "20'"],
              [{ en: "Feeling Brave", zh: "勇者挑战" }, { en: "7 optional challenges", zh: "7 个可选挑战" }, { en: "Any", zh: "任意" }, { en: "self-paced", zh: "自定进度" }]
            ]}
          ]
        },
        {
          id: "agentic", minutes: 7,
          title: { en: "Agentic development with Mendix", zh: "认识 Mendix AI 驱动应用开发" },
          blocks: [
            { t: "p", en: "In <b>agentic development</b> you give an AI agent a goal; the agent decides the steps, uses tools, may ask clarifying questions, and changes several parts of the app in one task. You guide, provide context and review – the agent does the implementation work.", zh: "在 <b>AI 驱动应用开发</b>中，您给 AI 智能体一个目标；智能体自行决定步骤、调用工具、必要时提出澄清问题，并在一次任务中修改应用的多个部分。您负责指导、提供上下文和审查——实现工作由智能体完成。" },
            { t: "h", en: "Why model-driven + agents is a strong combination", zh: "为什么「模型驱动 + 智能体」是强强组合" },
            { t: "cards", items: [
              { icon: "🧱", en: "<b>Higher abstraction</b><br>Agents generate model elements (a Retrieve, a User Task), not thousands of lines of code.", zh: "<b>更高抽象</b><br>智能体生成的是模型元素（检索、用户任务），而不是成千上万行代码。" },
              { icon: "✅", en: "<b>Built-in validation</b><br>Studio Pro checks every document continuously – errors show in the Errors pane instantly.", zh: "<b>内置校验</b><br>Studio Pro 持续检查每个文档，错误即时显示在 Errors 面板。" },
              { icon: "👀", en: "<b>Visual review</b><br>Review a generated microflow as a diagram, a page in the page editor.", zh: "<b>可视化审查</b><br>以流程图审查生成的微流，在页面编辑器中审查页面。" },
              { icon: "🏗️", en: "<b>Platform foundations</b><br>Runtime, persistence, security and deployment are already there.", zh: "<b>平台底座</b><br>运行时、持久化、安全与部署能力平台已提供。" },
              { icon: "🗣️", en: "<b>One shared language</b><br>Business, developers and agents talk about the same entities, pages and flows.", zh: "<b>统一语言</b><br>业务、开发者和智能体讨论的是同一套实体、页面和流程。" }
            ]},
            { t: "h", en: "From assistance to agency", zh: "从辅助到自主" },
            { t: "table", head: [{ en: "Level", zh: "级别" }, { en: "What Maia does", zh: "Maia 做什么" }, { en: "Examples", zh: "示例" }], rows: [
              [{ en: "Guide", zh: "指导" }, { en: "Answers and explains; does not change the app", zh: "回答与解释，不修改应用" }, "Maia Learn, Maia Explain, Chat"],
              [{ en: "Recommend", zh: "推荐" }, { en: "Suggests next steps, detects issues", zh: "建议下一步、发现问题" }, "Logic / UI / Workflow Recommender, Best Practice Recommender"],
              [{ en: "Generate", zh: "生成" }, { en: "Creates or changes documents on request", zh: "按请求创建或修改文档" }, "Start with Maia, Maia Make"],
              [{ en: "Agentic", zh: "智能体" }, { en: "Executes multi-step goals with tools, asks questions", zh: "借助工具执行多步目标、主动澄清" }, "Maia Make + MCP Client + Web Fetch; external agents via Studio Pro MCP Server"]
            ]},
            { t: "h", en: "Two ways to work agentically in this course", zh: "本课程的两条 AI 驱动应用开发路线" },
            { t: "cards", items: [
              { icon: "🟦", en: "<b>Track A · Maia Make</b> (Build 1-2)<br>The built-in agent in Studio Pro. One chat for domain model, pages, microflows, workflows, security, running and UI-testing the app.", zh: "<b>路线 A · Maia Make</b>（构建 1-2）<br>Studio Pro 内置智能体。一个对话即可完成领域模型、页面、微流、工作流、安全、运行及 UI 测试。" },
              { icon: "🟩", en: "<b>Track B · Bring Your Own Agent</b> (Build 3)<br>Connect GitHub Copilot, Claude Code or any MCP client to the <b>Studio Pro MCP Server</b> – same Maia capabilities, your own LLM.", zh: "<b>路线 B · 自带智能体 (BYO Agent)</b>（构建 3）<br>将 GitHub Copilot、Claude Code 或任意 MCP 客户端接入 <b>Studio Pro MCP Server</b>——同样的 Maia 能力，使用您自己的 LLM。" }
            ]},
            { t: "h", en: "The developer's role – 6 working practices", zh: "开发者的角色——6 条工作实践" },
            { t: "steps", items: [
              { en: "<b>Start with clear intent</b> – user stories with acceptance criteria.", zh: "<b>从清晰的意图开始</b>——带验收标准的用户故事。" },
              { en: "<b>Give the right context</b> – @documents, attachments, AGENTS.md, skills.", zh: "<b>提供正确的上下文</b>——@文档、附件、AGENTS.md、Skills。" },
              { en: "<b>Work in small steps</b> – data, then pages, then logic.", zh: "<b>小步快跑</b>——先数据，再页面，再逻辑。" },
              { en: "<b>Review every change</b> – changed list, editors, Errors pane, undo.", zh: "<b>审查每个变更</b>——变更列表、编辑器、Errors 面板、撤销。" },
              { en: "<b>Version control is your safety net</b> – commit before and after big tasks.", zh: "<b>版本控制是安全网</b>——大任务前后都提交。" },
              { en: "<b>Capture team knowledge</b> – turn repeated corrections into skills.", zh: "<b>沉淀团队知识</b>——把反复的纠正变成 Skill。" }
            ]},
            { t: "quiz", q: { en: "A generated microflow references an attribute that does not exist. Where do you see this first?", zh: "生成的微流引用了一个不存在的属性。您最先在哪里看到？" }, options: [
              { en: "Only when the app crashes at runtime", zh: "只有在运行时崩溃时" },
              { en: "Immediately in the Studio Pro Errors pane", zh: "立即出现在 Studio Pro 的 Errors 面板" , correct: true },
              { en: "In the agent's chat history", zh: "在智能体的聊天记录中" }
            ], explain: { en: "Studio Pro's consistency checking applies to every document, whether created by you or by an agent.", zh: "Studio Pro 的一致性检查适用于所有文档，无论是您还是智能体创建的。" } }
          ]
        }
      ]
    },

    /* ───────────────────── BUILD PART 1 ───────────────────── */
    {
      name: { en: "Build – Part 1 · Define & Generate", zh: "构建 1 · 定义与生成" },
      lessons: [
        {
          id: "create", minutes: 12,
          title: { en: "Create the app and give the agent context", zh: "创建应用并为智能体提供上下文" },
          blocks: [
            { t: "p", en: "Agents are only as good as the intent and context you give them. Before generating anything we create the app, load the user stories, and install Lato's <b>agent instructions</b> and <b>skills</b>.", zh: "智能体的产出质量取决于您提供的意图和上下文。生成任何内容之前，我们先创建应用、导入用户故事，并安装 Lato 的<b>智能体指令</b>和 <b>Skills</b>。" },
            { t: "h", en: "1 · Create the app", zh: "1 · 创建应用" },
            { t: "steps", items: [
              { en: "Open Studio Pro 11.16 and click <b>Create New App</b>.", zh: "打开 Studio Pro 11.16，点击 <b>Create New App</b>。" },
              { en: "Choose <b>Blank Web App</b>, name it <code>Lato Service Desk</code>, enable online services (Team Server Git) and click <b>Create App</b>.", zh: "选择 <b>Blank Web App</b>，命名为 <code>Lato Service Desk</code>，启用在线服务（Team Server Git），点击 <b>Create App</b>。" },
              { en: "In the App Explorer, right-click the app → <b>Add module…</b> and name it <code>ServiceDesk</code>.", zh: "在 App Explorer 中右键应用 → <b>Add module…</b>，命名为 <code>ServiceDesk</code>。" }
            ]},
            { t: "tip", en: "Alternative: in Mendix Portal use <b>Maia Plan</b> – attach <code>project_context.md</code>, review the generated scope, epics and stories, then click <b>Open in Studio Pro</b>. The facilitator demonstrates this path.", zh: "另一种方式：在 Mendix Portal 中使用 <b>Maia Plan</b>——上传 <code>project_context.md</code>，审查生成的范围、Epic 与用户故事，然后点击 <b>Open in Studio Pro</b>。讲师将演示此路径。" },
            { t: "h", en: "2 · Plan: import the user stories", zh: "2 · 规划：导入用户故事" },
            { t: "steps", items: [
              { en: "In Mendix Portal open your app → <b>Planning</b> → <b>Import Stories</b> and import <code>user_stories.csv</code> (or create stories SD-1 … SD-8 manually).", zh: "在 Mendix Portal 打开应用 → <b>Planning</b> → <b>Import Stories</b>，导入 <code>user_stories.csv</code>（或手动创建 SD-1 … SD-8）。" },
              { en: "Start a sprint with goal <i>Service Desk MVP</i> and move SD-1 to <b>In Progress</b>.", zh: "启动 Sprint，目标为 <i>Service Desk MVP</i>，将 SD-1 移至 <b>In Progress</b>。" }
            ]},
            { t: "h", en: "3 · Give the agent context: AGENTS.md and skills", zh: "3 · 提供上下文：AGENTS.md 与 Skills" },
            { t: "table", head: [{ en: "", zh: "" }, { en: "Agent instructions (AGENTS.md)", zh: "智能体指令 (AGENTS.md)" }, { en: "Agent skills (SKILL.md)", zh: "智能体技能 (SKILL.md)" }], rows: [
              [{ en: "Loaded", zh: "加载方式" }, { en: "Always, in every conversation", zh: "每次对话都确定性加载" }, { en: "On demand, when relevant", zh: "相关时按需加载" }],
              [{ en: "Use for", zh: "用途" }, { en: "Project-wide rules: scope, language, guardrails", zh: "项目级规则：范围、语言、护栏" }, { en: "Situational know-how: naming, microflow patterns, domain rules", zh: "场景化知识：命名、微流模式、业务规则" }],
              [{ en: "Location", zh: "位置" }, "skillssource/AGENTS.md", "skillssource/&lt;skill&gt;/SKILL.md"]
            ]},
            { t: "steps", items: [
              { en: "In Studio Pro choose <b>App → Show App Directory in Explorer</b>.", zh: "在 Studio Pro 中选择 <b>App → Show App Directory in Explorer</b>。" },
              { en: "Copy the <code>skillssource</code> folder from the Starter Kit into the app directory.", zh: "将 Starter Kit 中的 <code>skillssource</code> 文件夹复制到应用目录。" },
              { en: "Press <b>F4</b> (Synchronize App Directory). Under <b>App → Maia</b> you now see <i>Agent instructions</i> and three skills.", zh: "按 <b>F4</b>（同步应用目录）。在 <b>App → Maia</b> 下可看到 <i>Agent instructions</i> 与三个 Skill。" },
              { en: "Open the Maia pane (top-right) → <b>Settings → Skills</b> and confirm the skills are listed.", zh: "打开右上角 Maia 面板 → <b>Settings → Skills</b>，确认 Skill 已列出。" }
            ]},
            { t: "note", en: "New or changed instructions take effect when you start a <b>New chat</b>.", zh: "新增或修改的指令需要点击 <b>New chat</b> 开启新会话后生效。" },
            { t: "h", en: "4 · Safety net first", zh: "4 · 先建立安全网" },
            { t: "p", en: "Commit now (<b>Version Control → Commit</b>, message <i>Add agent context</i>). From here on every agent task starts from a clean, recoverable state.", zh: "现在先提交一次（<b>Version Control → Commit</b>，提交信息 <i>Add agent context</i>）。之后每个智能体任务都从一个干净、可回退的状态开始。" }
          ]
        },
        {
          id: "data", minutes: 12,
          title: { en: "Generate the domain model", zh: "生成领域模型" },
          blocks: [
            { t: "p", en: "The domain model is the foundation of every Mendix app. We ask Maia Make to implement story <b>SD-1</b>. Notice how the prompt states the goal, the module, and refers to the skill instead of repeating rules.", zh: "领域模型是每个 Mendix 应用的基础。我们请 Maia Make 实现用户故事 <b>SD-1</b>。注意提示词如何说明目标、指定模块，并引用 Skill 而不是重复规则。" },
            { t: "steps", items: [
              { en: "Open <b>ServiceDesk → Domain model</b>.", zh: "打开 <b>ServiceDesk → Domain model</b>。" },
              { en: "Open the Maia pane, click <b>New chat</b>, and paste the prompt below.", zh: "打开 Maia 面板，点击 <b>New chat</b>，粘贴以下提示词。" }
            ]},
            { t: "prompt", label: "SD-1 · Domain model", en: "Implement user story SD-1 in module ServiceDesk.\nAs a service manager, I want tickets, bikes and technicians stored in the app.\n\nCreate enumerations ENUM_TicketStatus, ENUM_TicketCategory and ENUM_TicketPriority with the values from the lato-service-domain skill.\n\nEntities:\n- ServiceTicket: TicketNumber (AutoNumber), Title (String 200), Description (unlimited String), Category (ENUM_TicketCategory), Priority (ENUM_TicketPriority), Status (ENUM_TicketStatus, default New), ReportedOn (DateTime), ContactName (String), ContactEmail (String), IsUnderWarranty (Boolean), TriageNotes, ResolutionNotes, FeedbackComment (unlimited Strings), SatisfactionRating (Integer)\n- Bike: SerialNumber, ModelName (String), PurchaseDate (DateTime)\n- Technician: Name, Email (String), Specialty (ENUM_TicketCategory), IsAvailable (Boolean, default true)\n\nAssociations: each ServiceTicket belongs to one Bike; each ServiceTicket can be assigned to one Technician.", zh: "在模块 ServiceDesk 中实现用户故事 SD-1。\n作为服务经理，我希望应用中存储工单、自行车和技师的信息。\n\n创建枚举 ENUM_TicketStatus、ENUM_TicketCategory 和 ENUM_TicketPriority，取值参考 lato-service-domain skill。\n\n实体：\n- ServiceTicket：TicketNumber（AutoNumber）、Title（String 200）、Description（无限长 String）、Category（ENUM_TicketCategory）、Priority（ENUM_TicketPriority）、Status（ENUM_TicketStatus，默认 New）、ReportedOn（DateTime）、ContactName（String）、ContactEmail（String）、IsUnderWarranty（Boolean）、TriageNotes、ResolutionNotes、FeedbackComment（无限长 String）、SatisfactionRating（Integer）\n- Bike：SerialNumber、ModelName（String）、PurchaseDate（DateTime）\n- Technician：Name、Email（String）、Specialty（ENUM_TicketCategory）、IsAvailable（Boolean，默认 true）\n\n关联：每个 ServiceTicket 属于一辆 Bike；每个 ServiceTicket 可分配给一位 Technician。" },
            { t: "note", en: "Maia may ask a <b>clarifying question</b> (e.g. about delete behaviour). Answer it – that is the agent doing its job.", zh: "Maia 可能会提出<b>澄清问题</b>（例如删除行为）。请回答——这正是智能体在尽职。" },
            { t: "h", en: "Review the change", zh: "审查变更" },
            { t: "check", items: [
              { en: "The <b>changed list</b> above the chat shows the domain model and three enumerations – open each one.", zh: "聊天框上方的<b>变更列表</b>显示领域模型和三个枚举——逐一打开。" },
              { en: "Names follow the conventions skill (<code>ENUM_</code> prefix, <code>Is</code> booleans, <code>…On</code> dates).", zh: "命名符合规范 Skill（<code>ENUM_</code> 前缀、<code>Is</code> 布尔、<code>…On</code> 日期）。" },
              { en: "Association multiplicity: many tickets → one bike / one technician.", zh: "关联多重性：多张工单 → 一辆车 / 一位技师。" },
              { en: "The <b>Errors</b> pane shows 0 errors.", zh: "<b>Errors</b> 面板显示 0 个错误。" }
            ]},
            { t: "p", en: "Something not right? Just say it: <i>\"Rename ContactEmail to OwnerEmail\"</i>, or click <b>Undo</b> on a document in the changed list and refine your prompt.", zh: "有不满意的地方？直接说：<i>\"Rename ContactEmail to OwnerEmail\"</i>，或在变更列表中对某个文档点击<b>撤销</b>后改进提示词。" },
            { t: "tip", en: "Ask Maia to explain its own work: <i>\"Explain the domain model you just created and why you chose these delete behaviours.\"</i>", zh: "让 Maia 解释它的成果：<i>\"Explain the domain model you just created and why you chose these delete behaviours.\"</i>" }
          ]
        },
        {
          id: "pages", minutes: 12,
          title: { en: "Generate pages, navigation and test data", zh: "生成页面、导航与测试数据" },
          blocks: [
            { t: "p", en: "Next we implement <b>SD-2</b> and <b>SD-3</b>: pages to raise and manage tickets, a home page, navigation, and some test data so we can try it out.", zh: "接下来实现 <b>SD-2</b> 与 <b>SD-3</b>：报修与管理工单的页面、首页、导航，以及用于试用的测试数据。" },
            { t: "prompt", label: "SD-2 / SD-3 · Pages", en: "Implement user stories SD-2 and SD-3 in module ServiceDesk.\n\n1. Create overview and NewEdit pages for ServiceTicket, Bike and Technician.\n2. On ServiceTicket_NewEdit the owner enters Title, Description, Bike (drop-down showing SerialNumber), ContactName and ContactEmail. Category, Priority, Status, IsUnderWarranty and TriageNotes are read-only.\n3. Build the Home page: a header \"Lato Service Desk\" and three cards – \"Raise a ticket\" (creates a ServiceTicket with ReportedOn = now and opens ServiceTicket_NewEdit), \"All tickets\" (ServiceTicket_Overview) and \"Technicians\" (Technician_Overview).\n4. Add Tickets, Bikes and Technicians to the navigation menu.", zh: "在模块 ServiceDesk 中实现用户故事 SD-2 和 SD-3。\n\n1. 为 ServiceTicket、Bike 和 Technician 创建概览页面（Overview）和新建/编辑页面（NewEdit）。\n2. 在 ServiceTicket_NewEdit 页面上，车主填写 Title、Description、Bike（下拉框显示 SerialNumber）、ContactName 和 ContactEmail。Category、Priority、Status、IsUnderWarranty 和 TriageNotes 为只读。\n3. 构建首页（Home）：标题为 \"Lato Service Desk\"，包含三张卡片——\"Raise a ticket\"（创建一个 ReportedOn = 当前时间的 ServiceTicket 并打开 ServiceTicket_NewEdit）、\"All tickets\"（打开 ServiceTicket_Overview）和 \"Technicians\"（打开 Technician_Overview）。\n4. 在导航菜单中添加 Tickets、Bikes 和 Technicians。" },
            { t: "prompt", label: "Test data", en: "Create a microflow ACT_TestData_Create in ServiceDesk that creates 5 Lato e-bikes (realistic serial numbers, model names like \"Lato Urban E1\", purchase dates between 6 months and 4 years ago) and 6 technicians covering every category, but only when no bikes exist yet. Add it to the navigation menu as \"Create test data\".", zh: "在 ServiceDesk 中创建一个微流 ACT_TestData_Create，用于创建 5 辆 Lato 电动自行车（真实感的序列号、类似 \"Lato Urban E1\" 的车型名称、购买日期在 6 个月到 4 年前之间）以及 6 位覆盖所有类别的技师，但仅在尚无任何 Bike 数据时执行。将其以 \"Create test data\" 的名称添加到导航菜单。" },
            { t: "h", en: "Run the app – with Maia", zh: "运行应用——交给 Maia" },
            { t: "prompt", label: "Run", en: "Run the app and tell me the URL when it is ready. If it fails to start, read the logs and explain the problem.", zh: "运行应用，就绪后告诉我访问地址。如果启动失败，请阅读日志并解释问题原因。" },
            { t: "steps", items: [
              { en: "Open the app in the browser, click <b>Create test data</b>, then <b>Raise a ticket</b>.", zh: "在浏览器中打开应用，点击 <b>Create test data</b>，再点击 <b>Raise a ticket</b>。" },
              { en: "Compare the result with the acceptance criteria of SD-2 and SD-3.", zh: "对照 SD-2、SD-3 的验收标准检查结果。" }
            ]},
            { t: "tip", en: "Want a different look? Attach a screenshot or a sketch (max 512 KB) and ask: <i>\"Make the home page look like this image.\"</i> Maia uses the structure of the image, not its colours.", zh: "想换个外观？附上截图或草图（最大 512 KB）并说：<i>\"Make the home page look like this image.\"</i> Maia 参考图片结构，而非配色。" },
            { t: "note", en: "Review pages in the page editor just like your own work: data sources, read-only fields, button actions.", zh: "像审查自己的作品一样在页面编辑器中审查页面：数据源、只读字段、按钮动作。" }
          ]
        },
        {
          id: "logic", minutes: 14,
          title: { en: "Generate logic: validation and triage", zh: "生成逻辑：校验与分诊" },
          blocks: [
            { t: "p", en: "Now the interesting part: business logic. We implement <b>SD-4</b> (validation) and <b>SD-5</b> (automatic triage). The rules are in the <code>lato-service-domain</code> skill and the structure in <code>lato-microflow-patterns</code> – so the prompt stays short.", zh: "现在进入关键部分：业务逻辑。我们实现 <b>SD-4</b>（校验）与 <b>SD-5</b>（自动分诊）。规则写在 <code>lato-service-domain</code> Skill 中，结构写在 <code>lato-microflow-patterns</code> 中——因此提示词可以很简短。" },
            { t: "prompt", label: "SD-4 · Validation", en: "Implement user story SD-4: create VAL_ServiceTicket_Submit for ServiceTicket following the lato-microflow-patterns skill. Title, Description and Bike are required and ContactEmail must be a valid e-mail address. Show all validation messages at once.", zh: "实现用户故事 SD-4：按照 lato-microflow-patterns skill 的模式，为 ServiceTicket 创建 VAL_ServiceTicket_Submit。Title、Description 和 Bike 为必填项，ContactEmail 必须是合法的邮箱地址。一次性显示所有校验信息。" },
            { t: "prompt", label: "SD-5 · Triage + submit", en: "Implement user story SD-5.\n1. Create SUB_ServiceTicket_Triage that sets Category and Priority using the triage rules in the lato-service-domain skill, sets IsUnderWarranty from the bike's PurchaseDate, writes a short TriageNotes text explaining the decision and sets Status to Triaged. Do not commit.\n2. Create ACT_ServiceTicket_Submit following the action pattern: validate, triage, commit, close page, show \"Thank you – your ticket has been received.\"\n3. Use ACT_ServiceTicket_Submit as the action of the Save button on ServiceTicket_NewEdit and rename the button to Submit.", zh: "实现用户故事 SD-5。\n1. 创建 SUB_ServiceTicket_Triage：依据 lato-service-domain skill 中的分诊规则设置 Category 和 Priority，根据车辆的 PurchaseDate 设置 IsUnderWarranty，写入一段简短的 TriageNotes 说明判断依据，并将 Status 设为 Triaged。不要提交（commit）。\n2. 按照 action 模式创建 ACT_ServiceTicket_Submit：校验（validate）→ 分诊（triage）→ 提交（commit）→ 关闭页面 → 显示 \"Thank you – your ticket has been received.\"\n3. 将 ACT_ServiceTicket_Submit 设为 ServiceTicket_NewEdit 页面上 Save 按钮的动作，并把按钮重命名为 Submit。" },
            { t: "h", en: "Review the microflows", zh: "审查微流" },
            { t: "check", items: [
              { en: "Open each microflow from the changed list – is it readable? One rule per decision?", zh: "从变更列表打开每个微流——是否易读？每个判断只有一条规则？", en2: "" },
              { en: "Is the keyword order right? <i>smoke / fire / overheat</i> must win over <i>battery</i>.", zh: "关键词顺序正确吗？<i>smoke / fire / overheat</i> 必须优先于 <i>battery</i>。" },
              { en: "Only <code>ACT_</code> commits; <code>SUB_</code> does not.", zh: "只有 <code>ACT_</code> 提交；<code>SUB_</code> 不提交。" },
              { en: "Right-click a microflow → <b>Maia Explain</b> and compare the explanation with the story.", zh: "右键微流 → <b>Maia Explain</b>，将解释与用户故事比对。" }
            ]},
            { t: "h", en: "Let the agent test it", zh: "让智能体来测试" },
            { t: "prompt", label: "UI test", en: "Restart the app and test it in the browser: create test data, then raise a ticket with title \"Battery smells of smoke\" and a valid e-mail, and a second ticket with an empty title. Report whether the first ticket became Critical / Battery / Triaged and whether the second one showed validation messages.", zh: "重启应用并在浏览器中进行测试：先创建测试数据，然后提交一张标题为 \"Battery smells of smoke\"、邮箱有效的工单，再提交第二张标题为空的工单。请报告第一张工单是否变为 Critical / Battery / Triaged，以及第二张工单是否显示了校验信息。" },
            { t: "note", en: "UI testing runs in Chrome or Edge. Maia asks for <b>tool permission</b> the first time – allow it for this session.", zh: "UI 测试在 Chrome 或 Edge 中运行。Maia 首次会请求<b>工具权限</b>——选择允许本次会话即可。" },
            { t: "tip", en: "Maia unsure about a consistency error? Right-click it in the Errors pane → <b>Explain</b> or <b>Resolve</b> with Maia.", zh: "遇到一致性错误？在 Errors 面板右键 → 让 Maia <b>Explain</b> 或 <b>Resolve</b>。" }
          ]
        },
        {
          id: "review", minutes: 10,
          title: { en: "Review quality and commit", zh: "质量审查与提交" },
          blocks: [
            { t: "p", en: "Agents can make mistakes – you own the quality. Before we move on we run the same quality gates we would use for hand-built work.", zh: "智能体也会犯错——质量由您负责。继续之前，我们执行与手工开发完全相同的质量关卡。" },
            { t: "steps", items: [
              { en: "Open <b>View → Best Practice Recommender</b> and run it. Fix or ask Maia to fix the findings in ServiceDesk.", zh: "打开 <b>View → Best Practice Recommender</b> 并运行。修复 ServiceDesk 中的问题，或让 Maia 修复。" },
              { en: "Open <b>Version Control → Commit</b>. The <b>Changes</b> pane shows what Maia changed in each document.", zh: "打开 <b>Version Control → Commit</b>。<b>Changes</b> 面板会显示 Maia 在每个文档中的修改。" },
              { en: "Commit with message <i>SD-1..SD-5 Ticket intake and triage</i>, link stories SD-1 … SD-5 and click <b>Commit and Push</b>.", zh: "提交信息填写 <i>SD-1..SD-5 Ticket intake and triage</i>，关联故事 SD-1 … SD-5，点击 <b>Commit and Push</b>。" }
            ]},
            { t: "h", en: "Agent review checklist", zh: "智能体变更审查清单" },
            { t: "check", items: [
              { en: "Every changed document opened and understood", zh: "每个变更文档都已打开并理解" },
              { en: "0 errors, warnings reviewed", zh: "0 个错误，警告已审阅" },
              { en: "Acceptance criteria tested in the running app", zh: "在运行中的应用里验证了验收标准" },
              { en: "Best Practice Recommender clean", zh: "Best Practice Recommender 无问题" },
              { en: "Committed with story references", zh: "已提交并关联用户故事" }
            ]},
            { t: "p", en: "🎉 You have a working, triaging Service Desk prototype – after about an hour.", zh: "🎉 大约一个小时，您就拥有了一个可运行、可自动分诊的 Service Desk 原型。" }
          ]
        }
      ]
    },

    /* ───────────────────── BUILD PART 2 ───────────────────── */
    {
      name: { en: "Build – Part 2 · Process & Security", zh: "构建 2 · 流程与安全" },
      lessons: [
        {
          id: "security", minutes: 8,
          title: { en: "Roles and security", zh: "角色与安全" },
          blocks: [
            { t: "p", en: "Workflows assign tasks to users, so we need security and roles first (story <b>SD-6</b>). Since Studio Pro 11.15 Maia can configure security for you.", zh: "工作流会把任务分配给用户，因此需要先启用安全与角色（用户故事 <b>SD-6</b>）。自 Studio Pro 11.15 起，Maia 可以为您配置安全。" },
            { t: "warn", en: "Our AGENTS.md says the agent must not change security unless asked. This prompt explicitly asks – guardrails work both ways.", zh: "我们的 AGENTS.md 规定未经要求不得修改安全设置。这条提示词就是明确的要求——护栏既能约束也能放行。" },
            { t: "prompt", label: "SD-6 · Security", en: "Implement user story SD-6. Set app security to Prototype/demo. In module ServiceDesk create module roles BikeOwner, Technician and ServiceManager and matching user roles. Give all three roles access to the Home page, ServiceTicket pages and ACT_ServiceTicket_Submit. Give ServiceManager access to the Bike and Technician pages and ACT_TestData_Create. Create demo users demo_owner, demo_technician and demo_manager.", zh: "实现用户故事 SD-6。将应用安全级别设置为 Prototype/demo。在模块 ServiceDesk 中创建模块角色 BikeOwner、Technician 和 ServiceManager，并创建对应的用户角色。让这三个角色都能访问 Home 页面、ServiceTicket 相关页面和 ACT_ServiceTicket_Submit。让 ServiceManager 还能访问 Bike 和 Technician 页面以及 ACT_TestData_Create。创建演示用户 demo_owner、demo_technician 和 demo_manager。" },
            { t: "check", items: [
              { en: "<b>App → Security</b>: level Prototype/demo, three user roles, demo users.", zh: "<b>App → Security</b>：级别 Prototype/demo，三个用户角色，演示用户。" },
              { en: "Module security: page and microflow access match the prompt.", zh: "模块安全：页面与微流访问权限与提示词一致。" },
              { en: "Run the app and switch users with the <b>user selector</b>.", zh: "运行应用，使用 <b>user selector</b> 切换用户。" }
            ]},
            { t: "tip", en: "Production-level security with entity access rules (e.g. owners see only their own tickets) is a Feeling Brave challenge.", zh: "带实体访问规则的生产级安全（例如车主只能看到自己的工单）是勇者挑战之一。" }
          ]
        },
        {
          id: "workflow", minutes: 17,
          title: { en: "Generate the dispatch workflow", zh: "生成派工审批工作流" },
          blocks: [
            { t: "p", en: "Story <b>SD-7</b> is a real business process with an automated decision and human tasks. Maia Make generates Mendix workflows from text – or from a BPMN picture.", zh: "用户故事 <b>SD-7</b> 是一个真实的业务流程，包含自动判断和人工任务。Maia Make 可以根据文字——或 BPMN 图片——生成 Mendix 工作流。" },
            { t: "flow", items: [
              { en: "Start", zh: "开始" }, { en: "Priority = Critical?", zh: "优先级 = 紧急？" }, { en: "Approve dispatch<br><small>ServiceManager</small>", zh: "审批派工<br><small>服务经理</small>" }, { en: "Repair bike<br><small>Technician</small>", zh: "维修车辆<br><small>技师</small>" }, { en: "Resolved", zh: "已解决" }
            ]},
            { t: "prompt", label: "SD-7 · Workflow", en: "Implement user story SD-7 in module ServiceDesk.\nCreate workflow TechnicianDispatch with ServiceTicket as context:\n1. Decision \"Is critical?\" on Priority = Critical.\n2. If critical: user task \"Approve dispatch\" for users with role ServiceManager, outcomes Approve and Reject. Reject sets Status to Rejected and ends the workflow.\n3. Then (and for non-critical tickets): call a microflow that sets Status to Assigned and assigns an available Technician whose Specialty matches the Category (commit).\n4. User task \"Repair bike\" for users with role Technician, outcome Resolved. The task page lets the technician enter ResolutionNotes.\n5. Call a microflow that sets Status to Resolved and commits.\nGenerate task pages for both user tasks and start TechnicianDispatch at the end of ACT_ServiceTicket_Submit. Add the Workflow task inbox to the navigation.", zh: "在模块 ServiceDesk 中实现用户故事 SD-7。\n创建以 ServiceTicket 为上下文的工作流 TechnicianDispatch：\n1. 判断节点 \"Is critical?\"：判断 Priority = Critical。\n2. 如果紧急：创建用户任务 \"Approve dispatch\"，分配给拥有 ServiceManager 角色的用户，结果分支为 Approve 和 Reject。选择 Reject 时将 Status 设为 Rejected 并结束工作流。\n3. 然后（非紧急工单也走此分支）：调用一个微流，将 Status 设为 Assigned，并分配一位 Specialty 与 Category 匹配的空闲 Technician（提交）。\n4. 用户任务 \"Repair bike\"，分配给拥有 Technician 角色的用户，结果为 Resolved。任务页面让技师填写 ResolutionNotes。\n5. 调用一个微流，将 Status 设为 Resolved 并提交。\n为两个用户任务都生成任务页面，并在 ACT_ServiceTicket_Submit 的末尾启动 TechnicianDispatch。将工作流任务收件箱（Workflow task inbox）添加到导航中。" },
            { t: "note", en: "Prefer drawing? Attach a BPMN image and write <i>\"Generate a workflow based on this BPMN diagram, but…\"</i>.", zh: "更喜欢画图？附上 BPMN 图片并写 <i>\"Generate a workflow based on this BPMN diagram, but…\"</i>。" },
            { t: "h", en: "Review and test end to end", zh: "审查并端到端测试" },
            { t: "steps", items: [
              { en: "Open the workflow editor – check decision, task targeting (XPath on user role), outcomes and the jump/flow for non-critical tickets.", zh: "打开工作流编辑器——检查判断、任务指派（基于用户角色的 XPath）、结果分支以及非紧急工单的流向。" },
              { en: "If the workflow needs app settings (e.g. <b>Workflow user entity</b>), ask Maia: <i>\"Fix the workflow-related errors in the Errors pane.\"</i>", zh: "如果工作流需要应用设置（例如 <b>Workflow user entity</b>），请让 Maia：<i>\"Fix the workflow-related errors in the Errors pane.\"</i>" },
              { en: "Run the app. As <b>demo_owner</b> raise a ticket \"Battery overheats\". As <b>demo_manager</b> approve it in the task inbox. As <b>demo_technician</b> resolve it.", zh: "运行应用。以 <b>demo_owner</b> 提交工单 \"Battery overheats\"；以 <b>demo_manager</b> 在任务收件箱中审批；以 <b>demo_technician</b> 完成维修。" },
              { en: "Commit: <i>SD-6, SD-7 Security and dispatch workflow</i>.", zh: "提交：<i>SD-6, SD-7 Security and dispatch workflow</i>。" }
            ]},
            { t: "tip", en: "Use the <b>Workflow Recommender</b> inside the workflow editor for small edits – it is often faster than a chat.", zh: "在工作流编辑器中做小改动时使用 <b>Workflow Recommender</b>——通常比对话更快。" }
          ]
        }
      ]
    },

    /* ───────────────────── BUILD PART 3 ───────────────────── */
    {
      name: { en: "Build – Part 3 · Bring Your Own Agent", zh: "构建 3 · 自带智能体" },
      lessons: [
        {
          id: "mcp", minutes: 8,
          title: { en: "Connect your own agent to Studio Pro", zh: "将自带智能体接入 Studio Pro" },
          blocks: [
            { t: "p", en: "Many teams already use an AI coding assistant for code, docs and tickets. The <b>Studio Pro MCP Server</b> (11.10+) lets that same agent work on your Mendix app using Maia's capabilities. Changes appear in Studio Pro in real time; tokens are billed by <b>your</b> LLM provider.", zh: "许多团队已经在用 AI 编码助手处理代码、文档和工单。<b>Studio Pro MCP Server</b>（11.10+）让同一个智能体借助 Maia 的能力修改您的 Mendix 应用。变更实时显示在 Studio Pro 中；Token 由<b>您自己</b>的 LLM 提供商计费。" },
            { t: "flow", items: [
              { en: "Your agent<br><small>Copilot / Claude Code</small>", zh: "您的智能体<br><small>Copilot / Claude Code</small>" }, { en: "Your LLM", zh: "您的 LLM" }, { en: "Studio Pro MCP Server<br><small>localhost</small>", zh: "Studio Pro MCP Server<br><small>本机</small>" }, { en: "Maia capabilities", zh: "Maia 能力" }, { en: "Your app model", zh: "您的应用模型" }
            ]},
            { t: "h", en: "1 · Enable the MCP server", zh: "1 · 启用 MCP Server" },
            { t: "steps", items: [
              { en: "Studio Pro → <b>Preferences → AI → MCP Server</b> → check <b>Enable MCP server</b>. Note the <b>port</b>.", zh: "Studio Pro → <b>Preferences → AI → MCP Server</b> → 勾选 <b>Enable MCP server</b>，记下<b>端口</b>。" }
            ]},
            { t: "h", en: "2 · Connect your client (Streamable HTTP)", zh: "2 · 连接客户端（Streamable HTTP）" },
            { t: "code", lang: "VS Code · .vscode/mcp.json", text: "{\n  \"servers\": {\n    \"mendix-studio-pro\": {\n      \"type\": \"http\",\n      \"url\": \"http://localhost:<port>/mcp\"\n    }\n  }\n}" },
            { t: "code", lang: "Claude Code", text: "claude mcp add --transport http mendix-studio-pro http://localhost:<port>/mcp" },
            { t: "steps", items: [
              { en: "Start the server in your client and open the tool list – you see tools such as <code>list_modules</code>, <code>ped_read_document</code>, <code>ped_update_document</code>, <code>pg_patch_page</code>, <code>ped_check_errors</code>, <code>mendix_app</code>, <code>vc_commit</code>…", zh: "在客户端中启动服务器并查看工具列表——可以看到 <code>list_modules</code>、<code>ped_read_document</code>、<code>ped_update_document</code>、<code>pg_patch_page</code>、<code>ped_check_errors</code>、<code>mendix_app</code>、<code>vc_commit</code> 等工具。" },
              { en: "Smoke test: ask <i>\"List the modules of the open Mendix app and summarise the ServiceDesk domain model.\"</i>", zh: "冒烟测试：提问 <i>\"List the modules of the open Mendix app and summarise the ServiceDesk domain model.\"</i>" }
            ]},
            { t: "note", en: "The MCP server runs locally – no Studio Pro sign-in needed. Your external agent also reads <code>skillssource/AGENTS.md</code> and the skills, so it follows the same Lato conventions as Maia.", zh: "MCP Server 在本机运行——无需登录 Studio Pro。外部智能体同样会读取 <code>skillssource/AGENTS.md</code> 与 Skills，因此遵循与 Maia 相同的 Lato 规范。" }
          ]
        },
        {
          id: "byo", minutes: 12,
          title: { en: "Implement a story with your own agent", zh: "用自带智能体实现用户故事" },
          blocks: [
            { t: "p", en: "Story <b>SD-8</b>: after the repair the bike owner rates the service. This time the whole story goes to your external agent.", zh: "用户故事 <b>SD-8</b>：维修完成后车主为服务评分。这一次，整个故事交给您的外部智能体完成。" },
            { t: "prompt", label: "SD-8 · External agent", en: "You are working on the open Mendix app through the Studio Pro MCP server. First read skillssource/AGENTS.md and the skills in skillssource.\n\nImplement user story SD-8 in module ServiceDesk: \"As a bike owner, I want to rate the repair after it is resolved, so that Lato can improve its service.\"\nAcceptance criteria: resolved tickets show a \"Give feedback\" button to the owner; a popup page lets the owner enter SatisfactionRating (1-5) and FeedbackComment; saving validates the rating range, sets Status to Closed and commits.\n\nState your plan first. After the changes, check for consistency errors and fix the ones you caused. Do not commit.", zh: "你正通过 Studio Pro MCP server 在当前打开的 Mendix 应用上工作。请先阅读 skillssource/AGENTS.md 以及 skillssource 中的各个 skill。\n\n在模块 ServiceDesk 中实现用户故事 SD-8：\"作为车主，我希望在工单解决后对维修进行评分，以便 Lato 改进服务。\"\n验收标准：已解决（resolved）的工单向车主显示 \"Give feedback\" 按钮；弹出页面让车主填写 SatisfactionRating（1-5）和 FeedbackComment；保存时校验评分范围，将 Status 设为 Closed 并提交。\n\n请先说明你的计划。完成修改后，检查一致性错误，并修复由你引起的问题。不要提交（commit）。" },
            { t: "check", items: [
              { en: "Watch Studio Pro: new documents appear live in the App Explorer.", zh: "观察 Studio Pro：新文档实时出现在 App Explorer 中。" },
              { en: "Review in the editors and Errors pane – exactly as with Maia.", zh: "在编辑器与 Errors 面板中审查——与审查 Maia 的变更完全一样。" },
              { en: "Did the agent respect the naming skill (<code>VAL_</code>, <code>ACT_</code>)?", zh: "智能体是否遵守了命名 Skill（<code>VAL_</code>、<code>ACT_</code>）？" },
              { en: "Run the app: as demo_owner give feedback on the ticket you resolved earlier.", zh: "运行应用：以 demo_owner 身份对之前解决的工单进行评价。" }
            ]},
            { t: "tip", en: "Combine sources: with the <b>Maia Plan MCP server</b> (PAT scope <code>mx:plan:v1:read</code>) your agent can fetch the story itself – <i>\"Get story SD-8 from the plan and implement it.\"</i>", zh: "组合多个来源：接入 <b>Maia Plan MCP Server</b>（PAT 权限 <code>mx:plan:v1:read</code>）后，智能体可自行获取故事——<i>\"Get story SD-8 from the plan and implement it.\"</i>" }
          ]
        },
        {
          id: "knowledge", minutes: 5,
          title: { en: "Capture team knowledge and ship", zh: "沉淀团队知识并交付" },
          blocks: [
            { t: "p", en: "Did you correct the agent more than once for the same reason? Turn that correction into a skill so every agent – Maia or external – gets it right next time.", zh: "您是否因同一原因多次纠正智能体？把这个纠正变成 Skill，让每一个智能体——Maia 或外部智能体——下次都做对。" },
            { t: "prompt", label: "Create a skill (Maia, 11.15+)", en: "Create a project-level skill named lato-feedback-pattern that captures how we implemented the feedback popup in this session: popup page layout, rating validation 1-5, and closing the ticket. Keep it short.", zh: "创建一个名为 lato-feedback-pattern 的项目级 skill，记录本次会话中我们实现反馈弹窗的方式：弹窗页面布局、1-5 分的评分校验，以及关闭工单的逻辑。内容保持简短。" },
            { t: "steps", items: [
              { en: "Check the new skill under <b>App → Maia → skills</b> – it lives in <code>skillssource</code> and is versioned with the app.", zh: "在 <b>App → Maia → skills</b> 下查看新 Skill——它存放在 <code>skillssource</code> 中，随应用一起纳入版本控制。" },
              { en: "Run <b>Best Practice Recommender</b> one last time.", zh: "最后再运行一次 <b>Best Practice Recommender</b>。" },
              { en: "Commit and push: <i>SD-8 Repair feedback + feedback skill</i>. Move SD-1…SD-8 to <b>Done</b>.", zh: "提交并推送：<i>SD-8 Repair feedback + feedback skill</i>。将 SD-1…SD-8 移至 <b>Done</b>。" },
              { en: "Optional: deploy to the <b>Mendix Free Cloud</b> from Studio Pro (<b>Publish</b>) and share the URL with Guido.", zh: "可选：在 Studio Pro 中点击 <b>Publish</b> 部署到 <b>Mendix Free Cloud</b>，并把链接分享给 Guido。" }
            ]},
            { t: "p", en: "🏁 Congratulations – Lato's Service Desk is live, built by agents, governed by you.", zh: "🏁 恭喜——Lato 的 Service Desk 已上线：由智能体构建，由您治理。" }
          ]
        }
      ]
    },

    /* ───────────────────── FEELING BRAVE ───────────────────── */
    {
      name: { en: "Feeling Brave", zh: "勇者挑战" },
      lessons: [
        {
          id: "brave", minutes: 0,
          title: { en: "Finished – or not?", zh: "完成了吗？" },
          blocks: [
            { t: "p", en: "These challenges are optional and can be done in any order, with Maia Make or your own agent. Each one comes with a starting prompt – refine it as you go.", zh: "以下挑战均为可选，顺序不限，可使用 Maia Make 或自带智能体。每个挑战都提供一条起始提示词——请边做边完善。" },
            { t: "accordion", items: [
              { title: { en: "1 · Real AI triage with an LLM (SD-10)", zh: "1 · 使用 LLM 的真正 AI 分诊 (SD-10)" },
                en: "Install <b>GenAI Commons</b>, <b>Mendix Cloud GenAI Connector</b> (or OpenAI / Amazon Bedrock connector) from the Marketplace – Maia can do this with its Marketplace tools.", zh: "从 Marketplace 安装 <b>GenAI Commons</b>、<b>Mendix Cloud GenAI Connector</b>（或 OpenAI / Amazon Bedrock 连接器）——Maia 可通过 Marketplace 工具完成安装。",
                prompt: { en: "Implement user story SD-10: extend SUB_ServiceTicket_Triage so it first asks an LLM (via GenAI Commons) to return JSON with category, priority and first-aid advice for the owner. Store the advice in TriageNotes. If the call fails or returns an unknown value, fall back to the keyword rules.", zh: "实现用户故事 SD-10：扩展 SUB_ServiceTicket_Triage，先通过 GenAI Commons 向 LLM 请求一个包含 category、priority 和给车主的应急建议（first-aid advice）的 JSON。将建议内容存入 TriageNotes。如果调用失败或返回未知值，则回退使用关键词规则。" } },
              { title: { en: "2 · Production security", zh: "2 · 生产级安全" },
                en: "Owners must only see their own tickets; technicians only tickets assigned to them.", zh: "车主只能看到自己的工单；技师只能看到分配给自己的工单。",
                prompt: { en: "Switch app security to Production. Add entity access rules in ServiceDesk so BikeOwner only reads/writes ServiceTickets they created, Technician only sees tickets assigned to the Technician linked to their account, and ServiceManager sees everything. Explain each rule.", zh: "将应用安全级别切换为 Production。在 ServiceDesk 中添加实体访问规则：BikeOwner 只能读写自己创建的 ServiceTicket；Technician 只能看到分配给自己账号关联的 Technician 的工单；ServiceManager 可以看到全部数据。请解释每条规则。" } },
              { title: { en: "3 · Integrate a REST API", zh: "3 · 集成 REST API" },
                en: "Use Maia's JSON structure and import mapping support (11.16) plus Web Fetch.", zh: "使用 Maia 的 JSON 结构与导入映射能力（11.16）及 Web Fetch。",
                prompt: { en: "Fetch https://petstore3.swagger.io/api/v3/openapi.json as an example API, create a JSON structure and import mapping for one response, and a microflow that calls it with error handling and logging.", zh: "以 https://petstore3.swagger.io/api/v3/openapi.json 作为示例 API 进行抓取，为其中一个响应创建 JSON 结构和导入映射，并创建一个调用该接口的微流，包含错误处理和日志记录。" } },
              { title: { en: "4 · Service dashboard (SD-9)", zh: "4 · 服务看板 (SD-9)" },
                en: "Practise OQL and view entities.", zh: "练习 OQL 与视图实体。",
                prompt: { en: "Implement user story SD-9: create a view entity with ticket counts per Status and Priority using OQL, and a ServiceDashboard page for ServiceManager showing these counts and the average SatisfactionRating.", zh: "实现用户故事 SD-9：使用 OQL 创建一个视图实体（view entity），统计按 Status 和 Priority 分组的工单数量；并为 ServiceManager 创建一个 ServiceDashboard 页面，展示这些统计数据以及 SatisfactionRating 的平均值。" } },
              { title: { en: "5 · 中文 / multi-language", zh: "5 · 多语言（中文）" },
                en: "Add Chinese as a language and translate all texts with Maia.", zh: "添加中文语言并用 Maia 翻译所有文本。",
                prompt: { en: "Add Chinese (zh_CN) as a language and translate all texts in the ServiceDesk module and navigation to Chinese.", zh: "添加中文（zh_CN）作为语言，并将 ServiceDesk 模块及导航中的所有文本翻译为中文。" } },
              { title: { en: "6 · Lato look & feel", zh: "6 · Lato 视觉风格" },
                en: "Maia can change theme variables and custom styles (11.12+).", zh: "Maia 可修改主题变量与自定义样式（11.12+）。",
                prompt: { en: "Change the theme to Lato's brand: primary colour #0CABF9, dark top bar, rounded cards. Give Critical priority badges a red style across all pages.", zh: "将主题修改为 Lato 的品牌风格：主色调 #0CABF9，深色顶部导航栏，圆角卡片。在所有页面中为 Critical 优先级的徽章统一设置红色样式。" } },
              { title: { en: "7 · Java action", zh: "7 · Java 动作" },
                en: "Since 11.16 Maia can generate Java action documents and source.", zh: "自 11.16 起 Maia 可生成 Java 动作文档与源码。",
                prompt: { en: "Create a Java action JA_GenerateTicketCode that returns a human-friendly ticket code like LATO-2026-000123 from the TicketNumber, and use it in ACT_ServiceTicket_Submit.", zh: "创建一个 Java 动作 JA_GenerateTicketCode，根据 TicketNumber 生成形如 LATO-2026-000123 的易读工单编号，并在 ACT_ServiceTicket_Submit 中使用它。" } }
            ]}
          ]
        }
      ]
    },

    /* ───────────────────── SUMMARY ───────────────────── */
    {
      name: { en: "Summary", zh: "总结" },
      lessons: [
        {
          id: "farewell", minutes: 3,
          title: { en: "Farewell & keepsakes", zh: "结语与资料" },
          blocks: [
            { t: "h", en: "What you experienced", zh: "您体验了什么" },
            { t: "table", head: [{ en: "Lifecycle stage", zh: "生命周期阶段" }, { en: "Agentic capability", zh: "智能体能力" }], rows: [
              [{ en: "Plan", zh: "规划" }, "Maia Plan · user stories · project context"],
              [{ en: "Context", zh: "上下文" }, "AGENTS.md · Agent Skills · @documents · attachments"],
              [{ en: "Build", zh: "构建" }, "Maia Make: domain model, pages, navigation, microflows, workflow, security"],
              [{ en: "Test", zh: "测试" }, "Maia run app · UI testing · Maia Explain"],
              [{ en: "Quality", zh: "质量" }, "Errors pane · Best Practice Recommender · Changes pane · Undo"],
              [{ en: "Open ecosystem", zh: "开放生态" }, "Studio Pro MCP Server (BYO Agent) · Maia MCP Client · Maia Plan MCP · BYO LLM"],
              [{ en: "Ship", zh: "交付" }, "Version control · Free Cloud deployment"]
            ]},
            { t: "h", en: "Keepsakes", zh: "带走的资料" },
            { t: "download", file: "../starter-kit/", en: "Starter Kit – AGENTS.md, skills, user stories, project context", zh: "Starter Kit——AGENTS.md、Skills、用户故事、项目背景" },
            { t: "download", file: "../instructor/ICX_Prompt_Cheat_Sheet.html", en: "Prompt cheat sheet & instructor guide", zh: "提示词速查表与讲师手册" },
            { t: "download", file: "https://docs.mendix.com/refguide/agentic-development/", en: "Mendix docs – Agentic and Model-Driven Development", zh: "Mendix 文档——智能体与模型驱动开发" },
            { t: "p", en: "Want to continue? Ask your Mendix contact about the next phases – <b>Structure</b> and <b>Scale</b> – and about running agentic development on your own use case.", zh: "想继续深入？请联系您的 Mendix 对接人，了解后续 <b>Structure</b> 与 <b>Scale</b> 阶段，以及在您自己的业务场景中落地 AI 驱动应用开发。" }
          ]
        }
      ]
    }
  ]
};
