# Creators.app — Figma assignment in React

Plain React (Vite) build of the Figma file. No router, no state library, no UI kit.

## Run it

```bash
npm install
npm run dev
```

## Flows

1. **Landing page** (`src/pages/Landing.jsx`) — **Sign In** and **Join as Creator** in the top right (Get Started also opens sign-up).
2. **Sign in / sign up** (`src/auth/AuthFlow.jsx`), shown over the blurred landing page
   - **Email:** valid email → known email goes to *Enter your password*, new email goes to *Create a password* → verification code → profile.
   - **Mobile:** valid 10-digit number → verification code → known number logs straight in, new number goes to profile.
   - Forgot password → Check your inbox.
3. **Complete your profile** (`src/auth/ProfileStep.jsx`) — the same step for email and mobile sign-ups. **Photo, first name, last name and username are all required.** The photo goes through a crop step (`CropPhotoModal.jsx`). Usernames must be 3–20 characters (lowercase letters, numbers, `.` or `_`) and not already used by any saved account. This is checked live as you type.
4. **Here's your website** (`src/pages/WebsitePreview.jsx`) — shows your own name, photo and username. Choosing a colour or font **changes the whole app straight away**, including buttons, tabs, calendar, badges, cards and the font. Charcoal + Inter is the default. You can reopen it any time from the **creators.app/username** box in the sidebar.
5. **Dashboard**
   - Home, with a greeting that uses your first name.
   - Bookings: a first-time intro until you save your hours once, then the full Bookings page (accept, decline pop-up, details side panel, upcoming calls ⋯ menu, next call, your booking link).
   - Availability & pricing (weekly hours, unavailable days calendar, booking rules, pricing tab, save toast, unsaved-changes warning).
   - The "Your call is coming up" pop-up appears 4 seconds after you open the dashboard. It has *Remind me* and *Open lobby*.

## What is saved (localStorage)

| Key | Contents |
| --- | --- |
| `creators_users` | Every account: email or phone, password, first and last name, username, photo (as a small image string), theme, availability |
| `creators_session` | id of the logged-in account, so a refresh keeps you logged in |

All of this lives in `src/storage.js`. Clear the browser's site data to start fresh.

## Demo values

| What | Value |
| --- | --- |
| Ready-made account | `aanya@example.com` / `password123` (username `aanya` is therefore taken) |
| Verification code (email and mobile) | `123456`, because no real SMS or email is sent |

Google and Apple buttons are shown as in the design but turned off, because they need real Google or Apple logins.

## Folder layout

```
src/
  App.jsx                  decides which screen is shown
  storage.js               localStorage helpers (users, session)
  theme.js                 theme colours/fonts + applyTheme()
  data.js                  dummy bookings data
  index.css                all styles (uses --accent and --font)
  auth/AuthFlow.jsx        sign in / sign up steps
  auth/ProfileStep.jsx     required profile fields + username check
  auth/CropPhotoModal.jsx  crop & save photo
  pages/Landing.jsx, WebsitePreview.jsx, Home.jsx, BookingsIntro.jsx, Bookings.jsx, Availability.jsx
  components/Sidebar.jsx, Modal.jsx, Toast.jsx, CallNotification.jsx
```
