# Environment Setup & Infrastructure

**Duration: 40 Minutes** | This is the foundation - take your time!

---

## 🎯 Setup Goals

By the end of this section, you will have:

- ✅ Node.js & npm installed and verified
- ✅ Playwright installed with browsers
- ✅ A working test project structure
- ✅ AI CLI configured (environment variables)
- ✅ (Optional) Obsidian vault for prompt notes

---

## 📦 Step 1: Node.js & npm

### Check if Installed

Open your terminal and run:

```bash
node --version
npm --version
```

### If Not Installed

1. Go to [https://nodejs.org/](https://nodejs.org/)
2. Download the **LTS** version (v18+ recommended)
3. Install with defaults
4. Verify in terminal:

```bash
node --version
# Should show v18.x.x or higher

npm --version
# Should show 9.x.x or higher
```

---

## 🎭 Step 2: Initialize Playwright Project

### Create New Project

```bash
# Navigate to your workspace
cd AI-QA-Automation-Workshop
mkdir my-tests
cd my-tests

# Initialize with Playwright
npm init playwright@latest
```

### What This Does

```
┌─────────────────────────────────────────────────────┐
│ npm init playwright@latest creates:                │
├─────────────────────────────────────────────────────┤
│ 📁 my-tests/                                        │
│    ├── 📄 package.json                              │
│    ├── 📄 playwright.config.ts                      │
│    ├── 📁 tests/                                   │
│    │   └── 📄 example.spec.ts                      │
│    └── 📁 node_modules/                             │
└─────────────────────────────────────────────────────┘
```

### Answer the Prompts

When asked, select:

```
? Do you want to install Playwright browsers? (Y/n) → Y
? Install Playwright operating system dependencies? (y/N) → Y (or N on Windows)
```

### Verify Installation

```bash
npx playwright test
```

You should see:

```
✓ 1 test passed (2s)
```

---

## 🔗 Step 3: AI Connection Engine

### Configure API Access

AI tools need environment variables to work with CLI tools.

#### Option A: Claude CLI

1. Install Claude CLI
2. Set environment variable:

**Windows (PowerShell):**
```powershell
$env:ANTHROPIC_API_KEY="your-key-here"
```

**Windows (CMD):**
```cmd
set ANTHROPIC_API_KEY=your-key-here
```

#### Option B: OpenAI

```powershell
$env:OPENAI_API_KEY="your-key-here"
```

#### Option C: Local AI (Ollama)

```powershell
$env:OLLAMA_BASE_URL="http://localhost:11434"
```

### Test AI Connection

```bash
# Test with a simple prompt
echo "Write a simple hello world in JavaScript" | npx anthropic-cli
```

---

## 📓 Step 4: Obsidian Setup (Optional)

For storing prompt templates and notes.

### Why Obsidian?

- Markdown-based notes
- Links between concepts
- Searchable knowledge base
- Perfect for prompt libraries

### Setup

1. Download [Obsidian](https://obsidian.md/)
2. Create new vault: `AI-QA-Prompts`
3. Enable "Daily Notes" plugin

### Recommended Structure

```
AI-QA-Prompts/
├── 📁 Prompts/
│   ├── 📄 login-flows.md
│   ├── 📄 selectors.md
│   └── 📄 api-testing.md
├── 📁 Templates/
│   ├── 📄 test-template.md
│   └── 📄 prompt-template.md
└── 📁 Daily/
    └── (auto-generated daily notes)
```

---

## 🧪 Step 5: Verify Everything Works

### Complete Setup Checklist

Run through this checklist:

```bash
# 1. Node.js
node --version
# ✓ Should show version

# 2. npm
npm --version
# ✓ Should show version

# 3. Playwright
npx playwright --version
# ✓ Should show version

# 4. Test project exists
ls tests/
# ✓ Should show example.spec.ts

# 5. Run a basic test
npx playwright test
# ✓ Should pass
```

---

## 🛠️ Step 6: Configure Playwright

### Edit `playwright.config.ts`

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
```

---

## 📁 Your Workspace After Setup

```
AI-QA-Automation-Workshop/
├── my-tests/
│   ├── tests/
│   │   └── example.spec.ts
│   ├── playwright.config.ts
│   └── package.json
├── 01-Introduction/
├── 02-Environment-Setup/
│   └── (this file)
└── ...
```

---

## ⚠️ Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| `playwright: command not found` | Run `npx playwright install` |
| Browsers not installing | Run `npx playwright install chromium` |
| Node version too old | Update Node.js to v18+ |
| API key not working | Verify environment variable is set |

### Windows-Specific

If you have issues with npm on Windows:

```powershell
# Use PowerShell or Windows Terminal (not CMD)
# Run as Administrator if needed
```

---

## ✅ Deliverable: Your First Working Test

At this point, you should have:

1. ✅ A Playwright project with `package.json`
2. ✅ Working test running with `npx playwright test`
3. ✅ Browser installed (chromium)
4. ✅ AI CLI configured (environment variable set)

---

## 🚀 Ready for the Hands-On Demos!

➡️ **Next: [Hands-On Demonstrations →](../03-Hands-On-Demos/README.md)**

---

## 📝 Setup Notes

*Record any issues you encountered here for future reference:*

```
Issue: ___________________________
Solution: ___________________________
```

---

## 🧩 Bonus: Extending Your Setup

### Add TypeScript Support

```bash
npm install -D typescript @types/node @types/jest
npx tsc --init
```

### Add ESLint

```bash
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
npx eslint --init
```

### Add Prettier

```bash
npm install -D prettier
echo '{}' > .prettierrc
```