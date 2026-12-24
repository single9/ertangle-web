export type Locale = 'en' | 'zh-tw';

type Shot = 'tasks' | 'grid' | 'diff' | 'quota';

interface Copy {
  lang: string;
  title: string;
  description: string;
  nav: { docs: string; other: string; otherLang: string };
  hero: { heading: string; lead: string; docs: string; github: string; platforms: string; bridge: string };
  install: { script: string; copy: string; copied: string };
  demo: { heading: string; label: string };
  steps: { shot: Shot; alt: string; heading: string; body: string; keys: [string, string][] }[];
  /** Labels copied from ertangle's own menu (crates/ertangle-tui/src/menu.rs, locales/en.po). `pick` is the key pressed next. */
  menu: { heading: string; body: string; keys: [string, string][]; label: string; panels: { title: string; pick: string; more?: boolean; items: [string, string][] }[] };
  away: { heading: string; items: { heading: string; body: string }[] };
  agents: { heading: string; body: string; agent: string; notes: string; any: string; anyNotes: string; rows: [string, string][] };
  end: { heading: string; docs: string };
  footer: { license: string; inspired: string; sister: string };
}

export const copy: Record<Locale, Copy> = {
  en: {
    lang: 'en',
    title: 'ertangle: run a team of coding agents from one terminal',
    description:
      'Run Claude Code, Codex, Antigravity, OpenCode and Copilot side by side, each in its own Git worktree. Review and merge their work from one terminal.',
    nav: { docs: 'Docs', other: '繁體中文', otherLang: 'zh-TW' },
    hero: {
      heading: 'Run a team of coding agents from one terminal',
      lead: 'Let several agents build the same project at once, sharing the work without getting in each other’s way. Works with Claude Code, Codex, Antigravity, OpenCode and Copilot.',
      docs: 'Get started',
      github: 'View on GitHub',
      platforms: 'Linux and macOS, x86_64 and arm64. MIT licensed.',
      bridge: 'A wormhole with ertangle outside one end and several agents outside the other. The strands that link them wind around each other on the way through.',
    },
    install: { script: 'Script', copy: 'Copy', copied: 'Copied' },
    demo: {
      heading: 'Many agents, many universes',
      label: '43-second film introducing ertangle, with music and English captions',
    },
    steps: [
      {
        shot: 'tasks',
        alt: 'Tasks view with one task in progress, one blocked and two done',
        heading: 'The coordinator plans, workers build',
        body: 'Say what you want built. The coordinator breaks it into tasks, puts them in order and hands them to workers.',
        keys: [['n', 'new session'], ['Tab', 'switch view'], ['F', 'flow graph']],
      },
      {
        shot: 'grid',
        alt: 'Grid view with four sessions side by side: the coordinator, two workers and a reviewer',
        heading: 'Watch four agents at once',
        body: 'Grid puts four sessions on one screen, so you can see what each agent is doing without switching back and forth.',
        keys: [['V', 'open grid'], ['1-4', 'pick a session'], ['Enter', 'full transcript']],
      },
      {
        shot: 'diff',
        alt: 'Diff view with a review comment being typed on line 13 of src/auth.rs',
        heading: 'Comment on a line, the agent fixes it',
        body: 'Review it as you would a colleague’s code. Your comment goes straight back to the agent that wrote it.',
        keys: [['c', 'comment'], ['X', 'discard hunk'], ['M', 'merge']],
      },
      {
        shot: 'quota',
        alt: 'Quota panel listing the remaining usage of each agent account',
        heading: 'Out of quota? Hand the work over',
        body: 'See how much each account has left. When one runs low, another agent picks up right where it stopped.',
        keys: [[':quota', 'usage by account'], [':handoff', 'switch agent']],
      },
    ],
    menu: {
      heading: 'Press Space, see what comes next',
      body: 'No shortcuts to memorize: press Space to see the keys you can press next.',
      keys: [['Space s h', 'hand off to another agent'], ['Space g m', 'merge'], ['Space ?', 'help']],
      label: 'The Space menu, then its session submenu with handoff selected',
      panels: [
        {
          title: 'SPC',
          pick: 's',
          more: true,
          items: [
            ['s', 'session ▸'],
            ['g', 'git / worktree ▸'],
            ['v', 'view ▸'],
            ['m', 'message ▸'],
            ['w', 'Web version (URL & QR Code)'],
            ['?', 'Help (all keys and commands)'],
          ],
        },
        {
          title: 'SPC s · session',
          pick: 'h',
          more: true,
          items: [
            ['n', 'New agent… (pick agent and model)'],
            ['b', 'Launch a multi-agent team playbook'],
            ['h', 'Hand off to another agent (when quota runs out)'],
            ['r', 'Resume an ended session (same conversation)'],
            ['m', 'Switch model (running)'],
            ['q', 'Agent quotas (usage and reset times)'],
          ],
        },
      ],
    },
    away: {
      heading: 'No need to watch the terminal',
      items: [
        { heading: 'Leave, and they keep working', body: 'Press q to leave. Your agents carry on in the background.' },
        { heading: 'Your phone is a remote', body: 'No app to install. Scan the QR code on screen to follow progress, answer questions, approve requests and even merge from your phone.' },
        { heading: 'It asks before the risky things', body: 'You are asked before dangerous steps, like a force push or deleting sensitive files.' },
        { heading: 'Many computers, one view', body: 'Link your computers to follow them all on one screen, or send work over to any of them. Everything between them is encrypted.' },
        { heading: 'Back after a reboot', body: 'Turn on start at boot, and ertangle comes back with your computer (at login on macOS) and picks up the work that was interrupted.' },
        { heading: 'Update without stopping work', body: 'Run ertangle update to get the latest version. Your agents keep working, and you choose when to restart and switch over.' },
      ],
    },
    agents: {
      heading: 'Works with the agents you already use',
      body: 'The agents below are fully integrated, so progress, questions and approvals all show up in one place. The table lists what each one adds. Any other CLI agent can run here too, with its own interface.',
      agent: 'Agent',
      notes: 'Also supports',
      any: 'Any other CLI agent',
      anyNotes: 'Its own interface, inside an ertangle session',
      rows: [
        ['Claude Code', 'Streaming, cost and quota tracking, per-request approvals'],
        ['Antigravity', 'Quota tracking for each group of models'],
        ['OpenCode', 'Tool calls, per-request approvals'],
        ['GitHub Copilot', 'Question forms, session resume'],
        ['Codex', 'Session resume'],
      ],
    },
    end: { heading: 'Install ertangle', docs: 'Read the getting started guide' },
    footer: { license: 'MIT License', inspired: 'Inspired by', sister: 'Sister project' },
  },

  'zh-tw': {
    lang: 'zh-TW',
    title: 'ertangle：在一個終端機裡指揮一整隊 Coding Agent',
    description:
      '讓 Claude Code、Codex、Antigravity、OpenCode 與 Copilot 同時開發同一個專案，各自使用獨立的 Git worktree，並在同一個終端機裡審查與合併。',
    nav: { docs: '文件', other: 'English', otherLang: 'en' },
    hero: {
      heading: '在一個終端機裡，指揮一整隊 Coding Agent',
      lead: '讓多個 Agent 同時開發同一個專案，分工合作又不互相干擾。支援 Claude Code、Codex、Antigravity、OpenCode 與 Copilot。',
      docs: '開始使用',
      github: '前往 GitHub',
      platforms: '支援 Linux 與 macOS (x86_64、arm64)，採用 MIT 授權。',
      bridge: '蟲洞的一端外面是 ertangle，另一端外面是多個 Agent，連接兩端的線在穿過蟲洞時互相糾纏。',
    },
    install: { script: '安裝腳本', copy: '複製', copied: '已複製' },
    demo: {
      heading: '多個 Agent，多個宇宙',
      label: '43 秒的 ertangle 介紹影片，有配樂與英文字幕',
    },
    steps: [
      {
        shot: 'tasks',
        alt: 'Tasks 視圖，一項任務進行中、一項受阻、兩項完成',
        heading: 'Coordinator 規劃，Worker 實作',
        body: '說明你想開發的內容，Coordinator 便會拆分任務、排定順序，並指派給 Worker。',
        keys: [['n', '建立 session'], ['Tab', '切換視圖'], ['F', 'Flow 拓撲圖']],
      },
      {
        shot: 'grid',
        alt: 'Grid 視圖，同時顯示四個 session：Coordinator、兩個 Worker 與一個 Reviewer',
        heading: '四個 Agent，一個畫面',
        body: 'Grid 並排顯示四個 session，無須來回切換，即可掌握每個 Agent 的工作狀況。',
        keys: [['V', '開啟 Grid'], ['1-4', '選取 session'], ['Enter', '完整對話']],
      },
      {
        shot: 'diff',
        alt: 'Diff 視圖，正在 src/auth.rs 第 13 行輸入審查意見',
        heading: '逐行留言，由 Agent 修正',
        body: '如同審查同事的程式碼，你的意見會直接送回撰寫該段程式碼的 Agent。',
        keys: [['c', '留言'], ['X', '退回區塊'], ['M', '合併']],
      },
      {
        shot: 'quota',
        alt: '額度面板，列出各個 Agent 帳號的剩餘用量',
        heading: '額度用盡，由其他 Agent 接手',
        body: '各帳號的剩餘額度一目了然。額度即將用盡時，可由其他 Agent 從目前進度接續工作。',
        keys: [[':quota', '各帳號用量'], [':handoff', '更換 Agent']],
      },
    ],
    menu: {
      heading: '按下 Space，查看可用按鍵',
      body: '無須熟記快速鍵，常用操作皆可由選單逐步找到。',
      keys: [['Space s h', '交接給其他 Agent'], ['Space g m', '合併'], ['Space ?', '說明']],
      label: 'Space 選單，以及選取交接的 session 子選單',
      panels: [
        {
          title: 'SPC',
          pick: 's',
          more: true,
          items: [
            ['s', 'session ▸'],
            ['g', 'git / worktree ▸'],
            ['v', 'view ▸'],
            ['m', 'message ▸'],
            ['w', 'Web 版 (網址與 QR Code)'],
            ['?', '說明 (所有按鍵與命令)'],
          ],
        },
        {
          title: 'SPC s · session',
          pick: 'h',
          more: true,
          items: [
            ['n', '新增 agent… (選 agent 與 model)'],
            ['b', '啟動多 Agent 團隊範本 (playbook)'],
            ['h', '交接給其他 agent (額度用完時)'],
            ['r', '接續已結束的 session (接回原對話)'],
            ['m', '切換 model (執行中)'],
            ['q', '各 agent 額度 (用量與重置時間)'],
          ],
        },
      ],
    },
    away: {
      heading: '無須時刻守在終端機前',
      items: [
        { heading: '離開後，工作持續進行', body: '按 q 即可離開，Agent 會在背景繼續工作。' },
        { heading: '以手機遠端操作', body: '無須安裝 App，以手機掃描畫面上的 QR Code，即可查看進度、回答提問、核准操作，並可直接合併。' },
        { heading: '高風險操作須經你同意', body: '執行強制 push、刪除敏感檔案等危險操作前，會先徵求你的同意。' },
        { heading: '多台電腦，集中管理', body: '串連多台電腦後，可統一查看各台進度，並將工作分派至任一台，傳輸全程加密。' },
        { heading: '重新開機，自動接續', body: '啟用開機自動執行後，ertangle 會隨電腦啟動 (macOS 為登入時)，並接續先前中斷的工作。' },
        { heading: '更新時，工作不中斷', body: '執行 ertangle update 即可安裝最新版本，Agent 會繼續工作，何時重啟並套用新版本由你決定。' },
      ],
    },
    agents: {
      heading: '支援你慣用的 Agent',
      body: '下列 Agent 皆已完整整合，進度、提問與核准均可在同一畫面處理，表中為各自額外支援的項目。其他 CLI Agent 亦可在此執行，並沿用其原有介面。',
      agent: 'Agent',
      notes: '額外支援',
      any: '其他 CLI Agent',
      anyNotes: '沿用它原本的介面',
      rows: [
        ['Claude Code', '即時輸出、費用與額度追蹤、逐項核准'],
        ['Antigravity', '各組模型的額度追蹤'],
        ['OpenCode', '工具呼叫、逐項核准'],
        ['GitHub Copilot', '提問表單、對話接續'],
        ['Codex', '對話接續'],
      ],
    },
    end: { heading: '現在就安裝', docs: '閱讀入門指南' },
    footer: { license: 'MIT 授權', inspired: '靈感來自', sister: '姊妹專案' },
  },
};
