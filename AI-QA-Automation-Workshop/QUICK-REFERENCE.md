# 📋 Workshop Quick Reference

## Essential Commands

```bash
# Initialize Playwright project
npm init playwright@latest

# Install browsers
npx playwright install

# Run all tests
npx playwright test

# Run specific test
npx playwright test tests/my-test.spec.ts

# Open Playwright UI
npx playwright test --ui

# Generate tests with AI
claude "Write a Playwright test for login flow"

# Debug with trace
npx playwright test --trace on
```

## Selector Priority

| Priority | Selector | Example |
|----------|----------|---------|
| 1 | `getByRole()` | `getByRole('button', {name: 'Submit'})` |
| 2 | `getByLabel()` | `getByLabel('Email Address')` |
| 3 | `getByPlaceholder()` | `getByPlaceholder('Enter email')` |
| 4 | `getByText()` | `getByText('Forgot password?')` |
| 5 | `getByTestId()` | `getByTestId('submit-btn')` |

## AI Prompts Cheat Sheet

### Generate Test
```
Act as a Senior QA Engineer. Write a Playwright test in TypeScript that:
[YOUR REQUIREMENTS]
```

### Fix Selector
```
My Playwright test failed. Fix the broken selector:
[ERROR + CODE]
```

### Generate Mock Data
```
Generate 10 realistic user profiles for testing:
{ name, email, password, role }
```

## The 80/20 Rule

| AI Handles (~80%) | Human Verifies (~20%) |
|-------------------|----------------------|
| Boilerplate | Logic correctness |
| Happy paths | Edge cases |
| Initial structure | Security context |
| Pattern generation | Business fit |

## Files

| This File | Purpose |
|-----------|---------|
| README.md | Main entry point |
| 00-Welcome/ | Workshop overview |
| 01-Introduction/ | Core concepts |
| 02-Environment-Setup/ | Installation guide |
| 03-Hands-On-Demos/ | 3 exercises |
| 04-Prompt-Engineering/ | Prompt library |
| 05-Resources/ | Links & next steps |

---

*Keep this file handy during the workshop!*