## Packages
framer-motion | Page transitions, staggering reveals, and smooth micro-interactions
lucide-react | Beautiful, consistent icons for social links and UI elements
react-hook-form | Performant, flexible and extensible forms with easy-to-use validation
@hookform/resolvers | Zod resolver for react-hook-form

## Notes
- Public profile is at `/`
- Admin dashboard is at `/admin`
- Auth routes are handled by Express (`/api/login`, `/api/logout`). Use standard anchor tags or `window.location.href` for these, NOT Wouter's `<Link>`.
- The profile update endpoint expects a `PUT` request with a partial profile object.
