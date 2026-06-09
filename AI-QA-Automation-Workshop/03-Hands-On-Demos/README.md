# Hands-On Demonstrations

**Duration: 60 Minutes** | The core learning experience!

---

## 🎯 What We'll Build

Today you'll complete **3 hands-on tasks** that demonstrate the full AI+QA workflow:

| Task | Focus | Time |
|------|-------|------|
| A | Prompt-to-Test Synthesis | 20 min |
| B | Resilient DOM Element Selection | 20 min |
| C | Automated Self-Healing | 20 min |

---

## 📁 Task A: Prompt-to-Test Synthesis

### Goal
Generate a complete, working Playwright test from a natural language description.

### The Prompt

Copy this prompt and use it with your AI:

```
Act as a Senior QA Engineer with expertise in Playwright and TypeScript.

Write a Playwright test in TypeScript that:
1. Goes to https://example.com
2. Clicks the "More information" link
3. Verifies the page title contains "Example"
4. Goes back to the home page
5. Verifies the URL is exactly "https://example.com"

Use best practices:
- Use page.locator() for selectors
- Add proper waiting strategies
- Include meaningful assertion messages
- Use test fixtures if appropriate

Output only the complete, runnable test code.
```

### Expected Output (AI Generated)

```typescript
import { test, expect } from '@playwright/test';

test.describe('Example.com Navigation', () => {
  test('should navigate to more info and return home', async ({ page }) => {
    // Step 1: Go to example.com
    await page.goto('https://example.com');
    
    // Step 2: Click "More information" link
    await page.locator('a[href^="https://www.iana.org/domains/example"]').click();
    
    // Step 3: Verify page title
    await expect(page).toHaveTitle(/Example/);
    
    // Step 4: Go back home
    await page.goBack();
    
    // Step 5: Verify we're back at home page
    await expect(page).toHaveURL('https://example.com');
  });
});
```

### Your Turn!

1. Create a new file: `tests/task-a.spec.ts`
2. Paste the AI-generated code
3. Run: `npx playwright test tests/task-a.spec.ts`
4. Does it pass? ✅

### 🎓 Learning Points

- AI generates the **scaffold** (structure, imports, basic flow)
- **Your job**: Verify the selectors work for your target site
- **Tip**: Be specific about URLs, button text, and expected outcomes

---

## 📁 Task B: Resilient DOM Element Selection

### Goal
Replace brittle selectors with robust, AI-recommended locators.

### The Problem

❌ **Brittle Selectors** (break easily):
```typescript
// BAD: These break with any UI change
page.locator('#login-form > div:nth-child(2) > input')
page.locator('div.content > form > div:nth-child(4) > input.username')
page.locator('[class*="sc-"]')
```

✅ **Robust Selectors** (survive UI changes):
```typescript
// GOOD: These are semantic and stable
page.getByRole('textbox', { name: 'Username' })
page.getByLabel('Password')
page.getByPlaceholder('Enter your email')
```

### The Exercise

**Step 1**: Inspect this HTML snippet:

```html
<form id="login-form" class="login-form">
  <div class="form-group">
    <label for="email-input">Email Address</label>
    <input 
      type="email" 
      id="email-input" 
      class="sc-1a2b3c-4 input-field"
      placeholder="user@example.com"
      autocomplete="email"
    />
  </div>
  <div class="form-group">
    <label for="password-input">Password</label>
    <input 
      type="password" 
      id="password-input" 
      class="sc-5d6e7f-8 input-field"
      placeholder="Enter password"
      autocomplete="current-password"
    />
  </div>
  <button type="submit" class="sc-9f8g0h-1 submit-btn">Sign In</button>
</form>
```

**Step 2**: Use this prompt to get better selectors:

```
Analyze this HTML and recommend the MOST resilient Playwright locators:

```html
<form id="login-form">
  <label for="email-input">Email Address</label>
  <input type="email" id="email-input" placeholder="user@example.com" />
  <label for="password-input">Password</label>
  <input type="password" id="password-input" />
  <button type="submit">Sign In</button>
</form>
```

For each element, provide:
1. The WORST selector (avoid these)
2. The BEST selector (recommended)
3. Why the best choice is more resilient
```

**Step 3**: Write the improved test:

```typescript
import { test, expect } from '@playwright/test';

test('login form with resilient selectors', async ({ page }) => {
  await page.goto('https://your-app.com/login');
  
  // ✅ Best: Use semantic locators
  await page.getByLabel('Email Address').fill('user@test.com');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  
  // Verify redirect
  await expect(page).toHaveURL(/.*dashboard/);
});
```

