import { useState, useMemo } from 'react'
import { Search, Plus, X, ChevronDown, ChevronUp, Trash2, Sun, Moon, Link, Terminal, MessageSquare, GitBranch } from 'lucide-react'

// ── YOUR TOOLS ─────────────────────────────────────────────────────────────
// Jack adds tools here. Each entry:
// { id, name, type ('Skill'|'MCP'|'Git Repo'), category, desc, link, chatSetup, codeSetup, tags[] }
// AUTO-GENERATED from tools.json by scripts/tools.mjs — edit tools.json, not this block.
const INITIAL_TOOLS = [
  { id: 1, name: "LLM Council", type: "Skill", category: "AI & LLM",
    desc: "Multi-LLM consensus — routes queries across models and synthesises a council answer",
    link: "https://github.com/aiwithremy/claude-skills-llm-council",
    chatSetup: "",
    codeSetup: "npx skills add aiwithremy/claude-skills-llm-council",
    tags: ["llm", "council", "reasoning"] },

  { id: 2, name: "Context Engineering", type: "Skill", category: "AI & LLM",
    desc: "Better agent context management — structuring, pruning, and injecting context",
    link: "https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering",
    chatSetup: "",
    codeSetup: "npx skills add muratcankoylan/Agent-Skills-for-Context-Engineering",
    tags: ["context", "agent", "engineering", "prompt"] },

  { id: 3, name: "UI/UX Pro Max", type: "Skill", category: "Design & Animation",
    desc: "Expert-level UI/UX design skill with creative direction capabilities",
    link: "https://ui-ux-pro-max-skill.nextlevelbuilder.io",
    chatSetup: "",
    codeSetup: "npx claude-code-templates@latest --skill creative-design/ui-ux-pro-max",
    tags: ["ui", "ux", "design", "creative"] },

  { id: 4, name: "Emil Kowalski", type: "Skill", category: "Design & Animation",
    desc: "Design-focused skill by Emil Kowalski — motion, polish, and interaction detail",
    link: "https://emilkowal.ski/skill",
    chatSetup: "",
    codeSetup: "npx skills add emilkowalski/skill",
    tags: ["design", "motion", "interaction", "polish"] },

  { id: 5, name: "Taste Skill", type: "Skill", category: "Design & Animation",
    desc: "Adds aesthetic taste and visual judgment to Claude's output",
    link: "https://github.com/Leonxlnx/taste-skill",
    chatSetup: "",
    codeSetup: "npx skills add https://github.com/Leonxlnx/taste-skill",
    tags: ["taste", "aesthetics", "design"] },

  { id: 6, name: "AntV Infographic", type: "Skill", category: "Design & Animation",
    desc: "AntV-powered infographic and data visualisation generation",
    link: "https://github.com/antvis/Infographic",
    chatSetup: "",
    codeSetup: "/plugin marketplace add https://github.com/antvis/Infographic.git",
    tags: ["infographic", "dataviz", "antv", "charts"] },

  { id: 7, name: "Graphify", type: "Skill", category: "Design & Animation",
    desc: "Generate charts and graphs directly from Claude output",
    link: "https://github.com/safishamsi/graphify",
    chatSetup: "",
    codeSetup: "pip install graphifyy && graphify install",
    tags: ["charts", "dataviz"] },

  { id: 8, name: "Ponytail", type: "Skill", category: "Design & Animation",
    desc: "Tailwind-focused UI component skill for building polished interfaces",
    link: "https://github.com/DietrichGebert/ponytail",
    chatSetup: "",
    codeSetup: "npx skills add DietrichGebert/ponytail",
    tags: ["tailwind", "ui", "components"] },

  { id: 9, name: "GSAP Skills (official)", type: "Skill", category: "Design & Animation",
    desc: "Official GreenSock GSAP animation skill — timelines, ScrollTrigger, and more",
    link: "https://github.com/greensock/gsap-skills",
    chatSetup: "",
    codeSetup: "/plugin marketplace add greensock/gsap-skills",
    tags: ["gsap", "animation", "greensock", "scroll"] },

  { id: 10, name: "Spline 3D Integration", type: "Skill", category: "Design & Animation",
    desc: "3D design integration via Spline — install through mcpmarket",
    link: "https://mcpmarket.com/tools/skills/spline-3d-integration",
    chatSetup: "",
    codeSetup: "# Install via mcpmarket\n# Visit: https://mcpmarket.com/tools/skills/spline-3d-integration",
    tags: ["spline", "3d", "design"] },

  { id: 11, name: "Marketing Skills", type: "Skill", category: "Marketing",
    desc: "Marketing-focused skill set — campaigns, copy, strategy, and positioning",
    link: "https://github.com/coreyhaines31/marketingskills",
    chatSetup: "",
    codeSetup: "npx skills add coreyhaines31/marketingskills",
    tags: ["marketing", "copy", "campaign", "strategy"] },

  { id: 12, name: "Stop-Slop", type: "Skill", category: "Writing & Quality",
    desc: "Forces Claude to avoid vague, hollow, and AI-sounding writing",
    link: "https://github.com/hardikpandya/stop-slop",
    chatSetup: "",
    codeSetup: "npx skills add hardikpandya/stop-slop",
    tags: ["writing", "quality", "anti-slop"] },

  { id: 13, name: "Impeccable v4.0", type: "Skill", category: "Design & Animation",
    desc: "v4.0 ↑ Design language skill — auto-detects job type (greenfield / redesign / refinement), generates 7 direction options, and gives each job the right amount of creative freedom. Redesigns replace, not polish",
    link: "https://github.com/pbakaus/impeccable",
    chatSetup: "",
    codeSetup: "npx impeccable skills install",
    tags: ["design", "ui", "redesign", "greenfield", "directions", "quality", "frontend"] },

  { id: 14, name: "find-skill", type: "Skill", category: "Utility",
    desc: "Discover and install Claude skills from the CLI",
    link: "https://github.com/fockus/claude-skill-find-skill",
    chatSetup: "",
    codeSetup: "brew install find-skill && find-skill",
    tags: ["discovery", "utility", "skill"] },

  { id: 15, name: "last30days", type: "Skill", category: "Utility",
    desc: "Summarise and surface insights from the last 30 days of activity",
    link: "https://github.com/mvanhorn/last30days-skill",
    chatSetup: "",
    codeSetup: "npx skills add mvanhorn/last30days-skill -g -y",
    tags: ["history", "summary", "insights"] },

  { id: 16, name: "21st.dev Magic", type: "MCP", category: "Design & Animation",
    desc: "AI-powered UI component generation from 21st.dev design system",
    link: "https://github.com/21st-dev/magic-mcp",
    chatSetup: "",
    codeSetup: "npx -y @21st-dev/magic@latest",
    tags: ["ui", "components", "ai-generation", "magic"] },

  { id: 17, name: "Framer MCP", type: "MCP", category: "Design & Animation",
    desc: "Connect Claude directly to Framer for design and layout generation",
    link: "https://www.framer.com/marketplace/plugins/mcp/",
    chatSetup: "Install via the Framer app → Marketplace → MCP plugin",
    codeSetup: "Install via the Framer app → Marketplace → MCP plugin",
    tags: ["framer", "design", "prototyping", "web"] },

  { id: 18, name: "Spline MCP ⚠️", type: "MCP", category: "Design & Animation",
    desc: "⚠️ Currently broken — no public Spline API yet. Watch the repo for updates",
    link: "https://github.com/aydinfer/spline-mcp-server",
    chatSetup: "",
    codeSetup: "claude mcp add-json \"spline-design\" ...\n# ⚠️ Broken — no public Spline API yet",
    tags: ["spline", "3d", "broken", "watch"] },

  { id: 19, name: "GSAP Master MCP", type: "MCP", category: "Design & Animation",
    desc: "GSAP animation MCP server — advanced timelines and scroll effects",
    link: "https://github.com/bruzethegreat/gsap-master-mcp-server",
    chatSetup: "",
    codeSetup: "claude mcp add-json gsap-master ...\n# See repo for full JSON config",
    tags: ["gsap", "animation", "greensock"] },

  { id: 20, name: "Windsor.ai", type: "MCP", category: "Marketing",
    desc: "Marketing data connector — ad spend, multi-touch attribution, analytics",
    link: "https://github.com/windsor-ai/windsor_mcp",
    chatSetup: "Connect at mcp.windsor.ai via Claude settings → Integrations",
    codeSetup: "# Add to claude_desktop_config.json\n# Endpoint: mcp.windsor.ai",
    tags: ["marketing", "analytics", "attribution", "ads"] },

  { id: 21, name: "Awesome Claude Design", type: "Git Repo", category: "Collections",
    desc: "68 curated Claude design systems, UI resources, and component libraries",
    link: "https://github.com/VoltAgent/awesome-claude-design",
    chatSetup: "",
    codeSetup: "# Reference only — no install\ngit clone https://github.com/VoltAgent/awesome-claude-design",
    tags: ["design", "systems", "collection", "reference"] },

  { id: 22, name: "Repello SkillCheck", type: "MCP", category: "Security",
    desc: "Upload a .skill zip → get a safety score before installing any skill",
    link: "https://repello.ai/tools/skills",
    chatSetup: "Web tool — visit repello.ai/tools/skills and upload the .skill zip",
    codeSetup: "# Web tool — no install needed\n# Visit: https://repello.ai/tools/skills",
    tags: ["security", "safety", "skill-check", "vetting"] },

  { id: 23, name: "claude-video", type: "Git Repo", category: "Video Analysis",
    desc: "Best for reading on-screen text/UI in screen recordings — uniform frame sampling + --resolution flag",
    link: "https://github.com/bradautomates/claude-video",
    chatSetup: "",
    codeSetup: "git clone https://github.com/bradautomates/claude-video\n# See repo README for usage",
    tags: ["video", "screen-recording", "ocr", "ui", "frames"] },

  { id: 24, name: "claude-watch", type: "Git Repo", category: "Video Analysis",
    desc: "Best for short-form hook/retention analysis — frame-dense sampling at video start",
    link: "https://github.com/alexlarcheveque/claude-watch",
    chatSetup: "",
    codeSetup: "git clone https://github.com/alexlarcheveque/claude-watch\n# See repo README for usage",
    tags: ["video", "retention", "hooks", "analysis"] },

  { id: 25, name: "Mobbin MCP 💳", type: "MCP", category: "Design & Animation",
    desc: "💳 Paid (Mobbin Pro $10/mo). Access to 620k+ real app screens and 140k+ user flows as live UI reference for Claude",
    link: "https://mobbin.com/mcp",
    chatSetup: "claude mcp add mobbin --scope user --transport http https://api.mobbin.com/mcp\n# Then authenticate via browser with your Mobbin account",
    codeSetup: "npx -y mobbin-mcp auth\nclaude mcp add mobbin -- npx -y mobbin-mcp\n# Verify: claude > /mcp → should show \"mobbin: connected\"",
    tags: ["design", "ui", "screens", "reference", "flows", "paid"] },

  { id: 26, name: "CLIProxyAPI ⚠️", type: "Git Repo", category: "Infrastructure",
    desc: "⚠️ Grey-area (ToS). Self-hosted Go proxy that wraps Claude/ChatGPT/Gemini/Grok subscriptions as OpenAI-compatible API endpoints — no API keys needed. 39.4k ⭐ Multi-account load balancing supported",
    link: "https://github.com/router-for-me/CLIProxyAPI",
    chatSetup: "",
    codeSetup: "# Docker (easiest)\ndocker compose up -d\n\n# Or build from source (Go)\n# Full docs: https://help.router-for.me/",
    tags: ["proxy", "api", "claude", "openai", "gemini", "self-hosted", "subscription", "infrastructure"] },

  { id: 27, name: "Superpowers", type: "Skill", category: "AI & LLM",
    desc: "Complete agentic dev methodology — spec → plan → subagent-driven TDD. Works across Claude Code, Cursor, Codex, and 10+ agents. 246k ⭐",
    link: "https://github.com/obra/superpowers",
    chatSetup: "",
    codeSetup: "# Official Claude marketplace (easiest)\n/plugin install superpowers@claude-plugins-official\n\n# Or via Superpowers marketplace\n/plugin marketplace add obra/superpowers-marketplace\n/plugin install superpowers@superpowers-marketplace",
    tags: ["methodology", "tdd", "subagent", "planning", "workflow"] },

  { id: 28, name: "G-stack", type: "Skill", category: "AI & LLM",
    desc: "Garry Tan's (YC) exact Claude Code setup — 23 opinionated skills covering CEO, Designer, Eng Manager, Release Manager, Doc Engineer, and QA roles",
    link: "https://github.com/garrytan/gstack",
    chatSetup: "",
    codeSetup: "npx skills add garrytan/gstack\n# Or clone and follow setup script\ngit clone https://github.com/garrytan/gstack && ./gstack/setup",
    tags: ["yc", "workflow", "roles", "engineering", "setup"] },

  { id: 29, name: "Karpathy Skills", type: "Skill", category: "AI & LLM",
    desc: "CLAUDE.md skill derived from Andrej Karpathy's observations on LLM coding pitfalls — don't assume, simplify, state assumptions, goal-driven execution",
    link: "https://github.com/multica-ai/andrej-karpathy-skills",
    chatSetup: "",
    codeSetup: "npx skills add multica-ai/andrej-karpathy-skills",
    tags: ["karpathy", "guidelines", "llm", "pitfalls", "best-practice"] },

  { id: 30, name: "Feature Dev", type: "Skill", category: "Engineering",
    desc: "Feature development skill from VoltAgent's 1000+ curated collection of production skills by official dev teams (Anthropic, Vercel, Stripe, Cloudflare…)",
    link: "https://github.com/VoltAgent/awesome-agent-skills",
    chatSetup: "",
    codeSetup: "# Browse the full collection, then install the skill you want\nnpx skills add VoltAgent/awesome-agent-skills\n# Or pick feature-dev specifically from the repo",
    tags: ["feature", "development", "engineering", "voltagent"] },

  { id: 31, name: "Code Simplifier", type: "Skill", category: "Engineering",
    desc: "Takes recently modified code and makes it cleaner without changing what it does — from VoltAgent's curated skills collection",
    link: "https://github.com/VoltAgent/awesome-agent-skills",
    chatSetup: "",
    codeSetup: "# Browse VoltAgent/awesome-agent-skills for code-simplifier\nnpx skills add VoltAgent/awesome-agent-skills",
    tags: ["refactor", "simplify", "clean", "code", "quality"] },

  { id: 32, name: "Code Review (Addy)", type: "Skill", category: "Engineering",
    desc: "Production-grade code review and QA skills by Addy Osmani (Chrome DevRel). Covers review, testing, performance, and engineering best practices",
    link: "https://github.com/addyosmani/agent-skills",
    chatSetup: "",
    codeSetup: "npx skills add addyosmani/agent-skills",
    tags: ["review", "qa", "testing", "performance", "production"] },

  { id: 33, name: "Playwright / Webapp Testing", type: "Skill", category: "Engineering",
    desc: "Official Anthropic webapp testing skill (webapp-testing folder) — Playwright-based browser automation and end-to-end testing",
    link: "https://github.com/anthropics/skills/tree/main/skills/webapp-testing",
    chatSetup: "Available on Claude.ai paid plans — mention \"webapp testing\" or \"Playwright\"",
    codeSetup: "/plugin marketplace add anthropics/skills\n# Then: Browse → anthropic-agent-skills → example-skills → Install\n# Or directly:\n/plugin install example-skills@anthropic-agent-skills",
    tags: ["playwright", "testing", "e2e", "browser", "automation"] },

  { id: 34, name: "TypeScript LSP", type: "MCP", category: "Dev Tools",
    desc: "Language Server Protocol MCP — gives Claude semantic code intelligence: go-to-definition, references, rename, and diagnostics across any LSP-supported language",
    link: "https://github.com/modelcontextprotocol/servers",
    chatSetup: "",
    codeSetup: "# isaacphi/mcp-language-server (recommended)\nnpx -y mcp-language-server\n# Or jonrad/lsp-mcp\nnpx -y lsp-mcp",
    tags: ["lsp", "typescript", "language-server", "semantic", "ide"] },

  { id: 35, name: "GitHub MCP (official)", type: "MCP", category: "Dev Tools",
    desc: "Official MCP connector for GitHub — repos, PRs, issues, commits, branches. Part of the modelcontextprotocol/servers reference collection",
    link: "https://github.com/modelcontextprotocol/servers",
    chatSetup: "Add via Claude.ai connector settings → GitHub",
    codeSetup: "claude mcp add github \\\n  -e GITHUB_PERSONAL_ACCESS_TOKEN=your_token \\\n  -- npx -y @modelcontextprotocol/server-github",
    tags: ["github", "git", "pr", "issues", "repos", "official"] },

  { id: 36, name: "Context7", type: "MCP", category: "Dev Tools",
    desc: "Fetches live, version-specific library docs and code examples for any package — eliminates hallucinated API usage",
    link: "https://github.com/upstash/context7",
    chatSetup: "Add remote MCP in Claude.ai settings: https://mcp.context7.com/mcp",
    codeSetup: "claude mcp add --transport http https://mcp.context7.com/mcp\n# Or local:\nnpx -y @upstash/context7-mcp",
    tags: ["docs", "library", "npm", "sdk", "live", "context"] },

  { id: 37, name: "Skill Creator (Anthropic)", type: "Skill", category: "Cowork",
    desc: "Official Anthropic skill for creating, testing, and optimising new skills — from the anthropics/skills repo (skill-creator folder)",
    link: "https://github.com/anthropics/skills/tree/main/skills/skill-creator",
    chatSetup: "Available on Claude.ai paid plans",
    codeSetup: "/plugin marketplace add anthropics/skills\n/plugin install example-skills@anthropic-agent-skills",
    tags: ["skill", "creator", "meta", "anthropic", "official"] },

  { id: 38, name: "Claude.md Management", type: "Skill", category: "Cowork",
    desc: "Best practices for structuring and maintaining CLAUDE.md files — tips sourced from Anthropic team and community, by Shayan Rais",
    link: "https://github.com/shanraisshan/claude-code-best-practice",
    chatSetup: "",
    codeSetup: "# Reference repo — clone and adapt CLAUDE.md patterns to your project\ngit clone https://github.com/shanraisshan/claude-code-best-practice",
    tags: ["claude-md", "memory", "context", "best-practice", "project"] },

  { id: 39, name: "Security Guidance", type: "Skill", category: "Security",
    desc: "Official Anthropic security guidance skill — security reviews, threat modelling, and vulnerability assessment (security-guidance folder in anthropics/skills)",
    link: "https://github.com/anthropics/skills/tree/main/skills/security-guidance",
    chatSetup: "Available on Claude.ai paid plans",
    codeSetup: "/plugin marketplace add anthropics/skills\n/plugin install example-skills@anthropic-agent-skills",
    tags: ["security", "threat-model", "vulnerability", "review", "official"] },

  { id: 40, name: "Front-end Design", type: "Skill", category: "Design & Animation",
    desc: "Official Anthropic front-end design skill — UI/component design, styling, and layout guidance (frontend-design folder in anthropics/skills)",
    link: "https://github.com/anthropics/skills/tree/main/skills/frontend-design",
    chatSetup: "Available on Claude.ai paid plans",
    codeSetup: "/plugin marketplace add anthropics/skills\n/plugin install example-skills@anthropic-agent-skills",
    tags: ["frontend", "design", "ui", "components", "css", "official"] },

  { id: 41, name: "Caveman", type: "Skill", category: "Utility",
    desc: "Cuts ~65% output tokens by making Claude respond in terse caveman-speak. Full technical accuracy kept. 4 modes: lite / full / ultra / wenyan. 69.4k ⭐",
    link: "https://github.com/JuliusBrussee/caveman",
    chatSetup: "",
    codeSetup: "# macOS / Linux / WSL\ncurl -fsSL https://raw.githubusercontent.com/JuliusBrussee/caveman/main/install.sh | bash\n\n# Windows (PowerShell)\nirm https://raw.githubusercontent.com/JuliusBrussee/caveman/main/install.ps1 | iex\n\n# Trigger: type /caveman or \"talk like caveman\"",
    tags: ["tokens", "cost", "brevity", "caveman", "compression"] },

  { id: 42, name: "Awesome Agent Skills", type: "Git Repo", category: "Collections",
    desc: "1000+ curated agent skills from official dev teams (Anthropic, Vercel, Stripe, Cloudflare, Netlify…) and community. Compatible with Claude Code, Codex, Gemini CLI, Cursor",
    link: "https://github.com/VoltAgent/awesome-agent-skills",
    chatSetup: "",
    codeSetup: "# Browse the repo and npx skills add individual entries\ngit clone https://github.com/VoltAgent/awesome-agent-skills",
    tags: ["collection", "skill", "voltagent", "community"] },

  { id: 43, name: "Grill Me", type: "Skill", category: "Utility",
    desc: "Interviews you relentlessly one question at a time until everything you know about a topic is extracted and saved to a file. Claude guesses each answer — you confirm or correct. Great for decision-making and client onboarding",
    link: "https://github.com/gusinov/grill-me",
    chatSetup: "",
    codeSetup: "npx skills add gusinov/grill-me\n# Or manually: copy grill-me/ folder to ~/.claude/skills/\n# Trigger: say \"grill me about X\"",
    tags: ["interview", "context", "extraction", "brainstorm", "onboarding", "decisions"] },

  { id: 44, name: "claude-real-video", type: "Git Repo", category: "Video Analysis",
    desc: "Scene-aware frame extraction + dedup + Whisper transcript from any URL or local file. Smarter than fixed-interval sampling — grabs frames that matter, skips near-duplicates. Fully local, nothing uploaded",
    link: "https://github.com/HUANGCHIHHUNGLeo/claude-real-video",
    chatSetup: "",
    codeSetup: "# Install (core)\npip install claude-real-video\n\n# With audio transcription\npip install \"claude-real-video[whisper]\"\n\n# Requires: brew install ffmpeg\n\n# Run\ncrv \"https://youtube.com/watch?v=...\"\n# → crv-out/frames/ + transcript.txt + MANIFEST.txt",
    tags: ["video", "scene-detection", "dedup", "whisper", "transcript", "local", "youtube"] },

  { id: 45, name: "Uiverse", type: "Git Repo", category: "Design & Animation",
    desc: "Largest community-built library of open-source UI elements — 7,400+ buttons, cards, loaders, forms, tooltips, backgrounds. Copy as HTML/CSS, Tailwind, React, or Figma. MIT licensed, 100% free",
    link: "https://github.com/uiverse-io/galaxy",
    chatSetup: "Paste any Uiverse element's code into Claude and ask it to theme, extend, or adapt it to your design system",
    codeSetup: "# Website: https://uiverse.io\n# No install — browse, copy code, paste into your project\ngit clone https://github.com/uiverse-io/galaxy  # full open-source lib",
    tags: ["ui", "components", "css", "tailwind", "react", "figma", "free", "library", "open-source"] },

  { id: 46, name: "Scroll-World 💳", type: "Skill", category: "Design & Animation",
    desc: "💳 Paid (AI image + video credits). Builds a scroll-scrubbed \"fly through the world\" 3D landing page for any brand — camera flies from outside each scene into its interior with no cuts. Interviews you → generates AI isometric dioramas + video clips → wires up a portable scroll engine. 8k ⭐",
    link: "https://github.com/oso95/scroll-world",
    chatSetup: "",
    codeSetup: "# Claude Code plugin (recommended)\n/plugin marketplace add oso95/scroll-world\n/plugin install scroll-world@scroll-world\n\n# Or via skills CLI (Codex, Cursor, etc.)\nnpx skills add oso95/scroll-world\n\n# Requires: Monid CLI + Higgsfield CLI + ffmpeg + Python 3 + Pillow",
    tags: ["3d", "scroll", "landing-page", "animation", "video", "brand", "immersive", "ai-generation"] },

  { id: 47, name: "Refero MCP 💳", type: "MCP", category: "Design & Animation",
    desc: "💳 Paid (Refero subscription). Connects Claude to 135k+ real product screens and 10k+ full user flows. Agent researches actual UI references before generating code — instead of guessing \"make it clean\", it studies how real products solve the same problem",
    link: "https://refero.design/mcp",
    chatSetup: "Add via Claude.ai connector settings or:\nclaude mcp add refero --transport http https://refero.design/mcp\n# Requires a Refero account",
    codeSetup: "claude mcp add refero --transport http https://refero.design/mcp\n# Also: community styles MCP (free)\nnpx -y refero-styles-mcp-server\n# GitHub: faridjafarlee/refero-styles-mcp-server",
    tags: ["design", "ui", "ux", "reference", "screens", "flows", "inspiration", "paid"] },

  { id: 48, name: "ego lite", type: "Git Repo", category: "Dev Tools",
    desc: "macOS browser where you and AI agents work in parallel — each agent gets its own isolated Space while your tabs stay yours. Shares your Chrome logins/cookies with agents via ego-browser skill. JS-based tool calls (not CLI) run 2.5× faster with fewer tokens. Best page snapshots on the market, handles nested iframes",
    link: "https://github.com/citrolabs/ego-lite",
    chatSetup: "",
    codeSetup: "# Download macOS app (installs ego-browser skill automatically)\n# Apple Silicon: https://cdn.ego.app/setup/macos/arm64/egolite.dmg\n# Intel: https://cdn.ego.app/setup/macos/x64/egolite.dmg\n\n# Or via Claude Code plugin\n/plugin marketplace add citrolabs/ego-lite\n\n# Then in any agent:\n/ego-browser <task>",
    tags: ["browser", "automation", "agent", "macos", "parallel", "logins", "skill", "claude-code"] },

  { id: 49, name: "MoneyPrinterTurbo", type: "Git Repo", category: "Video Analysis",
    desc: "Give it a topic/keyword → auto-generates script, sources stock footage (Pexels/Pixabay/Coverr), adds TTS voiceover, subtitles (Whisper), background music → renders HD short video (9:16 or 16:9). Has WebUI, API, CLI, Docker. One-click publish to TikTok, Instagram, YouTube Shorts. 102k ⭐",
    link: "https://github.com/harry0703/MoneyPrinterTurbo",
    chatSetup: "",
    codeSetup: "# Docker (easiest)\ngit clone https://github.com/harry0703/MoneyPrinterTurbo\ncd MoneyPrinterTurbo\ndocker compose -f docker-compose.release.yml up\n# WebUI: http://127.0.0.1:8501\n\n# Or local (macOS/Linux)\nuv sync --frozen && sh webui.sh\n\n# Or use as Agent Skill directly:\n# Ask Claude: \"Use this skill: https://raw.githubusercontent.com/harry0703/MoneyPrinterTurbo/main/docs/skill/SKILL.md\"",
    tags: ["video", "short-form", "tiktok", "youtube", "instagram", "ai-generation", "tts", "subtitles", "automation"] },

  { id: 50, name: "Arcads Claude Code", type: "Git Repo", category: "Marketing",
    desc: "Claude Code + Cursor workspace for the Arcads API — AI-generated ad video creation. Agent handles all API calls, polling, cost confirmation, and file organisation. Includes workflows for image gen, video gen (Seedance 2.0: 4–15s clips, native audio, image-to-video). Needs Arcads API key",
    link: "https://github.com/krusemediallc/arcads-claude-code",
    chatSetup: "",
    codeSetup: "git clone https://github.com/krusemediallc/arcads-claude-code\ncd arcads-claude-code\n# Copy .env.example → .env and add your ARCADS_API_KEY\n# Then open in Claude Code or Cursor and follow AGENTS.md",
    tags: ["ads", "video", "marketing", "arcads", "seedance", "api", "claude-code", "cursor"] },

  { id: 51, name: "Agent Reach", type: "Git Repo", category: "Dev Tools",
    desc: "Gives Claude Code eyes to read & search 17+ internet platforms — Twitter/X, Reddit, YouTube transcripts, GitHub, LinkedIn, Bilibili, 小红书, 抖音 and more. Zero API keys, zero config. Smart routing picks the right scraper per query. Also runs as MCP stdio server",
    link: "https://github.com/Panniantong/Agent-Reach",
    chatSetup: "",
    codeSetup: "# Via pipx (recommended)\npipx install https://github.com/Panniantong/agent-reach/archive/main.zip\n\n# Or clone\ngit clone https://github.com/Panniantong/Agent-Reach\ncd Agent-Reach && pip install -e .\n\n# Or as skill\nnpx skills add Panniantong/agent-reach",
    tags: ["browser", "scraping", "twitter", "reddit", "youtube", "github", "social", "internet", "no-api"] },

  { id: 52, name: "Claude Code Setup (Official)", type: "Skill", category: "Cowork",
    desc: "Official Anthropic plugin — scans your codebase and recommends the top 1–2 tailored automations per category: MCP servers, Skills, Hooks, Subagents, and Slash Commands. Read-only, never modifies your files. The \"how should I set up Claude Code for this project?\" skill",
    link: "https://github.com/anthropics/claude-plugins-official/tree/main/plugins/claude-code-setup",
    chatSetup: "",
    codeSetup: "/plugin marketplace add anthropics/claude-plugins-official\n/plugin install claude-code-setup@claude-plugins-official",
    tags: ["setup", "official", "anthropic", "hooks", "mcp", "skill", "subagents", "automation", "config"] },

  { id: 53, name: "better-ui", type: "Skill", category: "Design & Animation",
    desc: "UI polish principles — concentric border radius, optical alignment, layered shadows, interruptible animations, stagger/enter/exit transitions, contextual icon animations, scale-on-press (0.96), image outlines, 44px hit areas. Outputs before/after review tables",
    link: "https://github.com/jakubkrehel/skills/tree/main/skills/better-ui",
    chatSetup: "",
    codeSetup: "npx skills add jakubkrehel/skills\n# Installs all better-* skills from this repo\n# Or individually: clone and copy skills/better-ui/ to ~/.claude/skills/",
    tags: ["ui", "polish", "animation", "shadows", "border-radius", "micro-interactions", "hover", "design"] },

  { id: 54, name: "better-typography", type: "Skill", category: "Design & Animation",
    desc: "Web typography — font formats (.woff2), variable fonts, type scale, line-height by role, letter-spacing by size, text-wrap (balance/pretty), tabular numbers on changing values, iOS 16px input rule, WCAG contrast floors, RTL logical properties. Works in any styling system",
    link: "https://github.com/jakubkrehel/skills/tree/main/skills/better-typography",
    chatSetup: "",
    codeSetup: "npx skills add jakubkrehel/skills",
    tags: ["typography", "fonts", "type-scale", "line-height", "tabular-nums", "text-wrap", "rtl", "woff2"] },

  { id: 55, name: "better-colors", type: "Skill", category: "Design & Animation",
    desc: "OKLCH color space for web — converts hex/hsl to oklch, generates palettes with stable hue, checks APCA/WCAG contrast, handles gamut boundaries, derives dark mode by reversing L mapping. Covers Tailwind v4 @theme. Eliminates hue drift and broken palettes",
    link: "https://github.com/jakubkrehel/skills/tree/main/skills/better-colors",
    chatSetup: "",
    codeSetup: "npx skills add jakubkrehel/skills",
    tags: ["oklch", "colors", "palette", "contrast", "dark-mode", "gamut", "tailwind", "apca", "wcag"] },

  { id: 56, name: "better-accessibility", type: "Skill", category: "Design & Animation",
    desc: "Accessibility engineering — focus rings (:focus-visible), full keyboard support (APG patterns), focus trapping, ARIA semantics, form labels/errors, screen reader live regions, alt text rules, prefers-reduced-motion, minimum hit areas. Outputs severity-rated findings tables",
    link: "https://github.com/jakubkrehel/skills/tree/main/skills/better-accessibility",
    chatSetup: "",
    codeSetup: "npx skills add jakubkrehel/skills",
    tags: ["accessibility", "wcag", "aria", "keyboard", "focus", "screen-reader", "reduced-motion"] },

  { id: 57, name: "better-layout", type: "Skill", category: "Design & Animation",
    desc: "Layout structure — group with space not lines, align to shared edges, logical properties for RTL (margin-inline-start), progressive disclosure affordances, breathing room between targets, container queries over device breakpoints, plan for i18n string growth",
    link: "https://github.com/jakubkrehel/skills/tree/main/skills/better-layout",
    chatSetup: "",
    codeSetup: "npx skills add jakubkrehel/skills",
    tags: ["layout", "spacing", "alignment", "rtl", "breakpoints", "container-queries", "responsive", "whitespace"] },

  { id: 58, name: "apple-design", type: "Skill", category: "Design & Animation",
    desc: "Fluid interface principles from Apple WWDC design talks (esp. Designing Fluid Interfaces 2018) — spring animations, gesture-driven UI, drag/swipe/sheet interactions, translucent materials (vibrancy), momentum and interruptible transitions. Distinct from Emil's general design skill (#4)",
    link: "https://github.com/emilkowalski/skills/tree/main/skills/apple-design",
    chatSetup: "",
    codeSetup: "npx skills add emilkowalski/skills --skill apple-design\n# Or install all emilkowalski skills:\nnpx skills add emilkowalski/skills",
    tags: ["apple", "ios", "fluid", "spring", "gesture", "drag", "swipe", "vibrancy", "motion", "wwdc"] },

  { id: 59, name: "Pixelle-Video", type: "Git Repo", category: "Video Analysis",
    desc: "AI short video engine — topic → script → AI images/video → TTS → final video. Deeper than MoneyPrinterTurbo: ComfyUI/RunningHub workflow support, digital avatar presenter, motion transfer, image-to-video, direct API for Seedance/Kling/Wan/Seedream. Each component swappable. Runs 100% free with Ollama + local ComfyUI",
    link: "https://github.com/AIDC-AI/Pixelle-Video",
    chatSetup: "",
    codeSetup: "# macOS/Linux\ngit clone https://github.com/AIDC-AI/Pixelle-Video\ncd Pixelle-Video\nbrew install ffmpeg\nuv run streamlit run web/app.py\n# WebUI: http://localhost:8501\n\n# Windows: download one-click package from releases",
    tags: ["video", "short-form", "comfyui", "avatar", "motion-transfer", "seedance", "kling", "tts", "ai-generation", "free"] },

  { id: 60, name: "Screenpipe 💳", type: "MCP", category: "Dev Tools",
    desc: "💳 Desktop app $400 one-time (CLI/MCP free). Records everything you see, say, and hear 24/7 — locally, privately. MCP server lets Claude query your full screen history in natural language. \"Pipes\" are scheduled AI agents triggered by your activity (Obsidian sync, todo extraction, idea tracker). YC S26",
    link: "https://github.com/screenpipe/screenpipe",
    chatSetup: "claude mcp add screenpipe -- npx -y screenpipe-mcp@latest\n# Then ask: \"what did I see in the last hour?\" or \"summarise today's meetings\"",
    codeSetup: "# Start recording (free CLI)\nnpx screenpipe record\n\n# Add MCP to Claude Code\nclaude mcp add screenpipe -- npx -y screenpipe-mcp@latest\n\n# Desktop app (paid, $400 one-time)\n# https://screenpi.pe/onboarding",
    tags: ["memory", "screen-recording", "audio", "mcp", "pipes", "agent", "local", "private", "productivity"] },

  { id: 61, name: "GBrain", type: "MCP", category: "Engineering",
    desc: "Garry Tan's (YC president) opinionated agent brain. Runs as an MCP server — adds get_page, put_page, search, query, add_link, traverse_graph, sync_brain, file_upload + 22 more tools. On first run: 12-question onboarding generates a personalized SOUL.md and installs 70 of Garry's personal agent skills. Persistent, searchable knowledge brain for Claude Code. MIT licensed, free",
    link: "https://github.com/garrytan/gbrain",
    chatSetup: "",
    codeSetup: "# Install gbrain\nnpm install -g gbrain\n\n# Add as MCP server to Claude Code\nclaude mcp add gbrain -- gbrain serve\n\n# Run onboarding (12 questions → SOUL.md + 70 skills)\ngbrain onboard",
    tags: ["agent", "brain", "memory", "skill", "soul", "mcp", "knowledge", "yc", "garrytan", "onboarding"] },

  { id: 62, name: "gstack", type: "Git Repo", category: "Engineering",
    desc: "Garry Tan's exact Claude Code setup — 23 opinionated tools that give Claude Code role personas: CEO, Designer, Eng Manager, Release Manager, Doc Engineer, and QA. Each persona brings its own judgment and decision-making style. Companion to GBrain (#61). MIT licensed, free",
    link: "https://github.com/garrytan/gstack",
    chatSetup: "",
    codeSetup: "# Clone and install\ngit clone https://github.com/garrytan/gstack\ncd gstack\n# Follow README to wire personas into Claude Code\n# Works alongside GBrain for full Garry Tan setup",
    tags: ["personas", "ceo", "designer", "eng-manager", "qa", "roles", "claude-code", "yc", "garrytan"] },

  { id: 63, name: "shadcn/improve", type: "Skill", category: "Engineering",
    desc: "Read-only senior advisor skill by shadcn — surveys your codebase and generates prioritized, self-contained implementation plans. Finds bugs, security gaps, performance issues, test coverage holes, tech debt, migrations, and DX improvements. Never modifies code — only writes plans under plans/ or advisor-plans/ for cheaper models to execute. Can fan out with parallel read-only subagents per category. Use your best model to audit; hand off to cheaper models to fix. 23k+ installs",
    link: "https://github.com/shadcn/improve",
    chatSetup: "",
    codeSetup: "npx -y skills add shadcn/improve --agent claude-code",
    tags: ["audit", "advisor", "codebase", "planning", "security", "performance", "tech-debt", "read-only", "shadcn"] },

  { id: 64, name: "ThreeUI 💳", type: "Git Repo", category: "Design & Animation",
    desc: "Meng To's (Design+Code) React component library — 50 community parent components, 164 variants with live interactive renderers, variant picker, and complete source. Three.js runtime baked in for 3D-style visuals. Community edition is free/MIT. Pro 💳 unlocks more components via CLI (OAuth-gated). npm: @designcodeio/threeui",
    link: "https://github.com/MengTo/threeui",
    chatSetup: "",
    codeSetup: "# Install community package\nnpm install @designcodeio/threeui\n\n# Import a component\n# import { AtTheHorizon } from \"@designcodeio/threeui\"\n# import \"@designcodeio/threeui/style.css\"\n\n# Pro: add specific components (requires threeui.com account)\nnpx @designcodeio/threeui-cli add <component-name>\n\n# Run community catalog locally\nnpm install && npm run dev",
    tags: ["react", "components", "threejs", "3d", "animation", "ui", "library", "designcode", "mengto", "interactive"] },

  { id: 65, name: "MengTo Skills", type: "Skill", category: "Design & Animation",
    desc: "Agent skills by Meng To for designers and builders — UI design-first prompting, Three.js game development, web design, landing pages, and reusable frontend workflows. Works with Claude Code, Codex, Cursor, and other AI coding agents. Covers turning references into prompts, generating rich landing pages, and building playable Three.js systems",
    link: "https://github.com/MengTo/Skills",
    chatSetup: "",
    codeSetup: "npx skills add MengTo/Skills\n# Installs all skills: ui prompting, game-dev (Three.js), web design\n# Or browse and install individual skills from the repo",
    tags: ["ui", "design", "threejs", "gamedev", "landing-page", "prompt", "frontend", "mengto", "skill"] },

  { id: 66, name: "Palmier Pro 💳", type: "MCP", category: "Video Analysis",
    desc: "macOS video editor built for AI agents — Claude, Codex, or Cursor connect via local MCP server and can open a project, build the timeline, make edits, and export the finished video end-to-end. 15+ AI generation models on the same timeline: Seedance 2.5, Kling V3, Runway Aleph 2, FLUX 3, ElevenLabs, GPT Image 2, Topaz upscale, and more. Skills system: edit one video → save the workflow → auto-apply to every video after. Full NLE underneath (trim, keyframes, color grade). Exports XML to Premiere, DaVinci, Final Cut. Editor + MCP free; credits 💳 cover generation. YC S26, 100k+ downloads. macOS 26 (Tahoe) required",
    link: "https://www.palmier.io/",
    chatSetup: "# Connect Palmier MCP to Claude\n# Open Palmier Pro → Settings → MCP\n# Then in Claude Code:\nclaude mcp add palmier -- <palmier-local-mcp-command>\n# Or use built-in Palmier Chat (generation credits included on Pro)",
    codeSetup: "# Download Palmier Pro (macOS 26+ required)\n# https://www.palmier.io/download\n\n# Community Skills\ngit clone https://github.com/palmier-io/palmier-skills\n\n# Claude/Codex connect over MCP — see docs\n# https://www.palmier.io/docs/agent-and-mcp",
    tags: ["video", "editing", "mcp", "ai-generation", "seedance", "kling", "runway", "elevenlabs", "nle", "skill", "macos", "yc"] },

  { id: 67, name: "Claude for Small Business", type: "Skill", category: "Cowork",
    desc: "Official Anthropic product (May 2026) — toggle install inside Claude Cowork that puts Claude inside the tools small businesses already use. 8 integrations: QuickBooks, PayPal, HubSpot, Canva, DocuSign, Google Workspace, Microsoft 365, Slack. 15 ready-to-run agentic workflows: payroll planning, month-end close, invoice chasing, lead triage, contract review, campaign creation, cash-flow monitoring, business pulse report, margin analyzer, tax organizer, and more. 15 skills built on the most common owner bottlenecks. You approve before anything sends, posts, or pays. Your existing permissions hold. Also includes a free AI Fluency course (with PayPal)",
    link: "https://claude.com/solutions/small-business",
    chatSetup: "# Toggle on inside Claude Cowork\n# Go to: claude.com/solutions/small-business\n# Connect your tools: QuickBooks, PayPal, HubSpot, Canva, DocuSign, Google Workspace, Microsoft 365, Slack\n# Pick a workflow and run it — you approve before anything sends/posts/pays\n\n# Free AI Fluency course:\n# https://anthropic.skilljar.com/ai-fluency-for-small-businesses",
    codeSetup: "",
    tags: ["small-business", "quickbooks", "paypal", "hubspot", "canva", "docusign", "payroll", "invoicing", "cowork", "official", "anthropic", "workflows"] },

  { id: 68, name: "jev-browser-skill 💳", type: "Skill", category: "Dev Tools",
    desc: "Plug-and-play Claude Code / Codex skill that lets Jev (TypeSafe's ~100ms System-1 decision model) drive your browser. No npm install, no Playwright — clone to ~/.claude/skills/ and go. Jev clicks, types, and selects its way through goals at a few hundred ms/decision: 8-step Hacker News login+search = 8 seconds. Drives your own Chrome (via remote debugging) or opens a dedicated Jev window. Logs calibrated probabilities at every step. 💳 Requires TypeSafe API key (fraction of a cent per decision)",
    link: "https://github.com/zurfyx/jev-browser-skill",
    chatSetup: "git clone https://github.com/zurfyx/jev-browser-skill ~/.claude/skills/jev-browser\nexport TYPESAFE_API_KEY=apikey_...\n# Then ask Claude: \"Use Jev to search Wikipedia for Alan Turing and open his article.\"",
    codeSetup: "# Claude Code\ngit clone https://github.com/zurfyx/jev-browser-skill ~/.claude/skills/jev-browser\n\n# Codex\ngit clone https://github.com/zurfyx/jev-browser-skill ~/.codex/skills/jev-browser\n\n# Add API key\nexport TYPESAFE_API_KEY=apikey_...\n# Or put in .env inside skill folder\n\n# Run standalone\nnode ~/.claude/skills/jev-browser/scripts/jev.mjs \\\n  --url https://news.ycombinator.com \\\n  --goal \"Open the top story's comments\" \\\n  --trace run.json",
    tags: ["browser", "automation", "jev", "typesafe", "system-one", "fast", "chrome", "devtools", "no-playwright", "skill"] },

  { id: 69, name: "jev-ultrafast 💳", type: "Git Repo", category: "Dev Tools",
    desc: "Production-grade browser agent using TypeSafe's Jev model — the complete version of jev-browser-skill with live inspector, region narrowing, stale-page guards, and a text-generating helper model. Handles large pages (250+ controls) by narrowing regions first. Jev reads structured element tables (not pixels) and returns calibrated multi-choice decisions in one forward pass. 💳 Requires TypeSafe API key",
    link: "https://github.com/browser-use/jev-ultrafast",
    chatSetup: "",
    codeSetup: "git clone https://github.com/browser-use/jev-ultrafast\ncd jev-ultrafast\n# Follow README for setup\nexport TYPESAFE_API_KEY=apikey_...",
    tags: ["browser", "automation", "jev", "typesafe", "inspector", "region-narrowing", "system-one", "production"] },

  { id: 70, name: "Laya", type: "Git Repo", category: "AI & LLM",
    desc: "Free, open-source, Jev-compatible System-1 decision model by Convai Innovations — runs locally via Node.js + ONNX Runtime, no Python, no API key. Same request/response shape as TypeSafe Jev API. Give it a state (ticket, email, JSON) + typed questions → calibrated probabilities in one forward pass: choice (pick one), score (ordered rubric), noul (P(true) for yes/no). ~140ms on Apple Silicon, ~1.7GB model weights. Free drop-in for Jev in any agent pipeline",
    link: "https://github.com/receptron/laya",
    chatSetup: "",
    codeSetup: "npm install @receptron/laya\n# Node.js 20+ required\n# Weights (~1.7GB) download from HuggingFace on first use\n# ~/.cache/receptron-laya\n\n# Usage:\n# import { Laya } from \"@receptron/laya\"\n# const laya = await Laya.load()\n# const result = await laya.systemOne(state, questions)",
    tags: ["system-one", "decision-model", "onnx", "local", "free", "jev-compatible", "choice", "score", "noul", "typescript", "no-api"] },

  { id: 71, name: "Kevs-IOS-Agents ⚠️", type: "Git Repo", category: "Marketing",
    desc: "⚠️ Automation may violate TikTok/Instagram ToS — use at own risk. A farm of real iPhones run from your Mac: open-source iOS (+ Android) device automation with live control, Postgres-backed scheduler, and built-in social workflows. TikTok and Instagram enabled by default. Instagram automation: warmup, following-feed engagement, cold DMs, and publishing. Automations dashboard with publishing queues, recurring schedules, device queue controls, and activity monitoring. Self-hosted, Apache-2.0. Creator also has 49 agent skills at kevinbadi/skills",
    link: "https://github.com/kevinbadi/Kevs-IOS-Agents",
    chatSetup: "",
    codeSetup: "git clone https://github.com/kevinbadi/Kevs-IOS-Agents\ncd Kevs-IOS-Agents\n# Follow README — requires Mac, real iPhones/Android devices, Postgres\n# See docs for device registration and scheduler setup",
    tags: ["ios", "android", "automation", "tiktok", "instagram", "social", "scheduler", "postgres", "self-hosted", "farm", "dms", "publishing"] },

  { id: 72, name: "MiniCPM", type: "Git Repo", category: "AI & LLM",
    desc: "SOTA on-device LLMs by OpenBMB — small but powerful. MiniCPM5 (2B params) uses standard LlamaForCausalLM architecture, loads in any inference engine with no custom kernels or forks. Runs locally on phones, laptops, edge devices. Benchmarks rival much larger models. Free, open-source",
    link: "https://github.com/OpenBMB/MiniCPM",
    chatSetup: "",
    codeSetup: "git clone https://github.com/OpenBMB/MiniCPM\n# Load with any standard inference engine (llama.cpp, vLLM, transformers, Ollama)\n# Example with Ollama:\nollama run minicpm\n# Or with transformers:\n# pip install transformers && python -c \"from transformers import AutoModelForCausalLM, AutoTokenizer; ...\"",
    tags: ["on-device", "small-model", "llm", "edge", "local", "2b", "efficient", "openbmb"] },

  { id: 73, name: "PostHog MCP", type: "MCP", category: "Engineering",
    desc: "Official PostHog plugin + MCP server for Claude Code — query analytics, manage feature flags, investigate errors, run A/B experiments, all from Claude. Slash commands: /posthog:flags, /posthog:insights, /posthog:errors, /posthog:experiments. Connects to your real PostHog data",
    link: "https://github.com/PostHog/posthog-for-claude",
    chatSetup: "# In Claude Code\n/mcp\n# Follow browser prompts to connect PostHog\n# Then use:\n/posthog:flags\n/posthog:insights\n/posthog:errors\n/posthog:experiments",
    codeSetup: "# Install as Claude Code plugin\n/plugin marketplace add PostHog/posthog-for-claude\n\n# Or add MCP directly\nclaude mcp add posthog -- npx -y @posthog/mcp-server\n\n# Skills collection\nnpx skills add PostHog/skills",
    tags: ["analytics", "feature-flags", "errors", "experiments", "posthog", "product", "data", "mcp", "official"] },

  { id: 74, name: "OmniChar Studio", type: "Git Repo", category: "AI & LLM",
    desc: "AI character studio for portable identity — build multi-model consistent characters, train LoRAs, and generate on your own GPU. Free-form node canvas for building generative pipelines frame-by-frame. Inline Core engine does actual image/video generation via diffusion models (Z-Image Turbo + others) locally, plus closed models via fal.ai. GPL-3.0, free",
    link: "https://github.com/omnichar/OmniChar",
    chatSetup: "",
    codeSetup: "git clone https://github.com/omnichar/OmniChar\ncd OmniChar\n# Single repo: UI client + Inline Core Python engine, runs on one process/port\n# Follow README for setup — local generation + training costs nothing",
    tags: ["character", "lora", "training", "identity", "diffusion", "ai-generation", "local", "canvas", "pipeline", "gpu"] },

  { id: 75, name: "openSEO 💳", type: "MCP", category: "Marketing",
    desc: "Open-source SEO + GEO skills for Claude on your real GSC/GA4/ads data. Free MCP connects to Search Console, Analytics, and ads. 8 MIT-licensed skills: keyword research, rank tracking, site audits, backlinks, competitor gaps, AI visibility. DataForSEO 💳 built in (pay per use). Also: every-app/open-seo is a full open-source Semrush/Ahrefs alternative",
    link: "https://github.com/Ryze-AI-Adgent/open-seo-mcp-skills",
    chatSetup: "claude mcp add ryze --transport http https://connector.get-ryze.ai/mcp\n# Then use SEO skills directly in Claude Code\n# /seo:keywords, /seo:audit, /seo:competitors, /seo:backlinks",
    codeSetup: "npx skills add Ryze-AI-Adgent/open-seo-mcp-skills\n\n# Full open-source SEO platform (Semrush/Ahrefs alternative):\ngit clone https://github.com/every-app/open-seo",
    tags: ["seo", "geo", "gsc", "analytics", "keywords", "rank-tracking", "audit", "backlinks", "competitor", "dataseo"] },

  { id: 76, name: "HeadlessX", type: "Git Repo", category: "Dev Tools",
    desc: "Self-hosted headless browser automation platform powered by Camoufox (Firefox) — 0% bot detection rates. MCP endpoint for Claude Code and other agents. Queue-backed jobs, web dashboard, protected API. MIT licensed alternative to Browserless. Agent skill pack for Cursor, Claude Code, Warp, Windsurf, OpenCode",
    link: "https://github.com/unreasonablygood/headlessx",
    chatSetup: "claude mcp add headlessx -- npx -y headlessx-mcp\n# Or connect via your self-hosted instance MCP endpoint",
    codeSetup: "git clone https://github.com/unreasonablygood/headlessx\ncd headlessx\n# Follow README for Docker setup\n# Exposes MCP endpoint + web dashboard + REST API\n# npm install -g headlessx-cli for CLI",
    tags: ["headless", "browser", "camoufox", "firefox", "stealth", "undetected", "self-hosted", "mcp", "scraping", "automation"] },

  { id: 77, name: "turath-mcp", type: "MCP", category: "Collections",
    desc: "MCP server giving Claude access to 8,500+ classical Arabic and Islamic books from turath.io (a Nuqayah project). Search across tafsir, hadith, fiqh, usul. Full-text search, page-level reading, author biographies, book metadata. Free public API, 30-day offline cache. Works with Claude Desktop, Claude Web, ChatGPT, Cursor, VS Code",
    link: "https://github.com/dihannahdi/turath",
    chatSetup: "claude mcp add turath -- npx -y turath-mcp-server\n# Or via Streamable HTTP transport — see repo for hosted endpoint",
    codeSetup: "npx -y turath-mcp-server\n# Or install globally:\nnpm install -g turath-mcp-server\n# Then add to Claude:\nclaude mcp add turath -- turath-mcp-server",
    tags: ["arabic", "islamic", "books", "hadith", "tafsir", "fiqh", "quran", "classical", "search", "free", "turath"] },

  { id: 78, name: "brag", type: "Skill", category: "Dev Tools",
    desc: "Claude Code skill by Latent Spaces — turns the project you just built into a short shareable launch video with one command. Music, motion, and share copy included. Reads your code, plans a brag concept, scripts and storyboards, hands a composition brief to Hyperframes, renders, and writes share copy. Tone flags: --tone chaotic, --tone polished. Format: --format vertical",
    link: "https://github.com/latent-spaces/brag",
    chatSetup: "/plugin marketplace add latent-spaces/brag\n/plugin install brag@brag\n# Then in any project:\n/brag\n/brag --tone polished --format vertical",
    codeSetup: "npx skills add https://github.com/latent-spaces/brag --skill brag",
    tags: ["launch", "video", "demo", "share", "hyperframes", "motion", "storytelling", "marketing", "branding"] },

  { id: 79, name: "DeepSeek Harness", type: "Git Repo", category: "Engineering",
    desc: "DeepSeek's open-source MIT-licensed AI agent runtime — 207k+ GitHub stars in Aug 2026. Model-agnostic layer above the model: handles reasoning, tool use, memory, scheduling. Supports Claude, OpenAI, DeepSeek, Ollama, Bedrock, Google Vertex, Azure. Skill layer + MCP tool registry (all replaceable plugins). Claude Code and Codex fold in as ordinary plugins. Benchmarks published using Harness (Terminal Bench, DeepSWE)",
    link: "https://github.com/deepseek-ai/deepseek-harness",
    chatSetup: "",
    codeSetup: "git clone https://github.com/deepseek-ai/deepseek-harness\ncd deepseek-harness\n# Configure model adapter (Claude, OpenAI, Ollama, etc.)\n# Add MCP tool servers\n# Define skills as reusable agent behaviors\n# See .claude/skills for Claude integration",
    tags: ["agent-runtime", "model-agnostic", "orchestration", "mcp", "skill", "memory", "deepseek", "open-source"] },

  { id: 80, name: "Open Higgsfield", type: "Git Repo", category: "Video Analysis",
    desc: "Free, self-hosted open-source alternative to Higgsfield AI. Image + video generation from one prompt bar — 40+ text-to-video models, 60+ image-to-video models including Seedance, Kling, Wan, Flux, SDXL, Ideogram, Runway, Recraft. No subscription, no closed ecosystem. MIT licensed. Browser-based, no Node.js setup needed",
    link: "https://github.com/thehiggsfieldai/OpenHiggsfield",
    chatSetup: "",
    codeSetup: "# Browser-based — no install needed\n# Visit the hosted version or self-host:\ngit clone https://github.com/thehiggsfieldai/OpenHiggsfield\n# Bring your own API keys for each model\n# Or use: github.com/Autom8AI/Open-Higgsfield-AI (Muapi gateway version)",
    tags: ["video", "image", "ai-generation", "seedance", "kling", "flux", "sdxl", "self-hosted", "free", "multi-model", "open-source"] },

  { id: 81, name: "jev-trade ⚠️", type: "Git Repo", category: "AI & LLM",
    desc: "⚠️ Paper trading only — no broker connection, no real money. Market-data trading simulator powered by auditable Jev judgments. Freezes Jev's typed view of a stock before the outcome is known, applies deterministic risk + paper-trading rules, scores the result against simple baselines. A public experiment testing Jev decision quality on markets. Also: aowang-ai/jev-trade runs live on Hyperliquid (real trading, use with caution)",
    link: "https://github.com/rikkooo/jev-trade",
    chatSetup: "",
    codeSetup: "git clone https://github.com/rikkooo/jev-trade\n# Requires TYPESAFE_API_KEY for Jev\n# Paper trading simulator — no real orders placed\n# See README for setup and Evidence Lab docs",
    tags: ["trading", "simulation", "jev", "typesafe", "paper-trading", "market-data", "finance", "experiment"] },

  { id: 82, name: "TinyTTS", type: "Git Repo", category: "AI & LLM",
    desc: "Ultra-lightweight end-to-end text-to-speech model — 1.62M parameters, 3.4MB. Synthesizes ~5s of 44.1kHz natural speech in 92ms via ONNX (≈53× real-time on laptop CPU). No GPU needed. Runs fully local. Also: pschatzmann/TinyTTS is a pure C++ neural TTS for microcontrollers with no runtime dependencies",
    link: "https://github.com/tronghieuit/tiny-tts",
    chatSetup: "",
    codeSetup: "git clone https://github.com/tronghieuit/tiny-tts\n# ONNX runtime — pip install onnxruntime\n# Model: 3.4MB, runs on CPU\n# For microcontrollers: github.com/pschatzmann/TinyTTS (pure C++)",
    tags: ["tts", "local", "onnx", "lightweight", "cpu", "edge", "fast", "offline"] },

  { id: 83, name: "swarmLLM", type: "Git Repo", category: "AI & LLM",
    desc: "Peer-to-peer LLM inference across browser tabs — every device brings a slice, together they run the whole model. From-scratch WebGPU engine + WebRTC runtime split a 27B model over devices in a room. A 10KB activation vector passes between devices over direct WebRTC. Achieves 9 tok/s (16 tok/s with speculative decoding) on a GB10. Also: enapt/SwarmLLM is a decentralized P2P LLM network — single Rust binary, BitTorrent-inspired incentives, OpenAI-compatible API",
    link: "https://github.com/jm00517/swarmllm",
    chatSetup: "",
    codeSetup: "# Browser-based — open the URL in Chrome on each device\ngit clone https://github.com/jm00517/swarmllm\n# All devices in same room join the swarm via WebRTC\n# Each holds a slice of the 27B model\n\n# Rust/API alternative:\ngit clone https://github.com/enapt/SwarmLLM",
    tags: ["p2p", "distributed", "webgpu", "webrtc", "inference", "27b", "browser", "swarm", "decentralized", "local"] },

  { id: 84, name: "Omarchy", type: "Git Repo", category: "Dev Tools",
    desc: "Beautiful, agentic Linux by DHH (creator of Rails, Hey, Basecamp). Omakase Linux desktop on Arch + Hyprland + Quickshell — keyboard-first workstation with system-wide themes, packaged updates, and integrated coding agents (Claude, Codex, Grok, OpenRouter, Hermes). Agents can automate tasks and reshape the system itself. Also: omarchy-web (browser-based OS) and OmarchyOS (Android mobile). Free, open-source",
    link: "https://github.com/omacom/omarchy",
    chatSetup: "",
    codeSetup: "# Full install (Arch Linux required)\ngit clone https://github.com/omacom/omarchy\ncd omarchy && ./install.sh\n# Or see omarchy.org for guided setup\n\n# Web OS (runs in browser):\ngit clone https://github.com/wolferd-wolf/omarchy-web",
    tags: ["linux", "arch", "hyprland", "desktop", "keyboard-first", "dhh", "agent", "os", "coding-agent", "claude", "self-hosted"] },

  { id: 85, name: "Kev", type: "Git Repo", category: "AI & LLM",
    desc: "Open-source Jev-inspired decision model by Jared Palmer — LoRA adapter + small readout head on Qwen2.5-0.5B. Reads a document once and answers many typed questions in parallel in one forward pass (no decoding). Drop-in API replacement for TypeSafe's Jev: same TypeSafe SDK works unmodified with a base_url change. ~160ms on Apple M5, trains in ~1h45m. 79.7% accuracy vs Jev's 81.1% (in-distribution). Three question types: noul (yes/no), choice (2-255 options), score (ordered levels). Apache-2.0, free, runs fully local. Includes a playground + chess demo. Alternative to Laya (#70)",
    link: "https://github.com/jaredpalmer/kev",
    chatSetup: "",
    codeSetup: "git clone https://github.com/jaredpalmer/kev.git && cd kev\nuv sync --extra serve\n\n# Download weights (Qwen2.5-0.5B base)\nuv run --extra serve python -m kev.serve --run jaredpalmer/kev-0.5b --port 8009\n\n# Use TypeSafe SDK with local server:\n# client = TypeSafeClient(api_key=\"local\", base_url=\"http://127.0.0.1:8009\", model=\"kev-latest\")\n\n# Playground\ncd playground && npm install && npm run dev -- -p 3001",
    tags: ["decision-model", "jev-compatible", "lora", "qwen", "local", "free", "choice", "noul", "score", "typed", "apache2", "jaredpalmer"] },

  { id: 86, name: "MiroFish", type: "Skill", category: "AI & LLM",
    desc: "AI simulation chat for scenario prediction — turn text, PDF, MD, or TXT into graph building, multi-agent simulation, reporting, and follow-up chat in one continuous workflow. Extracts actors/relationships into a knowledge graph, runs personas across simulated social surfaces over multiple rounds, generates a prediction report (turning points, risks, confidence signals), then lets you keep asking questions against the generated world. Use cases: campaign pressure testing, pricing reaction modeling, policy stress tests, market narrative simulation. Web app, no install",
    link: "https://mirofish.homes",
    chatSetup: "# Web app — visit mirofish.homes\n# Start with a plain-language question\n# Optionally attach PDF, MD, or TXT as seed material\n# Workflow: seed → knowledge graph → agent simulation → prediction report → follow-up chat",
    codeSetup: "",
    tags: ["simulation", "prediction", "multi-agent", "scenario", "knowledge-graph", "persona", "narrative", "market", "policy", "web"] },

  { id: 87, name: "Herdr", type: "Git Repo", category: "Dev Tools",
    desc: "Terminal multiplexer rebuilt for AI coding agents — one sidebar shows every agent (Claude Code, Codex, Pi, OpenCode, Cursor, Devin, Kimi, and more) with live state: blocked / working / done / idle. Each agent gets its own real PTY pane, sessions survive detach/SSH, and a local Unix socket API lets agents create workspaces, split panes, spawn helpers, and control each other. v0.9 adds remote machine support so agents on different machines appear in the same sidebar. YC F26, $6M seed, ~15k ⭐. Free, open-source (Rust)",
    link: "https://github.com/ogulcancelik/herdr",
    chatSetup: "",
    codeSetup: "# macOS / Linux\nbrew install herdr\n# or\nmise use -g herdr\n# or\nnix run github:ogulcancelik/herdr\n\n# Windows\npowershell -ExecutionPolicy Bypass -c \"irm https://herdr.dev/install.ps1 | iex\"\n\n# Docs: https://herdr.dev/docs",
    tags: ["terminal", "multiplexer", "agent", "claude-code", "codex", "tmux", "pty", "ssh", "rust", "yc", "open-source", "agent-control"] },

  { id: 88, name: "dimensional-drawing", type: "Skill", category: "Design & Animation",
    desc: "Turns any UI component (repo file, Storybook story, URL, or screenshot) into a one-page, monochrome Apple-style technical spec drawing. Companion skill dimensional-drawing-motion animates the finished sheet into a ~10-second video via Claude Motion or headless Playwright + ffmpeg. MIT licensed, ~414 ⭐",
    link: "https://github.com/enesozturk/dimensional-drawing",
    chatSetup: "",
    codeSetup: "# Claude Code\nnpx skills add enesozturk/dimensional-drawing\n\n# Or both skills at once\nnpx skills add enesozturk/dimensional-drawing enesozturk/dimensional-drawing-motion\n\n# Claude.ai / Desktop: zip the skills/ folder and upload under Settings → Capabilities → Skills",
    tags: ["design", "apple", "technical-drawing", "spec", "svg", "animation", "motion", "monochrome", "components", "ui"] },

  { id: 89, name: "Rive MCP", type: "MCP", category: "Design & Animation",
    desc: "Official Rive MCP server — connects Claude to the Rive editor to edit scenes, state machines, and animations in-editor. Also: community rive-mcp (ODU33104) is editor-free with 32 tools for creating, inspecting, rendering, and live-previewing .riv files from Claude Code without opening Rive at all",
    link: "https://rive.app/docs/editor/ai/mcp",
    chatSetup: "# Official (in-editor)\n# Open Rive desktop app → enable MCP server (Early Access)\nclaude mcp add --transport http rive http://127.0.0.1:9791/mcp",
    codeSetup: "# Community (editor-free, 32 tools)\n/plugin marketplace add ODU33104/rive-mcp\n\n# Or official in-editor MCP:\n# Rive Desktop → Settings → MCP → Start server\nclaude mcp add --transport http rive http://127.0.0.1:9791/mcp",
    tags: ["rive", "animation", "state-machine", "interactive", "motion", "mcp", "official", "community", "riv"] },

  { id: 90, name: "MagicPath 💳", type: "Git Repo", category: "Design & Animation",
    desc: "💳 Freemium (Pro $29/mo). AI UI design tool on an infinite canvas — text prompt → high-quality UI screens + components. MagicPath 2.0 (May 2026) adds a multiplayer canvas where Claude Code, Codex, or Cursor agents build screens in parallel in real time. Exports production-ready React, TypeScript, and Tailwind CSS code. Also exports to Figma",
    link: "https://www.magicpath.ai/",
    chatSetup: "Web app — visit magicpath.ai\n# Prompt in plain language → AI generates screens\n# Connect Claude Code or Codex via the agent panel (MagicPath 2.0)",
    codeSetup: "# No local install — browser-based\n# Free tier available, Pro $29/mo\n# Agent integration: Claude Code / Codex drives the canvas via MagicPath 2.0 API",
    tags: ["ui", "design", "canvas", "multiplayer", "agent", "react", "tailwind", "figma", "code-export", "ai-design", "paid"] },

  { id: 91, name: "ribbon", type: "Git Repo", category: "Cowork",
    desc: "Slim status band above the Claude Code prompt — shows how much of your 7-day and 5-hour usage remains, reset times, and whether your prompt cache is warm or cold, plus what your next message will cost. Install once, applies to all projects. MIT licensed",
    link: "https://github.com/robonuggets/ribbon",
    chatSetup: "",
    codeSetup: "/plugin install ribbon --marketplace robonuggets/ribbon\n# Start a new Claude Code session to see the band",
    tags: ["usage", "tokens", "cache", "cost", "status", "claude-code", "plugin", "utility"] },

  { id: 92, name: "DigUp", type: "Git Repo", category: "Utility",
    desc: "On-device semantic file search for your computer — search photos, PDFs, docs, recordings, videos, and code by what's in them, not just the filename. Built on Google DeepMind's EmbeddingGemma 2. Runs fully locally on Mac (stable), Windows and Linux (beta). MIT licensed, ~5.3k ⭐. MCP server integration is a planned feature (issue #160)",
    link: "https://github.com/ARahim3/DigUp",
    chatSetup: "",
    codeSetup: "# Download from GitHub releases\ngit clone https://github.com/ARahim3/DigUp\n# See README for Mac/Windows/Linux install\n# macOS: Full release · Windows/Linux: Beta",
    tags: ["search", "semantic", "on-device", "local", "files", "pdf", "photos", "video", "gemma", "embeddings"] },

  { id: 93, name: "logo-design-skill", type: "Skill", category: "Design & Animation",
    desc: "Comprehensive logo design skill — brief → research → concepts → checkpoint (user picks direction) → production-ready SVG files + brand guidelines. Includes a 1,400+ classified SVG reference library to study construction and avoid look-alikes, plus dependency-free Python tools for SVG auditing, test sheets, presentation boards, and favicon/app-icon export. By Kaan Kızıltuğ. MIT licensed, ~5k ⭐",
    link: "https://github.com/kaankiziltug/logo-design-skill",
    chatSetup: "",
    codeSetup: "# Claude Code plugin\n/plugin marketplace add kaankiziltug/logo-design-skill\n\n# Or via skills CLI\nnpx skills add kaankiziltug/logo-design-skill\n\n# Lite version (no SVG library, smaller zip) also available in releases",
    tags: ["logo", "branding", "svg", "identity", "design", "reference", "icons", "favicon", "python", "audit"] },

  { id: 94, name: "simslim", type: "Git Repo", category: "Dev Tools",
    desc: "Run more iOS simulators on one Mac by disabling background daemons a simulator doesn't need. A fresh iOS simulator boots ~180 background services — simslim kills the ones it doesn't use, cutting each simulator's memory ~4×. Built by MobAI for running fleets of AI-agent-driven simulators (each one driven by its own Claude Code). Go, MIT licensed, ~3.2k ⭐",
    link: "https://github.com/MobAI-App/simslim",
    chatSetup: "",
    codeSetup: "# Homebrew (recommended)\nbrew install mobai-app/tap/simslim\n\n# Or Go install\ngo install github.com/mobai-app/simslim@latest\n\n# Requires: Xcode + iOS Simulator runtime ≥ 18.5\n# Persistent slimming needs the runtime installed, not just downloaded",
    tags: ["ios", "simulator", "xcode", "memory", "agent", "testing", "automation", "mobai", "claude-code", "go"] },

  { id: 95, name: "Ant Design CLI/MCP", type: "MCP", category: "Design & Animation",
    desc: "Official Ant Design MCP server + agent skill — 8 tools for component props, docs, demos, design tokens, changelogs, linting, and migration guides. Works offline with bundled metadata. Claude Code is a supported client. Companion skill teaches agents when to use each command. Part of @ant-design/cli ≥ v6.3.5",
    link: "https://github.com/ant-design/ant-design-cli",
    chatSetup: "antd setup --client claude\n# Configures MCP or skill mode for Claude automatically",
    codeSetup: "# Install CLI\nnpm install -g @ant-design/cli\n\n# Start MCP server\nantd mcp\n\n# Or install as skill\nnpx skills add ant-design/ant-design-cli\n\n# Query a component\nantd info Button",
    tags: ["ant-design", "antd", "components", "mcp", "skill", "docs", "tokens", "linting", "migration", "react", "offline", "official"] },

  { id: 96, name: "UI Builder", type: "Git Repo", category: "Design & Animation",
    desc: "Open-source Figma-style drag & drop visual editor that drops into your React app — uses your existing components (shadcn/ui, Chakra UI, or any library), lets non-developers build pages and dashboards, and saves layouts as plain JSON for easy versioning. Stack: React + shadcn/ui + Tailwind + Zustand + Zod. Now part of the BTST full-stack toolkit",
    link: "https://github.com/olliethedev/ui-builder",
    chatSetup: "",
    codeSetup: "npm install ui-builder\n# Or follow the quick-start guide:\n# https://www.uibuilder.app/docs/quick-start\n\n# Integrates with Next.js, React Router, TanStack Start",
    tags: ["drag-drop", "visual-editor", "react", "shadcn", "tailwind", "json", "cms", "no-code", "components", "open-source"] },

  { id: 97, name: "FluidVoice", type: "Git Repo", category: "Utility",
    desc: "Fastest macOS on-device dictation app — Parakeet, Nemotron, or Whisper models run fully locally. No cloud, no account, no word limits. Writes to any app. Free, GPL v3, ~12.5k ⭐. Windows + iOS TestFlight available. Android + Linux on waitlist. Useful for voice-to-Claude-Code workflows",
    link: "https://github.com/altic-dev/FluidVoice",
    chatSetup: "",
    codeSetup: "# macOS (Homebrew)\nbrew install --cask fluidvoice\n\n# Or download DMG from GitHub releases\n# Requires macOS 15+ / Apple Silicon\n# Windows: see GitHub releases · iOS: TestFlight",
    tags: ["voice", "dictation", "stt", "whisper", "parakeet", "local", "offline", "macos", "no-cloud", "free", "gpl"] },

  { id: 98, name: "stageshow", type: "Skill", category: "Design & Animation",
    desc: "Benji Taylor's (X head of design) skill for building faux product UI and animated demos — cursor animations, bento grids, React kits. 7-step workflow in SKILL.md, gold examples, self-check scripts. MIT licensed",
    link: "https://github.com/benjitaylor/skills/tree/main/stageshow",
    chatSetup: "",
    codeSetup: "npx skills add benjitaylor/skills --skill stageshow",
    tags: ["demo", "animation", "ui", "bento", "react", "cursor", "faux-product", "staging", "presentation"] },

  { id: 99, name: "unslop", type: "Skill", category: "Design & Animation",
    desc: "Turns vibecoded, AI-looking UI into a designed interface — audits for purple gradients, glows, emoji labels, shouty copy, and uneven spacing, sets a design direction from your product, then fixes the screen pass by pass. Works on React, Vue, Svelte, Tailwind, or plain HTML/CSS. CC-BY-4.0, ~3.7k ⭐",
    link: "https://github.com/heydamir/unslop",
    chatSetup: "",
    codeSetup: "# Claude Code\n# Copy the skill folder into .claude/skills/ (project) or ~/.claude/skills/ (global)\n# Then run: /unslop",
    tags: ["ui", "design", "anti-slop", "audit", "vibecode", "gradient", "polish", "react", "tailwind", "svelte"] },

  { id: 100, name: "emilkowalski/skills (full)", type: "Skill", category: "Design & Animation",
    desc: "10+ design-engineering skills by Emil Kowalski (250k+ installs) — includes animate (easing/duration rules), review-animations (strict motion audit), find-animation-opportunities, mobile-native (web-to-app polish), prototype (multi-version UI switcher), apple-design (#58), and more. Install the full set at once",
    link: "https://github.com/emilkowalski/skills",
    chatSetup: "",
    codeSetup: "npx skills@latest add emilkowalski/skills\n# Installs all ~11 skills at once\n# Or install individually:\nnpx skills add emilkowalski/skills --skill animate\nnpx skills add emilkowalski/skills --skill review-animations\nnpx skills add emilkowalski/skills --skill mobile-native\nnpx skills add emilkowalski/skills --skill prototype",
    tags: ["design", "animation", "motion", "polish", "mobile", "prototype", "review", "easing", "emilkowalski", "collection"] },

  { id: 101, name: "ghidra-mcp", type: "MCP", category: "Security",
    desc: "Production-ready MCP server giving Claude 193+ tools for Ghidra binary analysis — decompile functions, run/manage scripts, cross-binary documentation transfer via SHA-256 function hashing, P-code emulation, and debugger integration via TraceRmi. One prompt → Claude lists functions, decompiles main(), and explains the binary",
    link: "https://github.com/bethington/ghidra-mcp",
    chatSetup: "",
    codeSetup: "# Requires Ghidra installed\n# Run the setup script from the repo root\n# ./setup.sh (Linux/macOS) or setup.ps1 (Windows)\n# Then add as MCP in Claude Code:\nclaude mcp add ghidra -- <path-to-server>\n# See CLAUDE.md in repo for full setup",
    tags: ["ghidra", "reverse-engineering", "binary", "decompile", "mcp", "security", "malware", "elf", "pe", "analysis"] },

  { id: 102, name: "BLA", type: "MCP", category: "Security",
    desc: "Blind LLM Agents — defensive shield that protects your binaries, Electron apps, JS bundles, Python, and WebAssembly against AI reverse-engineering agents. Injects adversarial patterns to poison context windows, exhaust token budgets, and induce hallucinations during automated code analysis. Installs as Claude Code MCP + skill. MIT licensed",
    link: "https://github.com/qybaihe/bla",
    chatSetup: "",
    codeSetup: "npx bla-agents setup\n# Registers BLA as MCP + skill with Claude Code, Cursor, Codex, Gemini CLI\n# Then use bla protect <binary/bundle> to add adversarial defense to your artifacts",
    tags: ["security", "defense", "reverse-engineering", "anti-rea", "binary", "electron", "webassembly", "mcp", "skill", "protection"] },

  { id: 103, name: "floorplan", type: "Git Repo", category: "Engineering",
    desc: "Claude Code / Codex plugin that reads your codebase and draws an interactive, plain-English map of every part, file, and web request — with health checks for exposed secrets and open DB rules. Also maps what needs to be built from a PRD. Exports as single HTML file. Runs 100% locally, ~1.6k ⭐",
    link: "https://github.com/haydenschmitty/floorplan",
    chatSetup: "",
    codeSetup: "claude plugin marketplace add haydenschmitty/floorplan\nclaude plugin install floorplan@floorplan\n# Or Codex: codex plugin marketplace add haydenschmitty/floorplan",
    tags: ["codebase", "map", "architecture", "diagram", "health-check", "prd", "planning", "interactive", "claude-code", "plugin"] },

  { id: 104, name: "Elephant-Goldfish Model", type: "Skill", category: "Engineering",
    desc: "Google's internal AI coding workflow (Apache 2.0) — Elephant holds full project context and authors the design doc; Goldfish reviewers start fresh each review and catch assumptions the author stopped noticing. Three commands: egm-brainstorm → egm-draft → egm-review. Used daily by 1000s of Googlers. Not an officially supported Google product",
    link: "https://github.com/google/elephant-goldfish-model",
    chatSetup: "",
    codeSetup: "# Claude Code\ngit clone https://github.com/google/elephant-goldfish-model\n# Follow README to wire egm-brainstorm, egm-draft, egm-review into Claude Code\n# Or use Google Antigravity plugin (native support)",
    tags: ["design-doc", "review", "workflow", "brainstorm", "google", "draft", "assumptions", "goldfish", "elephant", "engineering"] },

  { id: 105, name: "Coolify", type: "Git Repo", category: "Infrastructure",
    desc: "Open-source, self-hostable PaaS alternative to Vercel, Heroku & Netlify — deploy static sites, databases, full-stack apps, and 360+ one-click services on your own servers. Git push deploys, PR previews, rollbacks, webhooks. Managed via dashboard, API, CLI, or MCP. Apache 2.0",
    link: "https://github.com/coollabsio/coolify",
    chatSetup: "",
    codeSetup: "# Self-hosted install (one command)\ncurl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash\n# Then visit http://your-server:8000\n# MCP: connect via Coolify API from Claude Code",
    tags: ["paas", "self-hosted", "deploy", "vercel-alternative", "heroku-alternative", "docker", "databases", "mcp", "open-source", "infrastructure"] },

  { id: 106, name: "earshot", type: "MCP", category: "AI & LLM",
    desc: "Ears for coding agents — gives Claude the ability to listen to, review, and create sound. CLI + MCP server + two agent skills (earshot and real-sound). Includes a 201-sound code-generated library, sfx timing to exact frames, and an optional Gemini-backed audio critique. CPU-only, open source, ~3k ⭐",
    link: "https://github.com/Leonxlnx/earshot",
    chatSetup: "claude mcp add earshot -- earshot mcp\n# Check with /mcp in Claude Code\n# Skills: earshot (describe/find/create sound) + real-sound (code-generated SFX)",
    codeSetup: "pip install earshot\n# Add MCP:\nclaude mcp add earshot -- earshot mcp\n# Install skills:\nnpx skills add Leonxlnx/earshot",
    tags: ["audio", "sound", "sfx", "mcp", "skill", "critique", "video", "earshot", "cpu", "open-source", "generative-audio"] },

  { id: 107, name: "memvid", type: "Git Repo", category: "AI & LLM",
    desc: "Single-file AI memory layer inspired by video encoding — stores, indexes, and retrieves knowledge from one .mv2 file with hybrid lexical + semantic search. Drop-in replacement for RAG pipelines. +35% SOTA on LoCoMo (project's own claim). Apache 2.0",
    link: "https://github.com/memvid/memvid",
    chatSetup: "",
    codeSetup: "pip install memvid\n# or\nuv pip install memvid\n\n# Usage:\n# from memvid import MemVid\n# mv = MemVid()\n# mv.add(\"your knowledge here\")\n# results = mv.search(\"query\")",
    tags: ["memory", "rag", "search", "hybrid", "semantic", "lexical", "knowledge", "single-file", "embeddings", "retrieval"] },

  { id: 108, name: "LEANN", type: "Git Repo", category: "AI & LLM",
    desc: "MLSys 2026 Best Paper — on-device private RAG with 97% storage savings vs standard vector DBs. HNSW + DiskANN backends, incremental adds/removes, hybrid vector + BM25 search. Code-focused MCP server and multimodal (image-text via CLIP) on roadmap. `uv pip install leann`. Apache 2.0",
    link: "https://github.com/StarTrail-org/LEANN",
    chatSetup: "",
    codeSetup: "uv pip install leann\n# DiskANN extra (better performance):\nuv pip install \"leann[cpu]\"\n# macOS extra setup needed — see README\n\n# Usage:\n# from leann import LEANN\n# db = LEANN()\n# db.add(documents)\n# db.search(\"query\")",
    tags: ["rag", "vector-db", "hnsw", "diskann", "bm25", "hybrid", "local", "private", "on-device", "embeddings", "mlsys", "efficient"] },

  { id: 109, name: "paul-graham-skills", type: "Skill", category: "AI & LLM",
    desc: "5 behavioral discipline skills distilled from ~37 Paul Graham essays — each a SKILL.md you load into Claude Code. Includes \"discover-not-persuade\" (don't switch modes under pressure) and 4 others. Apache 2.0",
    link: "https://github.com/WinterDDo/paul-graham-skills",
    chatSetup: "",
    codeSetup: "git clone https://github.com/WinterDDo/paul-graham-skills\n# Copy individual skill directories into ~/.claude/skills/\n# Claude auto-discovers them at session start",
    tags: ["paul-graham", "essays", "behavior", "discipline", "mindset", "founder", "discover", "execution", "principles"] },

  { id: 110, name: "3d-model-anything", type: "Git Repo", category: "Design & Animation",
    desc: "iPhone LiDAR scan + photos → editable Three.js 3D room scene, powered by an AI coding agent (Claude Code or Codex). Includes iPhone capture app, Three.js viewer, and a scan-to-threejs agent skill. Agent renders from same camera positions as reference photos and iterates. MIT licensed",
    link: "https://github.com/wesbos/3d-model-anything",
    chatSetup: "",
    codeSetup: "# Install the agent skill\nnpx skills add wesbos/3d-model-anything --skill scan-to-threejs\n\n# Workflow:\n# 1. Scan a room with the 3D Model Anything iPhone app\n# 2. Export the scan\n# 3. Ask Claude: \"Run scan-to-threejs on this export\"\n# See wesbos.com/3d-model-anything for full tutorial",
    tags: ["lidar", "ios", "threejs", "3d", "room", "scan", "reconstruction", "skill", "claude-code", "codex"] },

  { id: 111, name: "browsentic", type: "Git Repo", category: "Dev Tools",
    desc: "Agentic browser harness — AI side panel + orb in your own logged-in Chrome, Edge, Arc, Brave, or Firefox, driven by Claude Code, Codex, or Antigravity. No separate API key needed. Also runs as MCP server so any MCP client can share the same browser session. Apache 2.0",
    link: "https://github.com/imshaikot/browsentic",
    chatSetup: "claude mcp add browsentic -- browsentic mcp\n# Then start a new session (existing sessions won't have Browsentic tools)\n# Side panel: install browser extension from Chrome/Firefox store",
    codeSetup: "npm install -g browsentic\n# Add MCP:\nclaude mcp add browsentic -- browsentic mcp\n# Or install browser extension for side panel:\n# Chrome/Edge: Web Store · Firefox: Add-ons",
    tags: ["browser", "automation", "side-panel", "mcp", "claude-code", "codex", "chrome", "firefox", "agent", "harness", "no-api"] },

  { id: 112, name: "Hallmark", type: "Skill", category: "Design & Animation",
    desc: "Anti-AI-slop design skill by Nutlope (Hassan El Mghari) — makes AI-generated UIs look made, not generated. 48 design themes, automated checks, and three commands: /hallmark (new page from prompt), /hallmark redesign <path> (rebuild keeping content + wiring), /hallmark audit <path> (report only). Powered by Together AI. MIT licensed, 31k+ ⭐",
    link: "https://github.com/nutlope/hallmark",
    chatSetup: "",
    codeSetup: "npx skills add nutlope/hallmark -g\n# -g installs for every project\n# Then:\n# /hallmark — design a new page\n# /hallmark redesign <path> — redesign existing page\n# /hallmark audit <path> — audit only",
    tags: ["design", "anti-slop", "ui", "themes", "audit", "redesign", "codex", "cursor", "claude-code", "together-ai"] },

  { id: 113, name: "Unsloth", type: "Git Repo", category: "AI & LLM",
    desc: "Fast LLM fine-tuning — 2–5× faster, 70% less VRAM than standard training. Supports 500+ open-source models (LLaMA, Mistral, Qwen, Phi, Gemma, DeepSeek, vision, embedding, TTS). Methods: LoRA, QLoRA, 4-bit, SFT, DPO, ORPO, GRPO, full fine-tuning, RL. Can fine-tune 8B models on a single 12 GB GPU. Includes Unsloth Studio (web UI). Apache 2.0, 35k+ ⭐",
    link: "https://github.com/unslothai/unsloth",
    chatSetup: "",
    codeSetup: "pip install unsloth\n# Or with extras:\npip install \"unsloth[colab-new] @ git+https://github.com/unslothai/unsloth.git\"\n# Run notebooks on Google Colab or local GPU",
    tags: ["llm", "fine-tuning", "lora", "qlora", "training", "gpu", "llama", "mistral", "qwen", "deepseek", "rl", "dpo", "grpo", "open-source"] },

  { id: 114, name: "Postiz", type: "Git Repo", category: "Marketing",
    desc: "The ultimate agentic social media scheduling platform — schedule, automate, and analyze posts across Instagram, YouTube, LinkedIn, X/Twitter, TikTok, Facebook, Pinterest, Threads, Reddit, Bluesky, Slack, Discord, Mastodon and more. AI content generation, team collaboration, MCP server, public API, N8N/Make/Zapier integration. Self-hosted = unlimited channels, posts, and team members. AGPL-3.0, 40k+ ⭐",
    link: "https://github.com/gitroomhq/postiz-app",
    chatSetup: "",
    codeSetup: "# Docker (recommended)\ngit clone https://github.com/gitroomhq/postiz-app\ncd postiz-app\ncp .env.example .env  # edit with your keys\ndocker compose up -d\n# Or see: https://docs.postiz.com/quickstart\n# MCP: https://postiz.com/mcp",
    tags: ["social", "scheduling", "instagram", "twitter", "linkedin", "tiktok", "facebook", "bluesky", "threads", "reddit", "mcp", "api", "team", "self-hosted", "automation", "n8n"] },

  { id: 115, name: "GameDev Resources", type: "Git Repo", category: "Collections",
    desc: "Curated list of game development resources covering 2D/3D engines & frameworks (Godot, Unity, Phaser, Three.js, Bevy, Raylib…), free/paid assets, audio tools, pixel editors, spritesheet tools, terrain generators, tile/level editors, game source code (Doom, Quake, Diablo…), design tools, tutorials, and game jams. 6.9k ⭐",
    link: "https://github.com/kavex/gamedev-resources",
    chatSetup: "",
    codeSetup: "# Browse the README for resource lists\ngit clone https://github.com/kavex/gamedev-resources",
    tags: ["gamedev", "collection", "engines", "assets", "godot", "unity", "phaser", "threejs", "bevy", "raylib", "pixel-art", "tutorials", "game-jam", "2d", "3d"] },

  { id: 116, name: "system_prompts_leaks ⚠️", type: "Git Repo", category: "Security",
    desc: "⚠️ Grey-area — extracted system prompts, not officially released. Full system prompts of 30+ AI tools: ChatGPT, Claude, Gemini, Grok, OpenAI Codex, Claude Code, Google Antigravity, Cursor, Perplexity, DeepSeek, Qwen, Kimi, Replit, Lovable and more. Every version since May 2025, updated daily. CC0-1.0 public domain, 71.1k ⭐",
    link: "https://github.com/asgeirtj/system_prompts_leaks",
    chatSetup: "",
    codeSetup: "git clone https://github.com/asgeirtj/system_prompts_leaks\n# Browse by tool name in the repo\n# Updated daily automatically",
    tags: ["system-prompts", "leaked", "chatgpt", "claude", "gemini", "grok", "cursor", "perplexity", "deepseek", "transparency", "reverse-engineering", "ai-safety"] },

  { id: 117, name: "CL4R1T4S ⚠️", type: "Git Repo", category: "Security",
    desc: "⚠️ Grey-area — extracted system prompts, not officially released. By Pliny the Liberator (elder-plinius, TIME100 AI 2025) — leaked system prompts for ChatGPT, Claude, Gemini, Grok, Perplexity, Cursor, Lovable, Replit and more, 51.5k ⭐. Same author's other repos: L1B3RT4S (jailbreak prompts, 22k ⭐), T3MP3ST (autonomous red-teaming platform, 6.6k ⭐), OBLITERATUS (Python red-team toolkit, 8.9k ⭐)",
    link: "https://github.com/elder-plinius/CL4R1T4S",
    chatSetup: "",
    codeSetup: "git clone https://github.com/elder-plinius/CL4R1T4S\n# See also:\n# github.com/elder-plinius/L1B3RT4S  — jailbreak prompts\n# github.com/elder-plinius/T3MP3ST   — red-team platform\n# github.com/elder-plinius/OBLITERATUS — Python toolkit",
    tags: ["system-prompts", "leaked", "jailbreak", "red-team", "chatgpt", "claude", "gemini", "grok", "transparency", "pliny", "ai-safety", "security-research"] },

  { id: 118, name: "Skillry 💳", type: "Git Repo", category: "Collections",
    desc: "💳 Paid — skill and prompt library with curated Claude skills and video walkthroughs including Opus 5.5 demos",
    link: "https://skillry.dev",
    chatSetup: "",
    codeSetup: "# Visit https://skillry.dev/ai-videos/opus-5-5 for video walkthroughs",
    tags: ["skill", "prompt", "library", "claude", "opus", "video", "paid"] },

  { id: 119, name: "21st.dev", type: "Git Repo", category: "Design & Animation",
    desc: "AI-ready UI component registry — ship polished React components built for AI-assisted development",
    link: "https://21st.dev",
    chatSetup: "",
    codeSetup: "npx shadcn@latest add \"https://21st.dev/r/[component]\"",
    tags: ["ui", "components", "react", "shadcn", "ai-ready", "registry"] },

  { id: 120, name: "Supahero", type: "Git Repo", category: "Design & Animation",
    desc: "Hero section design inspiration library — curated collection of landing-page hero patterns for rapid reference",
    link: "https://supahero.io",
    chatSetup: "",
    codeSetup: "# Browse at https://supahero.io — no install needed",
    tags: ["hero", "landing-page", "design", "inspiration", "ui"] },

  { id: 121, name: "WhatShips", type: "Git Repo", category: "Marketing",
    desc: "2,000+ startup launch videos from X — curated library of real product launches to study shipping strategies",
    link: "https://whatships.com",
    chatSetup: "",
    codeSetup: "# Browse at https://whatships.com — no install needed",
    tags: ["launches", "startup", "twitter", "video", "marketing", "inspiration"] },

  { id: 122, name: "Motion.dev", type: "Git Repo", category: "Design & Animation",
    desc: "Open-source animation library for React, JS and Vue (formerly Framer Motion) — gestures, layout animations, scroll effects",
    link: "https://motion.dev",
    chatSetup: "",
    codeSetup: "npm install motion",
    tags: ["animation", "react", "vue", "framer-motion", "gsap", "scroll", "gesture"] },

  { id: 123, name: "JoyAI-Video-Edit", type: "Git Repo", category: "Video Analysis",
    desc: "Real-time streaming AI video editing — text-driven edits on live video via HuggingFace inference, 2k ⭐",
    link: "https://github.com/jd-opensource/JoyAI-Video-Edit",
    chatSetup: "",
    codeSetup: "git clone https://github.com/jd-opensource/JoyAI-Video-Edit",
    tags: ["video", "realtime", "streaming", "editing", "huggingface", "text-to-edit"] },

  { id: 124, name: "Instagram Agent Skill", type: "Skill", category: "Marketing",
    desc: "13 Claude skills for Instagram — automate posting, caption writing, hashtag research, analytics, and DM workflows",
    link: "https://github.com/Jakeschincariol/instagram-agent-skill",
    chatSetup: "",
    codeSetup: "git clone https://github.com/Jakeschincariol/instagram-agent-skill ~/.claude/skills/instagram",
    tags: ["instagram", "social", "automation", "captions", "hashtags", "skill"] },

  { id: 125, name: "ClaudeAnimationBase", type: "Git Repo", category: "Design & Animation",
    desc: "Hand-painted cartoon animation starter kit with p5.js — generative art and animation base used with Claude, 2.7k ⭐",
    link: "https://github.com/JohnHeibel/ClaudeAnimationBase",
    chatSetup: "",
    codeSetup: "git clone https://github.com/JohnHeibel/ClaudeAnimationBase",
    tags: ["animation", "p5js", "generative-art", "cartoon", "creative-coding", "claude"] },

  { id: 126, name: "agent-desktop", type: "Git Repo", category: "Dev Tools",
    desc: "Computer use CLI for AI agents via accessibility tree — Vercel Labs tool enabling agents to control the desktop, 21.6k ⭐",
    link: "https://github.com/vercel-labs/agent-desktop",
    chatSetup: "",
    codeSetup: "npx agent-desktop",
    tags: ["computer-use", "accessibility", "cli", "agent", "desktop", "vercel"] },

  { id: 127, name: "ClearCam", type: "Git Repo", category: "Security",
    desc: "Self-hosted AI security camera NVR with real-time object detection — runs locally on Mac/Linux, 2k ⭐",
    link: "https://github.com/roryclear/clearcam",
    chatSetup: "",
    codeSetup: "git clone https://github.com/roryclear/clearcam && cd clearcam && pip install -r requirements.txt",
    tags: ["security", "camera", "nvr", "object-detection", "self-hosted", "privacy", "local"] },

  { id: 128, name: "Kubai Icons", type: "Skill", category: "Design & Animation",
    desc: "Claude skill for generating animated SVG icons on demand — describe the icon, get back polished SVG with animation",
    link: "https://github.com/kubai087/kubai-icons",
    chatSetup: "",
    codeSetup: "git clone https://github.com/kubai087/kubai-icons ~/.claude/skills/kubai-icons",
    tags: ["icons", "svg", "animated", "skill", "claude", "design"] },

  { id: 129, name: "Pinky", type: "Git Repo", category: "Utility",
    desc: "Let AI agents use your phone, with you in the loop — by DIYgod, bridges AI agents to your mobile device safely",
    link: "https://github.com/DIYgod/pinky",
    chatSetup: "",
    codeSetup: "git clone https://github.com/DIYgod/pinky",
    tags: ["phone", "mobile", "agent", "computer-use", "ios", "android", "control"] },

  { id: 130, name: "UI-TARS Desktop", type: "Git Repo", category: "Engineering",
    desc: "Open-source multimodal AI agent stack by ByteDance — connects cutting-edge AI models and agent infra, 39.6k ⭐",
    link: "https://github.com/bytedance/UI-TARS-desktop",
    chatSetup: "",
    codeSetup: "git clone https://github.com/bytedance/UI-TARS-desktop",
    tags: ["agent", "multimodal", "bytedance", "computer-use", "desktop", "ai-stack", "gui"] },

  { id: 131, name: "Mercury Agent", type: "Git Repo", category: "AI & LLM",
    desc: "Soul-driven AI agent with permission-hardened tools, token budgets, and multi-channel access — runs 24/7 from CLI, Telegram or more",
    link: "https://github.com/cosmicstack-labs/mercury-agent",
    chatSetup: "",
    codeSetup: "git clone https://github.com/cosmicstack-labs/mercury-agent",
    tags: ["agent", "telegram", "cli", "24/7", "permissions", "token-budget", "multi-channel"] },

  { id: 132, name: "Sophon-Realtime", type: "Git Repo", category: "AI & LLM",
    desc: "Open full-duplex voice model family — hears tone, laughs and sighs in replies. #1 open model on VoiceBench. Apache-2.0, 32B",
    link: "https://github.com/adventists-ai/sophon-realtime",
    chatSetup: "",
    codeSetup: "pip install sophon-realtime && sophon-realtime serve",
    tags: ["voice", "full-duplex", "realtime", "speech", "tts", "stt", "llm", "open-source"] },

  { id: 133, name: "EG2 Transcribe", type: "Git Repo", category: "Utility",
    desc: "EmbeddingGemma 2 turned into speech-to-text — transcribes 1 hour of audio in 13 seconds on base MacBook Air. Free Mac app",
    link: "https://eg2.haku.sh",
    chatSetup: "",
    codeSetup: "# Download free Mac app at https://eg2.haku.sh/download (macOS 14+, Apple Silicon)",
    tags: ["stt", "macos", "local", "fast", "gemma", "on-device", "free"] },

  { id: 134, name: "Reverse Engineer Marketing", type: "MCP", category: "Marketing",
    desc: "Paste a URL, get the whole marketing machine — paid ads, SEO, social, founders, funnel. CLI + MCP server + local web app",
    link: "https://github.com/dansugc/reverse-engineer-marketing",
    chatSetup: "claude mcp add reverse-engineer-marketing -- npx -y reverse-engineer-marketing mcp",
    codeSetup: "npx reverse-engineer-marketing <domain>",
    tags: ["marketing", "competitor-analysis", "ads", "seo", "mcp", "cli", "growth", "spy"] },

  { id: 135, name: "p5.brush", type: "Git Repo", category: "Design & Animation",
    desc: "Natural drawing for p5.js — pencils, markers, watercolor, oil paint and more. Brush Maker with live preview included",
    link: "https://github.com/acamposuribe/p5.brush",
    chatSetup: "",
    codeSetup: "npm install p5.brush",
    tags: ["p5js", "drawing", "generative-art", "watercolor", "brush", "creative-coding", "canvas"] },

  { id: 136, name: "AndroidAutoMaker", type: "Git Repo", category: "Dev Tools",
    desc: "Make any app run on Android Auto — takes an APK/XAPK and prepares it as a parked game on your car screen",
    link: "https://github.com/malebuffy/AndroidAutoMaker",
    chatSetup: "",
    codeSetup: "git clone https://github.com/malebuffy/AndroidAutoMaker && npm install && npm start",
    tags: ["android", "android-auto", "car", "apk", "sideload", "mobile"] },

  { id: 137, name: "Genex Desktop", type: "Git Repo", category: "Dev Tools",
    desc: "Open-source AI desktop app for game dev — agents build, test and iterate in Unreal Engine, Unity, Godot or Three.js. 842 ⭐",
    link: "https://genex.games/desktop",
    chatSetup: "",
    codeSetup: "# Download at https://genex.games/desktop (macOS, Linux, Windows) | github.com/genex-games/genex-desktop",
    tags: ["gamedev", "unreal", "unity", "godot", "agent", "open-source", "desktop"] },

  { id: 138, name: "motionmaxxing", type: "Skill", category: "Design & Animation",
    desc: "Looksmaxxing for motion graphics — Claude Code skill that turns AI slop videos into films that look motion-designer-made. 117 ⭐",
    link: "https://github.com/Tejashmakwana/motionmaxxing",
    chatSetup: "",
    codeSetup: "git clone https://github.com/Tejashmakwana/motionmaxxing ~/.claude/skills/motionmaxxing && bash ~/.claude/skills/motionmaxxing/install.sh",
    tags: ["motion-graphics", "animation", "skill", "video", "gsap", "claude-code", "design"] },

  { id: 139, name: "Cloud Mail", type: "Git Repo", category: "Infrastructure",
    desc: "Cloudflare-based self-hosted email service — send/receive with attachments, RBAC, Workers AI for OTP recognition. 14.6k ⭐",
    link: "https://github.com/maillab/cloud-mail",
    chatSetup: "",
    codeSetup: "git clone https://github.com/maillab/cloud-mail && cd cloud-mail && npm install",
    tags: ["email", "cloudflare", "workers", "self-hosted", "smtp", "infrastructure", "d1"] },

  { id: 140, name: "Caldo Skills", type: "Skill", category: "Dev Tools",
    desc: "Caldo plugin marketplace for Claude Code — includes untangle-codebase skill that maps and cleans up messy codebases for agents. 44 ⭐",
    link: "https://github.com/caldoai/skills",
    chatSetup: "/plugin marketplace add caldoai/skills",
    codeSetup: "npx skills add caldoai/skills",
    tags: ["skill", "codebase", "agent", "plugin", "marketplace", "refactor", "claude-code"] },

  { id: 141, name: "Orion 💳", type: "Git Repo", category: "Marketing",
    desc: "💳 SaaS — predicts where each visitor looked from session replays with no webcam, scores every visit for friction. by Paradigm Machines",
    link: "https://app.paradigmmachines.ai",
    chatSetup: "",
    codeSetup: "# SaaS — sign up at https://app.paradigmmachines.ai",
    tags: ["analytics", "ux", "heatmap", "gaze", "session-replay", "friction", "saas", "paid"] },

  { id: 142, name: "cpui", type: "Git Repo", category: "Dev Tools",
    desc: "Build native desktop apps in Rust, rendered entirely on the CPU (no GPU needed). Immediate-mode GUI framework with built-in icons. Apache-2.0, 363 ⭐",
    link: "https://github.com/DEEIX-AI/cpui",
    chatSetup: "",
    codeSetup: "git clone https://github.com/DEEIX-AI/cpui\n# See repo README for setup",
    tags: ["rust", "gui", "desktop", "framework", "ui", "cpu", "immediate-mode"] },

  { id: 143, name: "Cheip OS", type: "Git Repo", category: "Utility",
    desc: "Recycle your old phone — a Rust OS on mainline Linux + postmarketOS for phones and tablets that stopped getting updates (incl. Lumia / Windows Phone). GPL-3.0, 861 ⭐",
    link: "https://github.com/cheipstudio-cmyk/cheip-os",
    chatSetup: "",
    codeSetup: "git clone https://github.com/cheipstudio-cmyk/cheip-os\n# See repo README for setup",
    tags: ["os", "mobile-linux", "postmarketos", "rust", "e-waste", "phone", "open-source"] },

  { id: 144, name: "mcpfs (OpenAI)", type: "MCP", category: "Dev Tools",
    desc: "Official OpenAI MCP filesystem tools written in Rust — gives agents file read/write/search over MCP. Apache-2.0, new (33 ⭐)",
    link: "https://github.com/openai/mcpfs",
    chatSetup: "",
    codeSetup: "git clone https://github.com/openai/mcpfs\n# See repo README for setup",
    tags: ["mcp", "filesystem", "files", "rust", "openai", "official"] },

  { id: 145, name: "Sculta", type: "MCP", category: "Design & Animation",
    desc: "1.2 MB pure-Rust rewrite of headless Blender built for AI agents — 3D B-rep/CAD modeling engine, CLI and MCP server. Exports glTF, STEP, 3MF. GPL-3.0, 12.3k ⭐",
    link: "https://github.com/wrong-nebula/sculta",
    chatSetup: "",
    codeSetup: "git clone https://github.com/wrong-nebula/sculta\n# See repo README for setup",
    tags: ["3d", "cad", "blender", "mcp", "rust", "gltf", "step", "agent"] },

  { id: 146, name: "OpenAEO", type: "Skill", category: "Marketing",
    desc: "Get your product recommended by ChatGPT, Claude, Gemini, Perplexity & Google AI. Skill runs a full AEO audit — builds buyer questions, scores mentions vs competitors, checks AI crawler access, then a ranked fix list + drafts pages. Plus a free AEO knowledge base. No API keys. MIT, 628 ⭐ (by Jam)",
    link: "https://github.com/wespreadjam/openaeo",
    chatSetup: "/plugin marketplace add wespreadjam/openaeo\n/plugin install openaeo@jam\n# Then: \"run an OpenAEO audit for example.com\"",
    codeSetup: "claude plugin marketplace add wespreadjam/openaeo\nclaude plugin install openaeo@jam",
    tags: ["aeo", "geo", "seo", "ai-search", "marketing", "audit", "competitor", "free"] },

  { id: 147, name: "It", type: "Git Repo", category: "Dev Tools",
    desc: "Lets an AI agent (Claude Code, Codex, OpenCode) put a live, interactive page on any screen you own and brings what you do on it back into the conversation — human-in-the-loop agent UI, local-first. 182 ⭐",
    link: "https://github.com/Aaryan-Kapoor/it",
    chatSetup: "",
    codeSetup: "git clone https://github.com/Aaryan-Kapoor/it\n# See repo README for setup\n# Site: https://itcan.do",
    tags: ["agent-ui", "human-in-the-loop", "claude-code", "codex", "local", "interactive"] },

  { id: 148, name: "Material 3 Expressive Skill", type: "Skill", category: "Design & Animation",
    desc: "Agent skill for designing, building and reviewing UIs with Material 3 Expressive across Android (Compose), Flutter, Web — theming, motion, adaptive layouts, accessibility. MIT, 45 ⭐",
    link: "https://github.com/asimawdah/material-expressive-skill",
    chatSetup: "",
    codeSetup: "npx skills add asimawdah/material-expressive-skill",
    tags: ["material-design", "android", "flutter", "jetpack-compose", "design", "skill", "accessibility"] },

  { id: 149, name: "Flux TTS (Deepgram) 💳", type: "Git Repo", category: "AI & LLM",
    desc: "💳 Paid API — Deepgram's conversation-native text-to-speech for real-time voice agents. Keeps tone/pacing across turns, native barge-in handling, ~80ms to first audio. WebSocket /v2/speak, works with Pipecat; cloud or self-hosted",
    link: "https://developers.deepgram.com/docs/flux-tts/overview",
    chatSetup: "",
    codeSetup: "# API — get a key at https://deepgram.com\n# Quickstart: https://developers.deepgram.com/docs/flux-tts/quickstart",
    tags: ["tts", "voice", "voice-agent", "realtime", "deepgram", "api", "paid"] },

  { id: 150, name: "lemo-opuscar", type: "Skill", category: "Video Analysis",
    desc: "Claude Code skill for short films with NO video model — 51 film styles, each a style prompt + a demo film made entirely in code (canvas/Three.js/ffmpeg) by Claude Opus 5.5, plus directing guides. Great for launch/promo videos. MIT, 4.6k ⭐",
    link: "https://github.com/lemomo-ai/lemo-opuscar",
    chatSetup: "",
    codeSetup: "npx skills add lemomo-ai/lemo-opuscar",
    tags: ["video", "short-film", "motion-graphics", "threejs", "ffmpeg", "claude-code", "skill", "launch"] },

  { id: 151, name: "Code with Beto Skills", type: "Skill", category: "Mobile Dev",
    desc: "Agent skills and plugins to help mobile devs ship better React Native / Expo apps faster. MIT, 160 ⭐",
    link: "https://github.com/code-with-beto/skills",
    chatSetup: "",
    codeSetup: "npx skills add code-with-beto/skills",
    tags: ["expo", "react-native", "mobile", "skill"] },

  { id: 152, name: "Swift iOS Skills", type: "Skill", category: "Mobile Dev",
    desc: "86 agent skills for iOS 26+ with Swift 6.3 — Liquid Glass, Foundation Models, StoreKit 2, SwiftData, concurrency. No deprecated patterns. 1.3k ⭐",
    link: "https://github.com/dpearson2699/swift-ios-skills",
    chatSetup: "",
    codeSetup: "npx skills add dpearson2699/swift-ios-skills --all",
    tags: ["ios", "swift", "swiftui", "apple", "mobile", "skill"] },

  { id: 153, name: "ASO Skills", type: "Skill", category: "Marketing",
    desc: "App Store Optimization skills — keyword research, metadata optimization, competitor analysis and app growth for indie devs. Works with Claude Code/Cursor. MIT, 2.2k ⭐ (by Appeeky)",
    link: "https://github.com/appeeky/aso-skills",
    chatSetup: "",
    codeSetup: "npx skills add appeeky/aso-skills",
    tags: ["aso", "app-store", "marketing", "keywords", "mobile", "growth", "skill"] },

  { id: 154, name: "App Store Preflight", type: "Skill", category: "Mobile Dev",
    desc: "Scans iOS/macOS projects for App Store rejection patterns before you submit. MIT, 1.4k ⭐",
    link: "https://github.com/truongduy2611/app-store-preflight-skills",
    chatSetup: "",
    codeSetup: "npx skills add truongduy2611/app-store-preflight-skills",
    tags: ["ios", "macos", "app-store", "review", "submission", "skill"] },

  { id: 155, name: "SwiftUI Pro", type: "Skill", category: "Mobile Dev",
    desc: "Paul Hudson's (Hacking with Swift) SwiftUI skill — targets the mistakes LLMs actually make: deprecated API, VoiceOver, performance, navigation, state. iOS 26+. Also SwiftData/Concurrency/Testing Pro siblings. MIT, 6.6k ⭐",
    link: "https://github.com/twostraws/swiftui-agent-skill",
    chatSetup: "/plugin marketplace add twostraws/SwiftUI-Agent-Skill\n/plugin install swiftui-pro@swiftui-agent-skill",
    codeSetup: "npx skills add https://github.com/twostraws/swiftui-agent-skill --skill swiftui-pro",
    tags: ["swiftui", "ios", "swift", "apple", "accessibility", "skill"] },

  { id: 156, name: "Expo Skills (official)", type: "Skill", category: "Mobile Dev",
    desc: "Official Expo agent skills for Expo projects and EAS (build, submit, update). MIT, 4.2k ⭐",
    link: "https://github.com/expo/skills",
    chatSetup: "",
    codeSetup: "npx skills add expo/skills",
    tags: ["expo", "react-native", "eas", "mobile", "official", "skill"] },

  { id: 157, name: "Android Skills (official)", type: "Skill", category: "Mobile Dev",
    desc: "Google's official Android agent skills — Compose, navigation, CameraX, Wear, XR, TV, cars, Play, performance, AGP 9 upgrade, R8. Focused where LLMs underperform. Apache-2.0, 10.2k ⭐",
    link: "https://github.com/android/skills",
    chatSetup: "/plugin marketplace add android/skills\n/plugin install android-skills@android-skills",
    codeSetup: "android skills add --all",
    tags: ["android", "jetpack-compose", "kotlin", "mobile", "official", "google", "skill"] },

  { id: 158, name: "OpenGame", type: "Git Repo", category: "Dev Tools",
    desc: "\"Unity & Unreal for AI agents\" — turns Claude Code, Codex, DeepSeek etc. into a game studio with 100+ viral games to remix. Publish 3D & mini-games to TikTok, WeChat, Telegram, itch.io. Apache-2.0, 307 ⭐",
    link: "https://github.com/nexu-io/opengame",
    chatSetup: "",
    codeSetup: "git clone https://github.com/nexu-io/opengame\n# See repo README for setup",
    tags: ["gamedev", "mini-games", "threejs", "claude-code", "mcp", "agent"] },

  { id: 159, name: "OCRia-nano-1 (LiteParse)", type: "Git Repo", category: "AI & LLM",
    desc: "LlamaIndex's 8.1M-param open-weights OCR model — fast document parsing (text, tables, layout) on your CPU, ~426ms/page, multilingual incl. RTL/Arabic. Outputs Markdown/JSON via the open-source LiteParse parser",
    link: "https://github.com/run-llama/liteparse",
    chatSetup: "",
    codeSetup: "pip install liteparse\nlit models pull ocria-nano\nlit parse doc.pdf --format markdown",
    tags: ["ocr", "pdf", "document-parsing", "local", "cpu", "llamaindex", "tables"] },

  { id: 160, name: "fastlane", type: "Git Repo", category: "Mobile Dev",
    desc: "The classic tool to automate building and releasing iOS and Android apps — screenshots, code signing, TestFlight/Play uploads, metadata. MIT, 42.5k ⭐",
    link: "https://github.com/fastlane/fastlane",
    chatSetup: "",
    codeSetup: "brew install fastlane\n# then in your app folder:\nfastlane init",
    tags: ["ios", "android", "release", "automation", "ci", "app-store", "screenshots"] },

  { id: 161, name: "ZONOS3-Mini", type: "Git Repo", category: "AI & LLM",
    desc: "Zyphra's compact zero-shot voice-cloning TTS — real-time and on-device (MLX/GGML), strong voice control. MIT, 409 ⭐",
    link: "https://github.com/zyphra/zonos3-mini",
    chatSetup: "",
    codeSetup: "git clone https://github.com/Zyphra/ZONOS3-Mini\n# See repo README for setup",
    tags: ["tts", "voice-cloning", "on-device", "local", "mlx", "voice"] },

  { id: 162, name: "Open Vision Banana", type: "Git Repo", category: "AI & LLM",
    desc: "Open recipe for turning pretrained image-to-image generators into unified models for visual perception, generation and editing. Research code, 78 ⭐",
    link: "https://github.com/OpenVisionBanana/OpenVisionBanana",
    chatSetup: "",
    codeSetup: "git clone https://github.com/OpenVisionBanana/OpenVisionBanana\n# See repo README for setup",
    tags: ["image", "image-editing", "ai-generation", "vision", "research"] },

  { id: 163, name: "Depth Pro 2 (Apple)", type: "Git Repo", category: "AI & LLM",
    desc: "Apple research model — sharp, temporally consistent metric depth from a single image or video. Useful for 3D/VFX. 147 ⭐ (Apple sample-code license)",
    link: "https://github.com/apple-aiml-research/ml-depth-pro-2",
    chatSetup: "",
    codeSetup: "git clone https://github.com/apple-aiml-research/ml-depth-pro-2\n# See repo README for setup",
    tags: ["depth-estimation", "3d", "video", "apple", "vision", "research"] },

  { id: 164, name: "Modern Web Guidance (Google Chrome)", type: "Skill", category: "Engineering",
    desc: "Official Google Chrome guidance that keeps your coding agent up to date with the latest web platform best practices. Apache-2.0, 21.5k ⭐",
    link: "https://github.com/googlechrome/modern-web-guidance",
    chatSetup: "",
    codeSetup: "git clone https://github.com/GoogleChrome/modern-web-guidance\n# See repo README for setup\n# Docs: https://goo.gle/modern-web-guidance",
    tags: ["web", "best-practice", "frontend", "chrome", "google", "official"] },

  { id: 165, name: "SkillOpt (Microsoft)", type: "Git Repo", category: "AI & LLM",
    desc: "Microsoft text-space optimizer that trains reusable natural-language skills for agents — edits a skill from run trajectories, keeps changes only if validation improves, outputs a deployable best_skill.md. MIT, 19k ⭐",
    link: "https://github.com/microsoft/skillopt",
    chatSetup: "",
    codeSetup: "git clone https://github.com/microsoft/SkillOpt\n# See repo README for setup",
    tags: ["skill", "optimization", "agent", "self-improving", "microsoft"] },

  { id: 166, name: "Astryx (Meta)", type: "Git Repo", category: "Design & Animation",
    desc: "Meta's open-source design system — fully customizable and agent-ready components. MIT, 14.5k ⭐",
    link: "https://github.com/meta/astryx",
    chatSetup: "",
    codeSetup: "git clone https://github.com/meta/astryx\n# See repo README for setup\n# Docs: http://astryx.atmeta.com",
    tags: ["design-system", "components", "ui", "react", "meta", "agent-ready"] },

  { id: 167, name: "MarkItDown (Microsoft)", type: "Git Repo", category: "Utility",
    desc: "Microsoft Python tool that converts almost any file to clean, LLM-ready Markdown — PDF, Word, PowerPoint, Excel, HTML, CSV/JSON/XML, EPUB, ZIP, images, audio, YouTube URLs. Keeps headings, lists, tables and links. CLI + Python API + markitdown-mcp server for agents. Optional OCR plugin and Azure add-ons (paid). MIT",
    link: "https://github.com/microsoft/markitdown",
    chatSetup: "",
    codeSetup: "pip install 'markitdown[all]'\nmarkitdown file.pdf -o file.md",
    tags: ["markdown", "pdf", "docx", "pptx", "xlsx", "conversion", "document-parsing", "mcp", "microsoft", "llm"] },

  { id: 168, name: "TokenEconomizer (Microsoft)", type: "Git Repo", category: "AI & LLM",
    desc: "Microsoft research — black-box cost control for coding agents: learns from past runs to cut token spend without touching the agent internals. Apache-2.0, 959 ⭐",
    link: "https://github.com/microsoft/TokenEconomizer",
    chatSetup: "",
    codeSetup: "git clone https://github.com/microsoft/TokenEconomizer\n# See repo README for setup",
    tags: ["tokens", "cost", "coding-agent", "optimization", "microsoft", "research"] },

  { id: 169, name: "Reverse API Engineer ⚠️", type: "Git Repo", category: "Dev Tools",
    desc: "⚠️ Check each site's terms before using its private API. Turns any website into a typed API client (10 languages): drive a browser, it captures the HAR traffic, your agent writes the client. Works with Claude Code, Cursor, Copilot, OpenCode. Runs locally, MIT",
    link: "https://github.com/kalil0321/reverse-api-engineer",
    chatSetup: "",
    codeSetup: "uv tool install reverse-api-engineer\n# Docs: https://reverseapi.dev/docs/",
    tags: ["api", "reverse-engineering", "har", "scraping", "claude-code", "typed-client", "local"] },

  { id: 170, name: "Phonon TTS (Gradium)", type: "Git Repo", category: "AI & LLM",
    desc: "Tiny open on-device text-to-speech (~40M params) now in 15 languages incl. Arabic — #1 on Hugging Face Open TTS Leaderboard for most of them. Runs on phone, laptop CPU or in a browser tab, ~5ms to first audio, voice cloning. Rust runtime (ptts) for Python, npm, Swift, Android, Docker. Weights CC BY-NC (non-commercial; English 31M is Apache-2.0)",
    link: "https://huggingface.co/gradium/phonon-40m-ar",
    chatSetup: "",
    codeSetup: "uvx ptts --model hf://gradium/phonon-40m-ar --lang ar --quant q8 \"مرحبًا من فونون.\" -o speech.wav\n# All languages: https://huggingface.co/collections/gradium/phonon",
    tags: ["tts", "arabic", "on-device", "local", "voice", "voice-cloning", "multilingual", "non-commercial"] },

  { id: 171, name: "Open Bot Avatar", type: "Git Repo", category: "Design & Animation",
    desc: "A JSON spec + renderer for interactive, animated SVG avatars for AI agents and bots. MIT, 157 ⭐",
    link: "https://github.com/DominikScholz/open-bot-avatar",
    chatSetup: "",
    codeSetup: "git clone https://github.com/DominikScholz/open-bot-avatar\n# See repo README for setup\n# Demo: https://dominikscholz.github.io/open-bot-avatar/",
    tags: ["avatar", "agent", "animation", "svg", "json", "bot"] },

  { id: 172, name: "MCP SuperAssistant-G ⚠️", type: "MCP", category: "Dev Tools",
    desc: "⚠️ Drives the Gemini web app through a browser extension — may conflict with Google's ToS. Turns Gemini Web & Google AI Studio into a local coding agent via MCP: read/edit local projects, run commands, auto-loop tool calls. GPL-3.0, 893 ⭐",
    link: "https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G",
    chatSetup: "",
    codeSetup: "git clone https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G\n# See repo README for setup",
    tags: ["mcp", "gemini", "chrome-extension", "coding-agent", "mcp-client", "browser"] },

  { id: 173, name: "DevPik Open Source Picks", type: "Git Repo", category: "Collections",
    desc: "Website with plain-English write-ups of notable GitHub repos — what each does, how to install it, and whether it's worth your time. Same site has 50+ free dev tools (JSON formatter, regex tester…)",
    link: "https://www.devpik.com/open-source",
    chatSetup: "",
    codeSetup: "# Website — browse at https://www.devpik.com/open-source",
    tags: ["collection", "open-source", "reviews", "directory", "free"] },

  { id: 174, name: "PoseWear", type: "Git Repo", category: "Design & Animation",
    desc: "Pose, outfit & portrait reference library with bilingual (EN/中文) prompts and in-browser AI virtual try-on (Gemini, GPT-Image, Seedream). PWA, MIT, 343 ⭐",
    link: "https://github.com/atuizz/posewear",
    chatSetup: "",
    codeSetup: "# Web app: https://posewear.pages.dev\ngit clone https://github.com/atuizz/posewear\n# See repo README for setup",
    tags: ["pose-reference", "fashion", "virtual-try-on", "prompt", "image", "ai-generation"] },

  { id: 175, name: "SpriteCast", type: "Skill", category: "Dev Tools",
    desc: "Claude Code plugin that draws game sprites at your game's exact camera angle in your art style — props, 8-direction walking characters, characters seated on your own furniture (3D-guided). Isometric-friendly. MIT, 308 ⭐",
    link: "https://github.com/Sunghwan0112/spritecast",
    chatSetup: "",
    codeSetup: "git clone https://github.com/Sunghwan0112/spritecast\n# See repo README for setup",
    tags: ["gamedev", "sprites", "sprite-sheet", "isometric", "pixel-art", "claude-code", "plugin"] },

  { id: 176, name: "motlab", type: "Skill", category: "Video Analysis",
    desc: "Video as code — canvas scenes rendered with WebCodecs in headless Chrome, a review viewer, and agent skills that build the video from your reference clips/images. Good for promo & motion-graphics videos. MIT, 107 ⭐",
    link: "https://github.com/staryone/motlab",
    chatSetup: "",
    codeSetup: "git clone https://github.com/staryone/motlab\n# See repo README for setup",
    tags: ["video", "motion-graphics", "canvas", "webcodecs", "claude-code", "skill", "launch"] },

  { id: 177, name: "rust-anything", type: "Skill", category: "Engineering",
    desc: "Rewrite your app in Rust one piece at a time, checked against the original's recorded behavior at every step. Works on CLIs, HTTP servers and libraries in TypeScript, Python, C, Go, Ruby, Java. Agent skills + MCP for Claude Code/Codex. MIT, 412 ⭐",
    link: "https://github.com/erkamyaman/rust-anything",
    chatSetup: "",
    codeSetup: "npx rust-anything\n# npm: https://www.npmjs.com/package/rust-anything",
    tags: ["rust", "migration", "rewrite", "performance", "claude-code", "codex", "mcp"] },
]
// ───────────────────────────────────────────────────────────────────────────

