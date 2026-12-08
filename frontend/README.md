# Lightweb Global frontend

React + TypeScript + Vite + Tailwind CSS frontend prototype for Lightweb Global and LIGAP. Dependencies are kept intentionally lean; unused form/chart/state libraries have been removed to reduce installation size and avoid unnecessary peer-dependency conflicts.

## Requirements
- Node.js 20 or newer recommended
- npm

## Run locally
Use Node.js 20+ (Node 22 is also suitable) and npm. The Vite and React plugin versions are pinned to a compatible Vite 5 pair to avoid peer-dependency resolution conflicts.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Logo
Place the approved brand logo at `public/logo.png`. The UI falls back to an icon until the logo is added.

## Routes
- Public website: `/`, `/about`, `/community`, `/investors`, `/ligap`
- Authentication: `/login`, `/forgot-password`, `/reset-password`
- Registration wizard: `/register/account-type`, `/register/personal-details`, `/register/investor-details`, `/register/verification`, `/register/consent`, `/register/success`
- Member portal: `/app/dashboard`, `/app/profile`, `/app/investments`, `/app/community`, `/app/documents`, `/app/ligap`, `/app/settings`
- Admin console: `/admin/login`, `/admin`, `/admin/members`, `/admin/applications`, `/admin/investments`, `/admin/documents`, `/admin/reports`, `/admin/staff`, `/admin/audit`, `/admin/settings`

## Important prototype notes
- This is frontend-only. Forms, account state and demo sign-in use browser session storage; no credentials or records are verified by a backend.
- Dashboard investment amounts and record counts intentionally start at zero because no real data source is connected.
- Verification, secure uploads, real authentication, reporting, account permissions and LIGAP linking must be implemented during backend integration.
- Admin demo login is available at `/admin/login`; its prefilled values are placeholders only and must not be used for production authentication.
- Brand colors are centralised in `tailwind.config.js` and CSS custom properties in `src/styles.css`.

## If npm install reports ERESOLVE
Do not start with `--force`. This project pins Vite 5.4.14 with `@vitejs/plugin-react` 4.3.4 to avoid the common Vite/plugin peer mismatch. If npm still reports ERESOLVE, share the first 30 lines of the error report so the exact conflicting package can be identified.