### 🎓 Selector Priority (AI Recommendation)

| Priority | Locator Type | Example |
|----------|--------------|---------|
| 1️⃣ | `getByRole()` | `getByRole('button', { name: 'Sign In' })` |
| 2️⃣ | `getByLabel()` | `getByLabel('Email Address')` |
| 3️⃣ | `getByPlaceholder()` | `getByPlaceholder('Enter email')` |
| 4️⃣ | `getByText()` | `getByText('Forgot password?')` |
| 5️⃣ | `getByTestId()` | `getByTestId('submit-button')` |
| 6️⃣ | CSS/XPath | Last resort only |

---

## 📁 Task C: Automated Self-Healing

### Goal
Use AI to fix broken tests by analyzing failure output.

### The Scenario

Your test is failing because the UI changed:

```
FAIL: tests/my-test.spec.ts
AssertionError: Expected to find by role:button[name='Submit']
```

### The Exercise

**Step 1**: Create a test with intentional issues:

```typescript
// tests/task-c.spec.ts
import { test, expect } from '@playwright/test';

test('broken test that needs self-healing', async ({ page }) => {
  await page.goto('https://example.com');
  
  // This selector is intentionally brittle
  await page.locator('#form > div > button.submit-btn').click();
  
  await expect(page).toHaveURL(/.*success/);
});
```

**Step 2**: Run it to see the failure:

```bash
npx playwright test tests/task-c.spec.ts
```

**Step 3**: Use AI to analyze and fix:

```
Analyze this Playwright test failure and provide a self-healing solution:

Test file: tests/task-c.spec.ts
Error: "Expected to find by role:button[name='Submit'] but found 0"

The test was trying to click a submit button on a form.

Provide:
1. Root cause analysis
2. A list of possible selectors that would work
3. The recommended replacement code
4. Why this selector is more resilient
```

**Step 4**: Apply the AI suggestion:

```typescript
import { test, expect } from '@playwright/test';

test('fixed test with resilient selectors', async ({ page }) => {
  await page.goto('https://example.com');
  
  // ✅ AI-recommended: Use semantic role
  await page.getByRole('button', { name: 'Submit' }).click();
  
  await expect(page).toHaveURL(/.*success/);
});
```

**Step 5**: Verify the fix:

```bash
npx playwright test tests/task-c.spec.ts
```

### 🔧 Self-Healing Prompt Templates

When a test fails, paste this to AI:

```
My Playwright test failed. Help me self-heal it.

Error output:
```
[ERROR OUTPUT HERE]
```

Test file content:
```typescript
[TESTS HERE]
```

What I need:
1. Why did the selector break?
2. What selector should I use instead?
3. Show me the fixed test code.
```
```

---

## 📊 Task Summary

| Task | Skill | You Can Now |
|------|-------|-------------|
| A | Prompt-to-Test | Generate tests from descriptions |
| B | Selector Strategy | Build resilient locators |
| C | Self-Healing | Fix broken tests with AI help |

---

## 🏆 Challenge: Combine All Three!

Create a complete login flow test that:

1. ✅ Uses AI to generate the initial test
2. ✅ Has resilient selectors (not brittle ones)
3. ✅ Can self-heal if selectors break

---

## ✅ Deliverable: Your Working Test Suite

After completing all tasks, you should have:

```
my-tests/
└── tests/
    ├── task-a.spec.ts     ← Prompt-to-Test
    ├── task-b.spec.ts     ← Resilient Selectors
    └── task-c.spec.ts     ← Self-Healing
```

Run all tests:

```bash
npx playwright test
```

---

## 📝 Notes

*Document what you learned:*

```
Key insight 1: ___________________________
Key insight 2: ___________________________
Key insight 3: ___________________________
```

---

## 🚀 Ready for Prompt Engineering?

➡️ **Next: [Prompt Engineering Libraries →](../04-Prompt-Engineering/README.md)**

---

## 🧪 Bonus Challenges

### Challenge 1: API Testing

Generate an API test using AI:

```
Prompt: "Write a Playwright API test that:
- Calls POST /api/login with { email, password }
- Verifies response status is 200
- Stores auth token from response
- Uses the token for a subsequent GET /api/user call"
```

### Challenge 2: Visual Comparison

```
Prompt: "Write a Playwright test that:
- Takes a screenshot of the login page
- Compares it against a baseline screenshot
- Fails if there are visual differences"
```

### Challenge 3: Multi-Tab Testing

```
Prompt: "Write a Playwright test that:
- Opens a new tab
- Navigates to a different URL
- Performs actions in both tabs
- Verifies communication between tabs"
```