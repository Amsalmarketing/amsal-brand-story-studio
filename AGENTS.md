<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All editable site copy and lists (contact details, services, projects, testimonials, form options) live in `src/lib/site-data.ts`; pages read from it. Why: one place to update content.
- Shared layout pieces live in `src/components/site/` (Header, Footer, sections, buttons, Reveal); CTA styles come from `btn` in `buttons.ts`. Why: consistent look across pages.
- Form submissions go through server functions in `src/lib/inquiry.functions.ts`, validated by `src/lib/inquiry.schema.ts`, inserted with the visitor-level client in `supabase-public.server.ts` (insert-only access rules, no reads). Why: submissions must be stored and never readable by visitors.
- Server-shared option lists stay in files without icon or image imports (`site-data-options.ts`). Why: keeps server code free of UI assets.
- Sample projects, results and testimonials must stay visibly labeled as samples/placeholders until real ones are supplied. Why: owner forbids invented client results.
- Page images are bundled files in `src/assets/*.webp` imported directly, not CDN `.asset.json` pointers; avoid "marketing", "campaign", "ad" in image filenames. Why: owner reported CDN-path images not displaying on the published site; same-origin bundled files load like the rest of the site. Old pointers stay until the next publish no longer references them.
