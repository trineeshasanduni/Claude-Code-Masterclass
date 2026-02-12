# Authentication Forms

## Overview

Implement functional authentication forms for the `/login` and `/signup` pages with email/password inputs, password visibility toggle, and form submission handlers that log credentials to the console.

## Goals

- Create fully functional login and signup forms with proper form handling
- Implement password visibility toggle functionality
- Enable easy navigation between login and signup pages
- Prepare the UI for future backend integration

## User Stories

### As a user, I want to:
1. Enter my email and password on the login page so I can access my account
2. Enter my email and password on the signup page so I can create a new account
3. Toggle password visibility so I can verify what I've typed
4. Navigate easily between login and signup pages without losing context
5. See my form submission data logged to the console (temporary, for development)

## Requirements

### Functional Requirements

#### Login Page (`/login`)
- Display a login form with:
  - Email input field (type="email")
  - Password input field (type="password")
  - Password visibility toggle icon (eye icon)
  - Submit button labeled "Login"
- Form submission should:
  - Prevent default form behavior
  - Log email and password to console
  - Display format: `Login: { email: "...", password: "..." }`
- Include a link/button to navigate to signup page
  - Text: "Don't have an account? Sign up"

#### Signup Page (`/signup`)
- Display a signup form with:
  - Email input field (type="email")
  - Password input field (type="password")
  - Password visibility toggle icon (eye icon)
  - Submit button labeled "Sign Up"
- Form submission should:
  - Prevent default form behavior
  - Log email and password to console
  - Display format: `Signup: { email: "...", password: "..." }`
- Include a link/button to navigate to login page
  - Text: "Already have an account? Log in"

#### Password Visibility Toggle
- Display an eye icon next to the password field
- Clicking the icon should toggle password visibility:
  - Closed eye icon when password is hidden (type="password")
  - Open eye icon when password is visible (type="text")
- Icon should be positioned inside or adjacent to the password input
- Toggle state should be independent per page

### Technical Requirements

- Both pages should be client components (mark with "use client")
- Use React state management for:
  - Form input values (email, password)
  - Password visibility state
- Use proper HTML form elements and labels for accessibility
- Form should be keyboard accessible (Enter key submits)
- Use Lucide React icons for eye icons (Eye, EyeOff)
- Forms should use existing `.form-title` class for page headings
- Follow existing styling patterns with Tailwind CSS

### Design Requirements

- Maintain consistent styling with existing pages
- Use existing color theme variables
- Form inputs should have:
  - Clear visual focus states
  - Appropriate padding and sizing
  - Border styling consistent with app theme
- Submit buttons should use primary theme colors
- Navigation links should be clearly visible but not compete with primary action
- Password toggle icon should be intuitive and accessible

## Out of Scope

- Actual authentication/authorization logic
- Backend API integration
- Form validation (client-side or server-side)
- Error handling for failed authentication
- Password strength indicators
- Remember me functionality
- Forgot password flow
- Social authentication (Google, GitHub, etc.)
- Email verification
- Rate limiting or security features

## Success Criteria

- [ ] Login form captures and logs email/password on submission
- [ ] Signup form captures and logs email/password on submission
- [ ] Password visibility toggle works on both pages
- [ ] Navigation between login and signup pages is seamless
- [ ] Forms are keyboard accessible
- [ ] Styling is consistent with existing pages
- [ ] Console logs show correct format and data
- [ ] No TypeScript errors or warnings
- [ ] Code follows existing project patterns and conventions

## Dependencies

- Lucide React (already installed)
- Next.js Link component for navigation
- React hooks (useState) for state management

## Notes

- This implementation is a foundation for future backend integration
- Console logging is temporary and will be replaced with actual API calls
- Forms should be structured to easily add validation later
- Consider creating reusable Input or FormField components if beneficial
