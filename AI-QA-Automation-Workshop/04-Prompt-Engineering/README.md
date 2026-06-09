# Prompt Engineering Libraries

**Duration: 30 Minutes** | Build your personal QA prompt toolbox!

---

## 🧠 Why Prompt Libraries?

### The Problem

Every time you need to write a test, you:
- ❌ Start from scratch
- ❌ Re-explain context
- ❌ Refine prompts repeatedly
- ❌ Lose effective patterns

### The Solution

Build a **reusable prompt library** that:
- ✅ Stores effective prompts
- ✅ Provides context automatically
- ✅ Improves with each use
- ✅ Shares across your team

---

## 📁 Recommended Library Structure

```
Prompt-Library/
├── 📁 Test-Generation/
│   ├── 📄 login-flows.md
│   ├── 📄 api-testing.md
│   ├── 📄 form-validation.md
│   └── 📄 navigation-flows.md
├── 📁 Debugging/
│   ├── 📄 selector-fixes.md
│   ├── 📄 stack-trace-analysis.md
│   └── 📄 flaky-test-analysis.md
├── 📁 Selectors/
│   ├── 📄 resilient-selectors.md
│   └── 📄 selector-priorities.md
└── 📁 Templates/
    ├── 📄 test-template.md
    └── 📄 prompt-template.md
```

---

## 📝 Prompt Templates

### Template 1: Test Generation

```markdown
---
name: Playwright Test Generator
description: Generate Playwright tests from requirements
category: test-generation
---

Act as a Senior QA Engineer with 10+ years of experience in Playwright and TypeScript.

Context:
- Test framework: Playwright
- Language: TypeScript
- Project conventions: [DESCRIBE YOUR CONVENTIONS]

Generate a complete, runnable Playwright test for the following requirement:

[YOUR REQUIREMENT HERE]

Requirements:
1. Use semantic, resilient selectors (avoid brittle CSS/XPath)
2. Include proper waiting strategies
3. Add meaningful assertion messages
4. Follow project conventions
5. Include setup/teardown if needed

Output only the complete test code in a code block.
```

### Template 2: Selector Optimization

```markdown
---
name: Resilient Selector Generator
description: Convert brittle selectors to robust ones
category: selectors
---

Analyze this HTML and provide the most resilient Playwright selectors:

```html
[YOUR HTML HERE]
```

Rules:
1. Prioritize semantic locators (getByRole, getByLabel)
2. Avoid indexes, random classes, or deep DOM paths
3. Consider accessibility attributes
4. Think about what survives UI refactoring

Provide:
1. Worst selector (avoid)
2. Best selector (use this)
3. Explanation of why it's resilient
```

### Template 3: Self-Healing Analysis

```markdown
---
name: Self-Healing Fixer
description: Analyze test failures and suggest fixes
category: debugging
---

My Playwright test failed. Help me diagnose and fix the issue.

Error:
```
[PASTE ERROR OUTPUT]
```

Test code:
```typescript
[PASTE TEST CODE]
```

Analysis needed:
1. Root cause of the failure
2. Why the current selector broke
3. Alternative selectors that would be more resilient
4. The fixed test code
```

---

## 🎯 Essential Prompts Collection

### Login Flow Tests

```
Act as a Senior QA Engineer.

Write a Playwright test for a login flow:
- Navigate to /login
- Fill email: user@test.com, password: testpass123
- Click the login button
- Wait for URL to contain /dashboard
- Verify the page shows "Welcome" text

Use resilient selectors:
- getByLabel for form fields
- getByRole for buttons
- Avoid CSS selectors with classes like .sc-xxx
```

### API Testing

```
Write a Playwright test for API validation:
- POST to /api/users with { name, email }
- Expect 201 Created response
- Validate response body has id field
- Validate email matches expected format
- Store auth token from response headers

Use expect() for assertions, not console.log()
```

### Form Validation

```
Write Playwright tests for form validation:
1. Empty submission shows required field errors
2. Invalid email format shows validation message
3. Password less than 8 chars shows error
4. Successful submission redirects to success page

For each validation, test the error message appears and the form doesn't submit.
```

### Navigation Flows

```
Write a Playwright test for breadcrumb navigation:
- Start at /products
- Click on a product category
- Click on a specific product
- Verify breadcrumb shows: Home > Products > [Category] > [Product]
- Each breadcrumb link should navigate to correct page
```

---

## 📓 Using with Obsidian

### Daily Note Template

