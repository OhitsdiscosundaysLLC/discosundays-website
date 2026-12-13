# Media Library Specification

Status: specification. Extends the existing media library (`lib/cms/media.ts`, table `media`, Vercel Blob storage). **Note:** Blob uploads have not yet been exercised on production; that test is part of Phase 2 acceptance and needs owner approval because it creates a real file.

## 1. Existing (reused)

Upload to Vercel Blob, list, alt text, delete with usage check, usage tracking (`uses`), source distinction (theme assets vs uploads).

## 2. Additions

| Feature | Detail | Phase |
|---|---|---|
| Folders | Virtual folders (`folder` column exists); create/rename/move; default folders: Studio, Artists, Events, Products, Brand, Uploads | P2 |
| Metadata | Alt text (EN/ES), caption, credit/photographer, licence note, tags | P2 |
| Focal point | Click to set; used for every crop/`object-position` | P2 |
| Image variants | Served through Next/Vercel image optimisation (`srcset` widths 360–2560, AVIF/WebP); originals kept | P2 |
| Replace everywhere | Upload a new file in place of an existing one; all uses update on next publish; old file kept in history | P2 |
| Usage | “Used on 4 pages” list with links; blocks deletion while in use (override = remove from pages first) | P2 (extends existing) |
| Video | MP4/WebM upload (max 200 MB), poster frame selection, optional captions (.vtt) | P3 |
| Audio | MP3/WAV/AAC upload (max 100 MB), waveform precomputed on upload (peaks JSON), duration | P3 |
| Documents | PDF/ZIP for downloads (EPK, rate card), max 50 MB | P3 |
| 3D / Lottie | GLB ≤ 5 MB, Lottie JSON validated | P5 |
| Search & filter | By name, folder, type, tag, missing alt text, unused | P2 |
| Bulk actions | Multi-select move, tag, delete (unused only) | P3 |
| Import from URL | Not offered (prevents hotlinking/copyright issues); owner downloads and uploads | — |

## 3. Upload rules and safety

- Allowed types by MIME sniffing *and* extension: JPEG, PNG, WebP, AVIF, GIF, SVG (sanitised), MP4, WebM, MP3, WAV, AAC, PDF, ZIP, GLB, JSON (Lottie only).
- Max image size 25 MB; images larger than 6000 px on the long edge are rejected with a message.
- SVG sanitised on upload (no scripts, event handlers, external references, `foreignObject`).
- EXIF location data stripped from JPEGs on upload (privacy).
- Uploads go directly from the browser to Blob with a short-lived server-issued upload token (existing pattern), so the Blob read/write token is never exposed.
- Permissions: `media.upload` (owner, admin, editor), `media.delete` (owner, admin).

## 4. Costs

Vercel Blob charges by stored GB and data transfer beyond the plan’s included amounts. Video and audio can grow storage quickly; the library shows total storage used. Large video hosting may be better on YouTube/Vimeo embeds (no Blob cost). Any plan change is an owner decision.

## 5. Picker UX

Opened from any media prop: grid with folders sidebar, search, upload drop zone, recent, and a details pane (alt, focal point, caption, credit, usage). Choosing an image without alt text prompts for it (or “decorative”).
