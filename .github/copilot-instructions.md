# Portfolio Engineering Guardrails

- Never place secrets in `NEXT_PUBLIC_*`, `VITE_*`, or any client-side source.
- Every new page must include a unique title, meta description, h1, canonical tag, and sitemap entry.
- Every new paid API endpoint must include server-side rate limiting and token/input caps.
- Keep canonical URLs pointed to the approved production domain, never a Vercel preview domain.
- Preserve one h1 per page and a logical h1-to-h2-to-h3 heading hierarchy.
- Keep robots and sitemap files limited to indexable production URLs.
- Never lazy-load the hero/LCP image and preserve explicit image dimensions for layout stability.
