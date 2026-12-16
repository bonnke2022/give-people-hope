# Image rules

Read this before adding a file to `public/images/`.

## The one rule that matters

**Never use a photograph of a real, identifiable person to stand in for a beneficiary
of a cause they have nothing to do with.** Not from Pexels, not from Unsplash, not
from anywhere. It is misleading, it breaks the photographer's model release for that
use, and on a fundraising page it is the kind of thing that gets a platform
investigated.

## What stock photography is allowed for

Atmosphere and the platform itself: light, landscapes, hands, water, plants,
textures, buildings at a distance, everyday hope/kindness scenes. Nothing that claims
to be *this* cause.

When stock is used, the campaign carries a `photo` object with `illustrative: true`,
and the page prints "Illustrative photo, not this cause." next to the credit.

## Cause photography

Comes from the organiser, in writing, with consent from anyone recognisable.
If consent is not in the application, the page ships illustration instead.
Extra care for children: explicit guardian consent and no beneficiary implication.

## Sourcing

| Source | Free commercial use | Attribution | Notes |
| --- | --- | --- | --- |
| Pexels | Yes | Not required | Cleanest for atmosphere. Account needed to download. |
| Unsplash | Yes | Not required | Same. Avoid the "Unsplash+" paid images. |
| Pixabay | Yes | Not required | Mixed quality. |
| StockSnap | Yes (CC0) | Not required | Verify license on source page before use. |
| Wikimedia Commons | Yes, per file | Usually required | Best for documentary/place photos. Check each file page. |

Never hotlink a CDN URL in production. Download the file, keep it under
`public/images/`, and record where it came from below.

## Register

Add one line per file.

| File | Source page | Author | Licence | Used for | Illustrative? |
| --- | --- | --- | --- | --- | --- |
| hero-sunrise.jpg | StockSnap (record exact URL before launch) | StockSnap contributor | CC0 | atmosphere / hero | yes |
| library.jpg | StockSnap (record exact URL before launch) | StockSnap contributor | CC0 | atmosphere / safety | yes |
| market.jpg | StockSnap (record exact URL before launch) | StockSnap contributor | CC0 | atmosphere / browse | yes |
| open-books.jpg | StockSnap (record exact URL before launch) | StockSnap contributor | CC0 | atmosphere / bento | yes |
| rocky-hills.jpg | StockSnap (record exact URL before launch) | StockSnap contributor | CC0 | atmosphere / bento | yes |
| rural-road.jpg | StockSnap (record exact URL before launch) | StockSnap contributor | CC0 | atmosphere / apply | yes |
| solar-roof.jpg | StockSnap (record exact URL before launch) | StockSnap contributor | CC0 | atmosphere / bento | yes |
| stethoscope.jpg | StockSnap (record exact URL before launch) | StockSnap contributor | CC0 | atmosphere / bento | yes |
| water.jpg | StockSnap (record exact URL before launch) | StockSnap contributor | CC0 | atmosphere / bento | yes |
