# AIBI SHOWROOM — women's clothing showroom, Алматы (client project)

Client: Instagram @aibi_showroom («Aibi | Fashion showroom | Almaty», 12,5K). Bio: «Эстетика 🇮🇹 🇰🇷 люкса · Стиль и
качество по доступной цене · г.Алматы, ул.Жарокова 230, ТД Florya 2 бутик · 10.00–20.00». WhatsApp 8 775 452 03 09,
Kaspi Red / Kaspi Рассрочка, delivery across Kazakhstan, order-from-catalogue by air cargo (1–4,5 days, 100% prepay).
Their captions name luxury houses (LP, BC, MMara…) — **never use those names on the site**; frames with brand overlays
are cropped (FOCUS in catalog.py) or skipped. Brief 2026-12-02: white onebyone.ua style, **Russian + Kazakh** (`/kz`),
photos from the last ~3 months. Port **3062**, Chrome. Folder `~/Desktop/aibi`. GitHub **plvn-code/aibi-showroom** (public, `~/.local/bin/gh`). Vercel: vladgogal account, project **aibi-showroom** → https://aibi-showroom.vercel.app (framework nextjs, SSO off, env NEXT_PUBLIC_SITE_URL). Deploy: `vercel --global-config ~/.vercel-crm deploy --prod --yes` (or `~/Desktop/_ig/ship.sh <folder> aibi-showroom aibi-showroom`); if the domain doesn't move, `vercel --global-config ~/.vercel-crm alias set <deployment url> aibi-showroom.vercel.app`. CLI deploys only; noindex until launch. Commit + push + deploy after each finished task.


**Talk to the user in Russian.** The client section at the top of this file says who the client is, the languages and
the port. Read `docs/STATUS.md` first.

## How the site is put together
- Template source: `~/Desktop/_shoptpl` (white onebyone.ua style, from LAIMA/Brooklyn). Shared code is copied into a site
  with `~/Desktop/_ig/sync.sh <folder>` — it never touches the site's own files:
  `src/lib/site.ts` (facts, languages, currency, chat), `src/content.ts` (all brand copy), `scripts/catalog.py`,
  `src/data/`, `public/`, `src/app/site.css`, icons/OG image, `CLAUDE.md`, `docs/`. Fix shared bugs in the template, then sync.
- Languages: `site.langs` — first is the default (no URL prefix), the second (kz) lives under `/kz/…`.
  Texts are `{ ru, kz }`; `ru` is the **primary slot** (it holds Ukrainian on a Ukrainian site). Interface strings
  are Russian in code and go through `src/lib/ua.ts` on Ukrainian sites (`tr(lang, ru, kz, ua?)`).
- Orders: `/checkout` → `api/orders` → Telegram if `TELEGRAM_BOT_TOKEN`+`TELEGRAM_CHAT_ID`, otherwise the order text is
  sent to the brand's chat (`site.chat`: WhatsApp prefilled; Direct/Telegram/Viber — text copied, chat opened).
- Wordmark = text (`site.logoText`), or a traced PNG via `site.logo` (CSS mask).

## Commands
```bash
./scripts/restart.sh                          # build + restart preview on the port in .port
npm run lint && npx tsc --noEmit              # must stay clean
PY=~/Desktop/nudes/research/.venv/bin/python
$PY -I scripts/prep.py <name>                 # ~/Desktop/_ig/<name>.json → research/ (posts since 2026-09-01)
$PY -I scripts/fetch.py covers|<code>…        # photos → research/raw/<code>_<i>.jpg (CDN links expire in days → re-scrape)
$PY -I scripts/frames.py <code>…              # 10 frames per reel → research/raw/<code>_f0…f9.jpg
$PY -I scripts/covers.py <sheet> · rows.py <sheet> <code>…   # contact sheets → research/sheets
$PY -I scripts/build.py                       # catalog.py + raw → src/data/catalog.json + public/images/{p,ed}
$PY -I scripts/reels.py <code>[:start]…       # muted loops → public/video
$PY -I scripts/brand.py "WORD" "SUBLINE" ed1 ed2 ed3   # icon, apple-icon, OG image
```
`node_modules` → symlink to `~/Desktop/nudes/node_modules`. Raw frames are deleted after a build (low disk).

## Rules
- Only facts from the brand's Instagram (bio, captions, highlights). No invented prices, sizes, addresses, history.
- Cards are 2:3 (`RATIO` in catalog.py); avoid frames with two people or items on hangers when a worn shot exists.
- Never put state-driven classes on a `[data-reveal]` element. Check 390 px and 1440 px (and the second language).
