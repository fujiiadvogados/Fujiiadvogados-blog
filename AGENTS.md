<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Public articles come only from published editorial_articles rows (reviewer-approved, or admin-published with published_without_review shown as a visible notice); src/lib/content.ts holds areas and private editorial suggestions, never a public fallback — prevents unreviewed analyses from appearing.
- Subarea routes use a shared browser-safe topic taxonomy and full-text filters over approved articles; AI related links resolve from that same approved list — keeps discovery consistent with editorial review.
- Legal queries use server-only Lovable AI Responses with the complete curated library and validated article links; readers receive informational summaries, not case-specific advice.
- Official bulletins fetch verified STJ Atom and STF RSS feeds on demand and every 30 minutes while visible; curated articles are revised separately so external news cannot silently rewrite legal analysis.
- Editorial review uses a role-checked atomic database function with version checks and append-only snapshot history captured by triggers — prevents stale approvals and preserves decisions across every editing path.
