# Authentication Forms Implementation Plan

## Context

The /login and /signup pages currently exist as placeholder shells with only titles. This implementation will add functional authentication forms to both pages, enabling users to enter credentials and submit forms (with console logging for now, before backend integration). The forms need email/password inputs, password visibility toggles, and navigation links between pages.

**Why this change is needed:**
- Users need functional forms to interact with the authentication pages
- Foundation for future backend integration
- Establishes reusable input components for consistency across the app

## Implementation Approach

Create reusable `Input` and `PasswordInput` components following existing patterns (Avatar, Navbar), then integrate them into the login and signup page components. Keep form state management simple with React useState in page components.

### Key Design Decisions:
- **Reusable components** for inputs (both forms use identical fields)
- **Direct page implementation** for form logic (avoid over-abstraction)
- **Hybrid styling** with Tailwind + CSS Modules (matches existing patterns)
- **Client components** with useState for form state and password visibility

## Critical Files

### To Create:
- `/Users/fcxmac01/Documents/GitHub/pocket_heist/components/Input/Input.tsx`
- `/Users/fcxmac01/Documents/GitHub/pocket_heist/components/Input/Input.module.css`
- `/Users/fcxmac01/Documents/GitHub/pocket_heist/components/Input/index.ts`
- `/Users/fcxmac01/Documents/GitHub/pocket_heist/components/PasswordInput/PasswordInput.tsx`
- `/Users/fcxmac01/Documents/GitHub/pocket_heist/components/PasswordInput/PasswordInput.module.css`
- `/Users/fcxmac01/Documents/GitHub/pocket_heist/components/PasswordInput/index.ts`
- `/Users/fcxmac01/Documents/GitHub/pocket_heist/tests/components/Input.test.tsx`
- `/Users/fcxmac01/Documents/GitHub/pocket_heist/tests/components/PasswordInput.test.tsx`

### To Modify:
- `/Users/fcxmac01/Documents/GitHub/pocket_heist/app/(public)/login/page.tsx` - Fix component name bug, add form
- `/Users/fcxmac01/Documents/GitHub/pocket_heist/app/(public)/signup/page.tsx` - Add form
- `/Users/fcxmac01/Documents/GitHub/pocket_heist/app/globals.css` - Add auth form utility classes

## Detailed Implementation Steps

### Step 1: Create Input Component

**File:** `components/Input/Input.tsx`

Create reusable input component with TypeScript interface:

```typescript
interface InputProps {
  type: "text" | "email"
  id: string
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  required?: boolean
  autoComplete?: string
}
```

Structure: label + input with accessible htmlFor/id association. Export as default function.

**File:** `components/Input/Input.module.css`

Use theme variables directly (no @reference needed, following Avatar pattern):
- Background: `var(--color-lighter)`
- Focus border: `var(--color-primary)`
- Text: `var(--color-body)` / `var(--color-heading)` on focus
- Label: `var(--color-heading)`

Layout: Flexbox column wrapper, margin-bottom for spacing between fields.

**File:** `components/Input/index.ts`

Barrel export: `export { default } from "./Input"`

### Step 2: Create PasswordInput Component

**File:** `components/PasswordInput/PasswordInput.tsx`

Similar to Input but with internal state for password visibility:
- `const [showPassword, setShowPassword] = useState(false)`
- Import `Eye, EyeOff` from `"lucide-react"`
- Toggle button with aria-label for accessibility
- Dynamic input type: `type={showPassword ? "text" : "password"}`

Props interface similar to Input (no type prop needed).

**File:** `components/PasswordInput/PasswordInput.module.css`

Extend Input styling with:
- Relative wrapper for positioning
- Absolute toggle button (right: 1rem, top: 50%, transform: translateY(-50%))
- Add padding-right to input (2.5rem) to prevent text overlap with button
- Toggle button hover: `var(--color-primary)`

**File:** `components/PasswordInput/index.ts`

Barrel export: `export { default } from "./PasswordInput"`

### Step 3: Update Login Page

**File:** `app/(public)/login/page.tsx`