const TYPE_META = {
  'Skill':    { icon: '⚡', light: 'bg-violet-100 text-violet-700', dark: 'bg-violet-900 text-violet-300' },
  'MCP':      { icon: '🔌', light: 'bg-emerald-100 text-emerald-700', dark: 'bg-emerald-900 text-emerald-300' },
  'Git Repo': { icon: '🗃️', light: 'bg-amber-100 text-amber-700', dark: 'bg-amber-900 text-amber-300' },
}

const CAT_COLORS_LIGHT = {
  dot: ['bg-violet-400','bg-blue-400','bg-emerald-400','bg-amber-400','bg-pink-400','bg-cyan-400','bg-orange-400','bg-indigo-400','bg-teal-400','bg-red-400','bg-gray-400'],
  badge: ['bg-violet-100 text-violet-700','bg-blue-100 text-blue-700','bg-emerald-100 text-emerald-700','bg-amber-100 text-amber-700','bg-pink-100 text-pink-700','bg-cyan-100 text-cyan-700','bg-orange-100 text-orange-700','bg-indigo-100 text-indigo-700','bg-teal-100 text-teal-700','bg-red-100 text-red-700','bg-gray-100 text-gray-700'],
}
const CAT_COLORS_DARK = {
  dot: ['bg-violet-500','bg-blue-500','bg-emerald-500','bg-amber-500','bg-pink-500','bg-cyan-500','bg-orange-500','bg-indigo-500','bg-teal-500','bg-red-500','bg-gray-500'],
  badge: ['bg-violet-900 text-violet-300','bg-blue-900 text-blue-300','bg-emerald-900 text-emerald-300','bg-amber-900 text-amber-300','bg-pink-900 text-pink-300','bg-cyan-900 text-cyan-300','bg-orange-900 text-orange-300','bg-indigo-900 text-indigo-300','bg-teal-900 text-teal-300','bg-red-900 text-red-300','bg-gray-800 text-gray-300'],
}

