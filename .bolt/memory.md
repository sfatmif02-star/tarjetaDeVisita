# Project memory

## Product intent & audience

- Interactive 3D digital business card web app for web developer Salma Fatmi.
- Audience: potential clients, collaborators, and professional contacts.
- Provides quick access to her website, portfolio/examples, email, and GitHub.

## Brand personality & voice

- Personal brand for a web developer; elegant, professional, modern.
- Spanish-speaking user; UI text and support responses in Spanish.

## Visual design & UX direction

- Dark, elegant aesthetic with a 3D card flip animation as the central interaction.
- Four action buttons: "Ver mi web", "Ejemplos", "Enviar correo", "Ver GitHub".
- Button clicks must not trigger the card flip (interaction separation).
- Icons sourced from `lucide-react`.
- Responsive, production-ready single-page experience.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, `lucide-react`; `@/` path alias for imports.
- External links use explicit `window.open` rather than relying on default `<a>` behavior, for more reliable opening inside sandboxed preview environments.
- Email address contains a "ñ" (`diseñowebsalma@gmail.com`); `mailto` link must be properly encoded to avoid mail-client parsing issues.
- Bolt preview iframe can block new-tab navigation and `mailto`; links work correctly when app is opened in a new window or published.
- Project compiles successfully after button/link fixes.

## Open questions & assumptions

- Whether to replace the "ñ" email with an alternative address for maximum cross-client compatibility (user has not yet confirmed).
- Exact URLs for website and GitHub assumed to be already wired in code; not yet captured in memory.
- Whether "Ejemplos" links to a separate portfolio page or a section of the same site.