```markdown
---
date: {{date}}
---

## Prompts Used Today

### Prompt 1
```
[PASTE PROMPT]
```
**Result**: [SUCCESS/NEEDS_REFINEMENT]

### Prompt 2
```
[PASTE PROMPT]
```
**Result**: [SUCCESS/NEEDS_REFINEMENT]

## Learnings

- [KEY INSIGHT 1]
- [KEY INSIGHT 2]

## Refined Prompts

### Login Prompt (Refined)
```markdown
[IMPROVED VERSION]
```
```

---

## 🔄 Continuous Improvement

### Track Prompt Effectiveness

| Date | Prompt | Result | Refinement |
|------|--------|--------|------------|
| 2024-01-15 | Login flow test | ✅ Good | Added timeout |
| 2024-01-16 | Selector fix | ✅ Great | Best selector |
| 2024-01-17 | API test | ⚠️ Partial | Need auth header |

### Prompt Versioning

```markdown
## Prompt Name v1.0 (2024-01-15)
[ORIGINAL PROMPT]

## Prompt Name v1.1 (2024-01-20)
[IMPROVED VERSION - added specificity about selectors]

## Prompt Name v2.0 (2024-02-01)
[MAJOR UPDATE - new context added]
```

---

## 🎯 Workshop Exercise: Build Your Library

### Time: 15 minutes

### Steps

1. **Create the folder structure** (5 min)
   ```bash
   mkdir -p Prompt-Library/{Test-Generation,Debugging,Selectors,Template}
   ```

2. **Copy these starter templates** (5 min)
   - Copy the templates from this guide
   - Customize for your project's needs

3. **Create your first refined prompt** (5 min)
   - Take a prompt you used today
   - Refine it with what you learned
   - Save it to the library

### Deliverable

A folder structure with at least:
```
Prompt-Library/
├── README.md
├── Test-Generation/
│   └── my-login-test.md
├── Debugging/
│   └── selector-fix.md
└── Template/
    └── prompt-template.md
```

---

## 📚 Example: Complete Prompt Library

### File: Test-Generation/login-flows.md

```markdown
# Login Flow Test Prompts

## Standard Login
Prompt:
```
Write a Playwright test for login:
- URL: https://app.example.com/login
- Email: testuser@example.com
- Password: TestPassword123!
- Expect: redirect to /dashboard
- Verify: "Dashboard" heading visible
```

## Invalid Login
Prompt:
```
Write a Playwright test for invalid login:
- Use wrong password: wrongpassword
- Expect: error message "Invalid credentials"
- Expect: stay on /login page
- Verify: no redirect to dashboard
```

## Password Recovery
Prompt:
```
Write a Playwright test for password recovery:
- Click "Forgot password"
- Enter email: testuser@example.com
- Expect: success message "Check your email"
- Verify: email field is empty (reset)
```
```

### File: Debugging/selector-fixes.md

```markdown
# Selector Fix Guide

## When getByRole Fails

### Problem
```typescript
// This breaks when button text changes
await page.getByRole('button', { name: 'Submit' }).click();
```

### Solutions
```typescript
// Option 1: Use more specific role
await page.getByRole('button', { name: /submit/i }).click();

// Option 2: Use aria-label
await page.getByRole('button', { name: 'submit-form' }).click();

// Option 3: Use data-testid (if available)
await page.getByTestId('submit-button').click();
```

## When getByLabel Fails

### Problem
```typescript
// Breaks if label text changes
await page.getByLabel('Email').fill('test@test.com');
```

### Solutions
```typescript
// Option 1: Use partial match
await page.getByLabel(/email/i).fill('test@test.com');

// Option 2: Use placeholder
await page.getByPlaceholder('Enter your email').fill('test@test.com');

// Option 3: Use aria-labelledby (most stable)
```

---

## 🚀 Next Steps

Now that you have a library:

1. **Use it daily** - Reference and refine
2. **Share with team** - Collaborative improvement
3. **Automate prompts** - Store in VS Code snippets
4. **Version control** - Git your prompt library

---

## ✅ Deliverable Checklist

- [ ] Created Prompt-Library folder structure
- [ ] Added at least 3 prompt templates
- [ ] Created 1 refined prompt from today's workshop
- [ ] Documented prompt effectiveness tracking method

---

## 📝 Workshop Reflection

*What prompt worked best for you today?*

```
Best prompt: ___________________________
Why it worked: ___________________________
```

---

**Next: [Resources & Next Steps →](../05-Resources/README.md)**