function useCatIndex(categories, cat) {
  return categories.indexOf(cat) % 11
}

function SetupBlock({ label, icon: Icon, content, dark }) {
  if (!content) return null
  return (
    <div className={`mt-2 rounded-xl p-3 ${dark ? 'bg-gray-800' : 'bg-white bg-opacity-70'}`}>
      <div className="flex items-center gap-1.5 mb-1.5">
        <Icon size={13} className={dark ? 'text-gray-400' : 'text-gray-500'} />
        <span className={`text-xs font-semibold uppercase tracking-wide ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{label}</span>
      </div>
      <pre className={`text-xs whitespace-pre-wrap font-mono leading-relaxed ${dark ? 'text-gray-200' : 'text-gray-700'}`}>{content}</pre>
    </div>
  )
}

function ToolCard({ tool, categories, dark, onDelete }) {
  const [open, setOpen] = useState(false)
  const idx = useCatIndex(categories, tool.category)
  const dots = dark ? CAT_COLORS_DARK.dot : CAT_COLORS_LIGHT.dot
  const badges = dark ? CAT_COLORS_DARK.badge : CAT_COLORS_LIGHT.badge
  const typeMeta = TYPE_META[tool.type] || TYPE_META['MCP']
  const typeBadge = dark ? typeMeta.dark : typeMeta.light
  const cardBg = dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
  const nameCl = dark ? 'text-gray-100' : 'text-gray-900'
  const descCl = dark ? 'text-gray-400' : 'text-gray-500'
  const tagCl = dark ? 'bg-gray-700 text-gray-400 border-gray-600' : 'bg-gray-50 text-gray-400 border-gray-200'

  return (
    <div className={`rounded-2xl border ${cardBg} p-4 mb-3`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5 flex-1 min-w-0">
          <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1.5 ${dots[idx]}`} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`font-semibold text-base ${nameCl}`}>{tool.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badges[idx]}`}>{tool.category}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeBadge}`}>{typeMeta.icon} {tool.type}</span>
            </div>
            {!open && tool.desc && <p className={`text-sm mt-0.5 line-clamp-1 ${descCl}`}>{tool.desc}</p>}
          </div>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <button onClick={() => onDelete(tool.id)} className={`p-1.5 rounded-lg transition-colors ${dark ? 'text-gray-600 hover:text-red-400 hover:bg-gray-700' : 'text-gray-300 hover:text-red-400 hover:bg-red-50'}`}>
            <Trash2 size={14} />
          </button>
          <button onClick={() => setOpen(o => !o)} className={`p-1.5 rounded-lg transition-colors ${dark ? 'text-gray-500 hover:bg-gray-700' : 'text-gray-400 hover:bg-gray-100'}`}>
            {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <div className={`mt-3 pl-5 space-y-1 border-l-2 ${dark ? 'border-gray-700' : 'border-gray-100'}`}>
          {tool.desc && <p className={`text-sm ${descCl}`}>{tool.desc}</p>}
          {tool.link && (
            <a className="flex items-center gap-1.5 text-sm text-blue-400 break-all mt-1">
              <Link size={13} className="flex-shrink-0" />
              <span className="underline underline-offset-2">{tool.link}</span>
            </a>
          )}
          <SetupBlock label="Claude Chat setup" icon={MessageSquare} content={tool.chatSetup} dark={dark} />
          <SetupBlock label="Claude Code setup" icon={Terminal} content={tool.codeSetup} dark={dark} />
          {tool.tags && tool.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {tool.tags.map(tag => (
                <span key={tag} className={`text-xs px-2 py-0.5 rounded-full border ${tagCl}`}>#{tag}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function AddToolModal({ categories, dark, onAdd, onClose }) {
  const [form, setForm] = useState({ name: '', type: 'MCP', category: '', desc: '', link: '', chatSetup: '', codeSetup: '', tags: '' })
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  function submit() {
    if (!form.name.trim() || !form.category.trim()) return
    onAdd({
      name: form.name.trim(),
      type: form.type,
      category: form.category.trim(),
      desc: form.desc.trim(),
      link: form.link.trim(),
      chatSetup: form.chatSetup.trim(),
      codeSetup: form.codeSetup.trim(),
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
    })
    onClose()
  }

  const overlayBg = 'bg-black bg-opacity-60'
  const modalBg = dark ? 'bg-gray-900' : 'bg-white'
  const inputCl = `w-full rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-indigo-400 ${dark ? 'bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-500' : 'border-gray-200 text-gray-900 placeholder-gray-400'} border`
  const labelCl = `text-xs font-semibold uppercase tracking-wide mb-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`
  const headCl = dark ? 'text-gray-100' : 'text-gray-900'

  return (
    <div className={`fixed inset-0 ${overlayBg} flex items-end z-50`}>
      <div className={`${modalBg} w-full rounded-t-2xl p-5 pb-8 max-h-screen overflow-y-auto`}>
        <div className="flex justify-between items-center mb-5">
          <span className={`text-lg font-bold ${headCl}`}>Add Tool</span>
          <button onClick={onClose} className={`p-2 rounded-full ${dark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'}`}><X size={18} /></button>
        </div>
        <div className="space-y-4">
          <div>
            <p className={labelCl}>Name *</p>
            <input className={inputCl} placeholder="e.g. Firecrawl, n8n, Linear MCP…" value={form.name} onChange={e => set('name', e.target.value)} />
          </div>

          <div>
            <p className={labelCl}>Type</p>
            <div className="flex gap-2">
              {['Skill', 'MCP', 'Git Repo'].map(t => (
                <button key={t} onClick={() => set('type', t)}
                  className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-colors ${form.type === t ? 'bg-indigo-600 text-white' : dark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'}`}>
                  {TYPE_META[t].icon} {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className={labelCl}>Category *</p>
            <input className={inputCl} placeholder="e.g. Web Scraping, AI Tools, Dev…" value={form.category} onChange={e => set('category', e.target.value)} list="cats-list" />
            <datalist id="cats-list">{categories.map(c => <option key={c} value={c} />)}</datalist>
          </div>

          <div>
            <p className={labelCl}>Description</p>
            <textarea className={`${inputCl} resize-none`} placeholder="What does it do?" rows={2} value={form.desc} onChange={e => set('desc', e.target.value)} />
          </div>

          <div>
            <p className={labelCl}>Link / URL</p>
            <input className={inputCl} placeholder="https://github.com/…" value={form.link} onChange={e => set('link', e.target.value)} />
          </div>

          <div>
            <p className={labelCl}>Claude Chat setup</p>
            <textarea className={`${inputCl} resize-none font-mono text-sm`} placeholder="Steps or config to add in Claude.ai…" rows={3} value={form.chatSetup} onChange={e => set('chatSetup', e.target.value)} />
          </div>

          <div>
            <p className={labelCl}>Claude Code setup</p>
            <textarea className={`${inputCl} resize-none font-mono text-sm`} placeholder="npx / config snippet for Claude Code…" rows={3} value={form.codeSetup} onChange={e => set('codeSetup', e.target.value)} />
          </div>

          <div>
            <p className={labelCl}>Tags (comma-separated)</p>
            <input className={inputCl} placeholder="scraping, ai, automation…" value={form.tags} onChange={e => set('tags', e.target.value)} />
          </div>

          <button onClick={submit} className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-base mt-2">
            Add Tool
          </button>
        </div>
      </div>
    </div>
  )
}

export default function MyToolsDashboard() {
  const [tools, setTools] = useState(INITIAL_TOOLS)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [dark, setDark] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const [nextId, setNextId] = useState(100)

  const allCategories = useMemo(() => [...new Set(tools.map(t => t.category))].sort(), [tools])

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return tools.filter(t => {
      const matchType = typeFilter === 'All' || t.type === typeFilter
      const matchSearch = !q ||
        t.name.toLowerCase().includes(q) ||
        (t.desc || '').toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        (t.tags || []).some(tag => tag.includes(q))
      return matchType && matchSearch
    })
  }, [tools, search, typeFilter])

  const grouped = useMemo(() => {
    const map = {}
    filtered.forEach(t => {
      if (!map[t.category]) map[t.category] = []
      map[t.category].push(t)
    })
    return map
  }, [filtered])

  function addTool(data) {
    setTools(prev => [...prev, { id: nextId, ...data }])
    setNextId(n => n + 1)
  }

  function deleteTool(id) {
    setTools(prev => prev.filter(t => t.id !== id))
  }

  const counts = { All: filtered.length, Skill: filtered.filter(t => t.type === 'Skill').length, MCP: filtered.filter(t => t.type === 'MCP').length, 'Git Repo': filtered.filter(t => t.type === 'Git Repo').length }

  // theme classes
  const bg = dark ? 'bg-gray-950 min-h-screen' : 'bg-gray-50 min-h-screen'
  const headerGrad = dark ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-indigo-600 to-indigo-800'
  const titleCl = dark ? 'text-gray-100' : 'text-white'
  const subtitleCl = dark ? 'text-gray-500' : 'text-indigo-200'
  const searchBg = dark ? 'bg-gray-800 border border-gray-700' : 'bg-white bg-opacity-15'
  const searchText = dark ? 'text-gray-200 placeholder-gray-600' : 'text-white placeholder-indigo-300'
  const tabBar = dark ? 'bg-gray-900 border-b border-gray-800 sticky top-0 z-10' : 'bg-white border-b border-gray-100 sticky top-0 z-10'
  const tabActive = 'bg-indigo-600 text-white'
  const tabInactive = dark ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'
  const catLabelIdx = (cat) => allCategories.indexOf(cat) % 11
  const catBadges = dark ? CAT_COLORS_DARK.badge : CAT_COLORS_LIGHT.badge
  const sectionCountCl = dark ? 'text-gray-600' : 'text-gray-400'
  const emptyIconCl = dark ? 'text-gray-700' : 'text-gray-300'
  const emptyTextCl = dark ? 'text-gray-500' : 'text-gray-400'

  return (
    <div className={bg}>
      {/* Header */}
      <div className={`${headerGrad} px-4 pt-10 pb-5`}>
        <div className="flex justify-between items-start mb-1">
          <h1 className={`text-2xl font-bold ${titleCl}`}>My Tools</h1>
          <button onClick={() => setDark(d => !d)}
            className={`p-2.5 rounded-xl transition-colors ${dark ? 'bg-gray-700 text-yellow-400' : 'bg-white bg-opacity-20 text-white'}`}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        <p className={`text-sm mb-5 ${subtitleCl}`}>
          {tools.length} tool{tools.length !== 1 ? 's' : ''} · {tools.filter(t=>t.type==='Skill').length} skills · {tools.filter(t=>t.type==='MCP').length} MCPs · {tools.filter(t=>t.type==='Git Repo').length} repos
        </p>
        <div className={`flex items-center gap-3 rounded-2xl px-4 py-3 ${searchBg}`}>
          <Search size={18} className={subtitleCl} />
          <input
            className={`bg-transparent text-base flex-1 focus:outline-none ${searchText}`}
            placeholder="Search name, tag, category…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button onClick={() => setSearch('')}><X size={16} className={subtitleCl} /></button>}
        </div>
      </div>

      {/* Filter tabs */}
      <div className={`flex gap-2 px-4 py-3 ${tabBar}`}>
        {['All', 'Skill', 'MCP', 'Git Repo'].map(f => (
          <button key={f} onClick={() => setTypeFilter(f)}
            className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-colors ${typeFilter === f ? tabActive : tabInactive}`}>
            {f === 'Skill' ? '⚡' : f === 'MCP' ? '🔌' : f === 'Git Repo' ? '🗃️' : ''}
            {' '}{f === 'Git Repo' ? 'Repos' : f}
            {' '}<span className="opacity-60">({counts[f]})</span>
          </button>
        ))}
      </div>

      {/* Tool list */}
      <div className="px-4 py-4 pb-28">
        {tools.length === 0 ? (
          <div className="text-center py-20">
            <div className={`text-5xl mb-4`}>🧰</div>
            <p className={`text-base font-semibold mb-1 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>No tools yet</p>
            <p className={`text-sm ${emptyTextCl}`}>Tap + to add your first tool</p>
          </div>
        ) : Object.keys(grouped).length === 0 ? (
          <div className="text-center py-16">
            <Search size={36} className={`mx-auto mb-3 ${emptyIconCl}`} />
            <p className={`text-base ${emptyTextCl}`}>No results for "{search}"</p>
          </div>
        ) : (
          Object.entries(grouped).sort(([a], [b]) => a.localeCompare(b)).map(([cat, items]) => (
            <div key={cat} className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${catBadges[catLabelIdx(cat)]}`}>{cat}</span>
                <span className={`text-xs ${sectionCountCl}`}>{items.length}</span>
              </div>
              {items.map(tool => (
                <ToolCard key={tool.id} tool={tool} categories={allCategories} dark={dark} onDelete={deleteTool} />
              ))}
            </div>
          ))
        )}
      </div>

      {/* FAB */}
      <div className="fixed bottom-6 right-4 z-20">
        <button onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white pl-4 pr-5 py-4 rounded-2xl shadow-xl font-semibold text-base">
          <Plus size={20} /> Add Tool
        </button>
      </div>

      {showAdd && <AddToolModal categories={allCategories} dark={dark} onAdd={addTool} onClose={() => setShowAdd(false)} />}
    </div>
  )
}