Changes:
1. Add `"use client"` as first line
2. Fix component name: `SignupPage` → `LoginPage` (line 1 bug)
3. Import: `useState, FormEvent` from react, `Link` from next/link, components
4. Add state: `const [email, setEmail] = useState("")`, `const [password, setPassword] = useState("")`
5. Add handleSubmit: preventDefault + `console.log("Login:", { email, password })`
6. Wrap inputs in `<form onSubmit={handleSubmit} className="auth-form">`
7. Add submit button: `<button type="submit" className="btn">Login</button>`
8. Add navigation: `<p className="auth-link">Don't have an account? <Link href="/signup">Sign up</Link></p>`

Keep existing: `.center-content`, `.page-content`, `.form-title` classes and h1 title.

### Step 4: Update Signup Page

**File:** `app/(public)/signup/page.tsx`

Nearly identical to login page with these differences:
- Console log: `"Signup:"` instead of `"Login:"`
- Button text: `"Sign Up"`
- Navigation: `Already have an account? <Link href="/login">Log in</Link>`
- Component name: `SignupPage` (already correct)

### Step 5: Add Form Utility Classes

**File:** `app/globals.css`

Add after existing `.form-title` class:

```css
.auth-form {
  @apply flex flex-col gap-4 max-w-md mx-auto;
  margin-top: 2rem;
}

.auth-form button[type="submit"] {
  @apply w-full mt-2;
}

.auth-link {
  @apply text-center text-sm;
  color: var(--color-body);
}

.auth-link a {
  color: var(--color-primary);
  text-decoration: underline;
}

.auth-link a:hover {
  color: var(--color-secondary);
}
```

### Step 6: Create Tests

**File:** `tests/components/Input.test.tsx`

Test cases:
- Renders with label and input field
- Calls onChange when user types
- Applies required attribute
- Shows placeholder text

Follow Avatar test pattern with Vitest + React Testing Library.

**File:** `tests/components/PasswordInput.test.tsx`

Test cases:
- Renders with label and password input
- Toggle button switches icons (Eye/EyeOff)
- Clicking toggle changes input type
- Calls onChange when user types

Use `userEvent` from @testing-library/user-event for interactions.

## Existing Utilities to Reuse

From `app/globals.css`:
- `.btn` - Primary button styling (purple background, hover to pink)
- `.center-content` - Vertical centering flex container
- `.page-content` - Max-width content container
- `.form-title` - Centered, bold form header

From `lucide-react`:
- `Eye` icon (password visible state)
- `EyeOff` icon (password hidden state)

From Next.js:
- `Link` component for navigation between pages

## Technical Notes

1. **Client Components Required**: Both pages need `"use client"` directive for useState
2. **TypeScript Types**: Use `React.ChangeEvent<HTMLInputElement>` and `FormEvent<HTMLFormElement>`
3. **Accessibility**:
   - Proper label/input associations with htmlFor/id
   - ARIA labels on toggle button
   - Keyboard navigation (Tab order: email → password → toggle → submit → link)
   - Enter key submits (native form behavior)
4. **Password Toggle**: Eye icon when hidden, EyeOff when visible
5. **Console Format**: `Login: { email: "user@example.com", password: "abc123" }`

## Verification Steps

After implementation, verify:

1. **Functionality**:
   - Visit http://localhost:3000/login
   - Type email and password
   - Click password toggle - icon changes, text visibility changes
   - Click Login button - console shows correct format
   - Click "Sign up" link - navigates to /signup
   - Repeat for signup page

2. **Keyboard Navigation**:
   - Tab through all fields in correct order
   - Press Enter in any input - form submits
   - Space/Enter on toggle button - toggles visibility

3. **Tests**:
   ```bash
   npm test -- Input
   npm test -- PasswordInput
   ```

4. **Linting**:
   ```bash
   npm run lint
   ```

5. **TypeScript**:
   ```bash
   npm run build
   ```

## Success Criteria

- [ ] Login form logs: `Login: { email: "...", password: "..." }`
- [ ] Signup form logs: `Signup: { email: "...", password: "..." }`
- [ ] Password toggle works on both pages (icon + visibility change)
- [ ] Navigation links work bidirectionally
- [ ] Keyboard accessible (Tab navigation, Enter submits)
- [ ] LoginPage component named correctly (bug fixed)
- [ ] All tests pass
- [ ] No TypeScript or lint errors
- [ ] Styling consistent with existing pages
