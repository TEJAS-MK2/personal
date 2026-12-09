# PIJUSH — Personal Website

A personal website for Pijush Chakraborty: a student developer interested in systems, creative web experiences and developer tools.

**Live website:** https://pijush.runs-on.dev/  
**Repository:** https://github.com/TEJAS-MK2/personal

## Product direction

- Personal storytelling, not a project catalogue.
- Warm editorial interface with a persistent, optional dark theme.
- Responsive navigation across every published route.
- Keyboard-accessible command palette and read-only public Agent Mode.
- No authentication, user tracking, private activity or backend dependency.
- Reduced-motion support and semantic page structure.

## Stack

- React 19
- TypeScript
- Vite 6
- GitHub Pages + GitHub Actions

## Routes

- `/` — Home
- `/about` — About
- `/experiments` — Interests
- `/writing` — Writing
- `/uses` — Tools and setup
- `/now` — Current focus
- `/contact` — Contact

## Development

Requirements: Node.js 22+ and npm.

```sh
npm ci
npm run dev
npm test
npm run build
npm run test:smoke
```

## Privacy and infrastructure

The public website is a static frontend and does not use Supabase authentication or storage. The former Supabase project, private bucket, stored objects, authentication users and storage policies are intentionally preserved. Do not delete or modify those resources as part of website maintenance.

## Deployment

GitHub Actions builds the Vite application, prepares direct route documents and publishes `dist/` to GitHub Pages. The custom domain is configured through `CNAME`.

## Content accuracy

Only public self-description and the public GitHub profile are linked. The website does not publish private repositories, private activity, credentials, fabricated metrics or testimonials. Agent Mode displays the public guide in `/llms.txt`; it is not an interactive AI agent or MCP endpoint.

## License

See [LICENSE](LICENSE).
