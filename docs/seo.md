# Search and sharing

## Where each part lives

| Part | File | Result in `out/` |
| --- | --- | --- |
| Title, description, author, icons | `src/app/layout.tsx` | Every page |
| Canonical address, robots, sharing tags | `src/app/page.tsx` | Homepage only |
| Name, role, description, address | `src/content/portfolio.ts` | Used by all of the above |
| Structured data and sharing image details | `src/content/seo.ts` | `index.html` |
| Sitemap | `src/app/sitemap.ts` | `sitemap.xml` |
| Robots | `src/app/robots.ts` | `robots.txt` |
| Home screen name and icons | `src/app/manifest.ts` | `manifest.webmanifest` |

The homepage tags are in the page and not in the layout, because the 404 page would inherit them
and claim to be the homepage. Next.js marks the 404 page `noindex` itself.

## Structured data

Three linked items in [Schema.org](https://schema.org) terms: a `ProfilePage` about a `Person`, and
the `Organization` Floramorie, whose founder is that person.

- **Collabera and Ally Financial are left out on purpose.** `worksFor` states a current employer.
  The page text says it correctly: Collabera was the employer and Ally Financial was its client.
- Pace University is under `alumniOf`. No degree, award or date is included.
- No email address, phone number or location is included.

After launch, check it with the [Rich Results Test](https://search.google.com/test/rich-results) and
the [Schema.org validator](https://validator.schema.org).

## Sharing image

`public/images/social-preview.png`, 1200 x 630. It uses the site's own fonts, colors and cherry
blossom record. LinkedIn, Facebook, X and most messaging apps read the same tags.

To replace it, keep the name and size, and update `alt` in `src/content/seo.ts` if the words change.
Services remember old images, so after a change use a new file name (and update `url`), or refresh
it with LinkedIn's Post Inspector and Facebook's Sharing Debugger.

## Icons

Made from `public/images/AngelaLogo.png`, which is unchanged.

| File | Size | Used for |
| --- | --- | --- |
| `favicon-32.png`, `favicon-48.png` | 32, 48 | Browser tabs. Cropped closer, so the letter stays readable |
| `apple-touch-icon.png` | 180 | iPhone and iPad home screens |
| `icon-192.png`, `icon-512.png` | 192, 512 | Android and search results |

There is no SVG icon. The logo exists only as a 500-pixel picture, and tracing it would change the
lettering. If the original vector file turns up, add it as `icon.svg`. The logo's pink background is
part of its design, so the icons are not transparent. The 512-pixel icon is enlarged slightly from
500.

## Google Search Console, after launch

Nothing has been submitted. Once the new site is live:

1. Open [Search Console](https://search.google.com/search-console) and choose **Add property**.
2. Choose **Domain** and enter `angelabonsol.com`. This covers `www` and both `http` and `https`.
3. Google shows a TXT record. Add it where the domain's DNS is managed, beside the existing records.
   Do not change or delete the ones that point to GitHub Pages.
4. Choose **Verify**. DNS can take a few hours.
5. Under **Sitemaps**, submit `https://angelabonsol.com/sitemap.xml`.
6. Under **URL inspection**, enter `https://angelabonsol.com/`, then choose **Test live URL** and
   **Request indexing**.
7. After a week, check **Pages**. The old addresses, such as `/about.html`, should be listed as
   redirects or as having another canonical page. That is expected.

If changing DNS is not wanted, choose **URL prefix** in step 2 and the **HTML file** method. Put the
file Google provides in `public/`, unchanged.
