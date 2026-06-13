# Meet the Leaders Page Design

## Goal

Add a new static `Meet the Leaders` page to the Raining Embers website, linked in the main navigation between `Guild Info` and `Roster`.

## Approved Direction

Use Option A: role-based sections. The page will present leadership in four stacked sections:

- Guild Master: 1 image
- Officers: 5 images
- Social Manager: 1 image
- Ambassadors: 2 images

## Page Structure

The new page will be `meet-the-leaders.html`. It will follow the current site pattern:

- Existing document metadata style, Google tag, stylesheet, favicon, fixed navigation, ember canvas, shared footer, and `js/main.js`.
- Hero section using the supplied image asset from `C:/Users/midni/Downloads/BE03191E-06C6-431F-A9A9-705D2CE8EED9.png`.
- A page title of `Meet the Leaders`.
- A short supporting line introducing the leadership group.
- A content section with the approved role groups in order.

## Navigation And Footer

Every top-level HTML page will add this link between `Guild Info` and `Roster`:

```html
<li><a href="meet-the-leaders.html" id="nav-meet-the-leaders">Meet the Leaders</a></li>
```

On `meet-the-leaders.html`, that link will have the active state.

The footer link list will also include `Meet the Leaders` between `Guild Info` and `Roster` for consistency.

## Images

The supplied hero image will be copied into the site `images/` directory with a descriptive filename.

Leader slots will use image elements so the placeholders can be replaced with real leader portraits in a future update. Placeholder imagery will match the dark ember visual language and maintain stable portrait/card dimensions across desktop and mobile.

## Styling

New CSS will be scoped to the leaders page classes and reuse existing tokens:

- Dark ember surfaces and borders
- Cinzel headings and Raleway body type
- Gold/ember section accents
- Existing reveal animation classes
- Responsive grids that collapse cleanly on narrow screens

Cards will use stable aspect ratios so text, images, and hover states do not shift the layout.

## Verification

Verify the finished work by:

- Checking that all pages include the new nav/footer link in the correct order.
- Opening `meet-the-leaders.html` in a browser and checking desktop and mobile layouts.
- Confirming the supplied hero image renders.
- Confirming the four sections show 1, 5, 1, and 2 image slots respectively.
- Running a basic static link/reference check over local HTML, CSS, JS, and image references.
