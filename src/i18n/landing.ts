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
        body: '告訴 Coordinator 你想做什麼，它會拆成任務、排好順序，再分給 Worker 去做。',
        keys: [['n', '建立 session'], ['Tab', '切換視圖'], ['F', 'Flow 拓撲圖']],
      },
      {
        shot: 'grid',
        alt: 'Grid 視圖，同時顯示四個 session：Coordinator、兩個 Worker 與一個 Reviewer',
        heading: '四個 Agent，一個畫面看完',
        body: 'Grid 把四個 session 放在同一個畫面，不用來回切換，也知道每個 Agent 正在做什麼。',
        keys: [['V', '開啟 Grid'], ['1-4', '選取 session'], ['Enter', '完整對話']],
      },
      {
        shot: 'diff',
        alt: 'Diff 視圖，正在 src/auth.rs 第 13 行輸入審查意見',
        heading: '在哪一行留言，Agent 就改哪一行',
        body: '就像審查同事的程式碼，你的意見會直接送回給寫這段程式碼的 Agent。',
        keys: [['c', '留言'], ['X', '退回區塊'], ['M', '合併']],
      },
      {
        shot: 'quota',
        alt: '額度面板，列出各個 Agent 帳號的剩餘用量',
        heading: '額度用完了，就換人接手',
        body: '每個帳號還剩多少額度，一眼就能看到。快用完時，換另一家 Agent 從同樣的進度接著做。',
        keys: [[':quota', '各帳號用量'], [':handoff', '更換 Agent']],
      },
    ],
    menu: {
      heading: '按下 Space，就知道接下來能按什麼',
      body: '不用背快速鍵，按 Space 就會列出接下來能按的鍵。',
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
      heading: '不用一直盯著終端機',
      items: [
        { heading: '離開了，Agent 還在做', body: '按 q 就能離開，Agent 會在背景繼續工作。' },
        { heading: '手機就是遙控器', body: '不用裝 App，用手機掃描畫面上的 QR Code，就能看進度、回答 Agent 的問題、核准操作，連合併也能直接完成。' },
        { heading: '有風險的事會先問你', body: '遇到強制 push、刪除特殊檔案這類危險操作會問你。' },
        { heading: '多台電腦，一個畫面', body: '把你的電腦串連起來，在同一個畫面看每台的進度，也能把工作分過去做，傳輸全程加密。' },
      ],
    },
    agents: {
      heading: '你慣用的 Agent 都能用',
      body: '常用的 Agent 都有完整整合，進度、提問和核准都在同一個畫面處理，下表是各自額外支援的項目。其他 CLI Agent 也能放進來，照原本的方式使用。',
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
