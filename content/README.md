# Helping Hands content

## Monthly featured flyers (recommended: local screen)

On your **local** dev site, open:

**http://127.0.0.1:43123/local/monthly-flyers**

Use that screen to upload up to four flyers (image, title, link, display dates). It is **not** linked from public navigation and is unavailable in production builds.

You can also edit `monthly-flyers.json` by hand if needed.

## Monthly featured flyers (`monthly-flyers.json`)

Up to **four** flyers can appear on **Get Involved** for the current date range.

1. Save flyer images under `public/content/flyers/` (create the folder if needed), for example:  
   `public/content/flyers/december-lunch.jpg`
2. Add entries to the `"flyers"` array in `monthly-flyers.json`:

```json
{
  "flyers": [
    {
      "title": "First Thursday Lunch",
      "image": "/content/flyers/december-lunch.jpg",
      "href": "https://www.denverumc.org/events/first-thursday-lunch/2026-11-05",
      "displayStart": "2026-11-01",
      "displayEnd": "2026-11-30"
    }
  ]
}
```

| Field | Meaning |
| --- | --- |
| `title` | Accessible name for the flyer (shown on hover / screen readers) |
| `image` | Path starting with `/content/flyers/…` under `public/` |
| `href` | Where visitors go when they click the flyer |
| `displayStart` | First day to show (YYYY-MM-DD) |
| `displayEnd` | Last day to show (YYYY-MM-DD) |

If no flyers match today’s date, the website **hides** the flyer section entirely.

After saving, refresh the local site (or redeploy when you are ready).