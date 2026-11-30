# Deployment status

_Last updated: 2026-11-30_

| Item | State |
|---|---|
| GitHub repository | `OhitsdiscosundaysLLC/discosundays-website` (branch `main`) |
| Vercel project | `disco-sundays-website` (`prj_qpFigU5QMHi2yMAMj1EyQAJzkCMB`, team DIsco Sundays LLC), linked to the repository |
| Separate from the CRM | Yes. `disco-sundays-crm` and `marylandrecordingstudio` were not touched. |
| Build settings | Framework Next.js, Node 22.x, default install and build (`npm run build`), Ignored Build Step skips commits without site data |
| Custom domain | **None attached.** discosundays.com still points at Shopify and is unchanged. |
| Deployment protection | Vercel Authentication on for all deployment URLs (log in to the Vercel team to view) |
| Indexing | `robots.txt` disallows everything until `ALLOW_INDEXING=1` is set at launch |
| Environment variables | `RESEND_API_KEY` (sensitive, Production only), `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (Production + Preview). No secret is in the repository. |
| Last tested build | Production `dpl_5MQ98AW5FGGzXTbDVJ5jZ5zEwu3A` (`main` `6a6f336`, disco-sundays-website.vercel.app): **48/48** functional checks on the deployed URL |

## History

| Date | Deployment | Notes |
|---|---|---|
| 2026-11-24 | `dpl_B6Y6mcP47ms8TtHNWnJne1iszmj3` | First preview, uploaded directly (before the repository existed) |
| 2026-11-25 | `dpl_4ghvPSYJ7sFDiGrwxRZ1Hmeo86fj`, `dpl_FksbqPYvZc9LoWMDvUx3qXfBjSz1` | Failed: temporary bundle not reachable / build script mismatch. Superseded by Git deployments. |
| 2026-11-25 | `dpl_5pV4RdV2M15XPjNk6pU5gRKW2cmH` (preview) | Uploaded build of exactly this code and data. **27/27 functional checks passed on the deployed URL.** |
| 2026-11-25 | `dpl_NEcmmYq1ZQn1GmEbgArii5MMb2Gj` | Code-only commit, skipped by the Ignored Build Step as intended |
| 2026-11-25 | `dpl_B3ymognsjTRLQUmWArWi3DDKh8VN` (from GitHub `9a6f75d`) | **Built from the repository with code + data. 27/27 functional checks passed on the deployed URL.** Aliases: disco-sundays-website.vercel.app (Vercel-auth protected). |
| 2026-11-30 | `dpl_BMYccTfQvxiXsJmqeAzUUkXJBE5Q` (preview from `improvements` `9ca171f`) | Square booking, Elfsight removal, Resend, performance. **48/48 on the deployed URL.** Fast-forwarded into `main`. |
| 2026-11-30 | `dpl_5MQ98AW5FGGzXTbDVJ5jZ5zEwu3A` (production from `main` `6a6f336`) | **48/48 on disco-sundays-website.vercel.app.** discosundays.com not touched. |
