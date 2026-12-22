# Hand of Love

Next.js (App Router) + Tailwind. Content currently comes from `src/lib/*.ts`; each getter is async so it can be swapped for Supabase without touching the pages.

```bash
npm install
npm run dev
```

## Structure

```
src/
  app/           routes (home, about, initiatives, gallery, get-involved, contact)
  components/
    layout/      Header, Nav, Footer
    ui/          Button, DonateButton, Section, PageHeader, Photo, ArchPhoto, FeatureRow, Tabs, CallToAction
    home/        Hero, Ribbon, StoryScroll, GiveBand, GalleryRibbon
    initiatives/ InitiativeIndex, InitiativeList, InitiativeFeature, Facts
    forms/       MailForm
    gallery/     GalleryGrid
  lib/           site config, content getters, cn helper
supabase/        schema.sql (run in the Supabase SQL Editor)
```

## Photos

Every image slot reads `public/photos/<slot>.jpg`. Each placeholder there carries its filename and recommended size, so replacing one means saving your photo over it with the same name (JPG, same proportions, under about 500 KB).

| File | Where it shows |
| --- | --- |
| hero-1 | Arch photo on the home hero (portrait, faces near the centre) |
| hero-2, hero-3 | Page banners and the small round photos on the hero (landscape) |
| story-1, story-2 | About page and banners (portrait) |
| pack | Give page banner and the home give band (portrait or landscape) |
| chapter-2020, chapter-2024, chapter-now | The scrolling story on the home page (portrait) |
| initiative-weekly, initiative-ikeja, initiative-becoming | Initiative sections and cards (portrait) |
| gallery-1 to gallery-6 | Gallery and the moving photo rows (mixed proportions, see the size in each file) |

Before launch: set the real email and the payment link (`donateUrl`, opens in a new tab) in `src/lib/site.ts`, and replace the sample gallery captions in `src/lib/gallery.ts`.

## Admin setup

1. Create a Supabase project and run `supabase/schema.sql` in the SQL Editor (it also creates the photo bucket). If you ran the old schema, drop those tables and policies first.
2. Copy `.env.local.example` to `.env.local` and fill in the URL and anon (publishable) key. Add both to your host too.
3. In Authentication, turn off new sign-ups, then add your user.
4. Make it an admin: `insert into profiles (id, role) select id, 'admin' from auth.users where email = 'you@example.org';`
5. Sign in at `/admin/login` and click "Import the current site content".
