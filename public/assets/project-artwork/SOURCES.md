# Original portfolio artwork

These assets are matched by the exact project title, not by card order.
The rendering manifest is `src/lib/project-artwork.json`.

Source: the original published portfolio at https://fennytkporto.figma.site/
and its published component bundle
`/_components/v2/dcbfe515a6e1f50b3e392a4e2f8ab366a5c5e582.js`.
The original `src/app/App.tsx` file was not included in the current attachments.
The published bundle was read to recover its project `img`, `centerMark`,
`centerLogo`, `centerLogoBlend`, and `centerLogoFilter` values.

The uploaded original logo files were used for Pro Archery Shop, Klub HC, and
Ponca Food. Other local originals were recovered from the published bundle's
asset URLs. Existing Unsplash URLs were downloaded exactly as declared in that
source (700×500 crop); no replacement photographs were selected.

All images are stored in this dedicated directory with project-specific names,
without overwriting any existing profile, employer, client, or tool assets.
Source image bytes are preserved; the UI uses cover-fit for cover images and
contain-fit for the centered logos, with the original overlay settings.

This change affects portfolio card artwork only. The case-study Design Results
area remains unchanged because cover images are not substitutes for final
project deliverables.
