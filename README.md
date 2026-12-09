# Refit Consulting website

Static marketing site for Refit Consulting, an AI and automation consultancy for small and mid-sized businesses.

- `index.html`: the main one page site (hero graphic, services, process, industries, FAQ, contact)
- `logos.html`: brand page with six logo concepts, palette and typography
- `css/styles.css`, `js/main.js`: styles and small interactions (mobile menu, scroll reveal, form)
- `brand/`: the final logo files (horizontal logo, mark, app icon and square profile picture) as SVG and PNG, for dark and light backgrounds. Lettering is converted to shapes, so no fonts are needed. Also LinkedIn banners: `linkedin-banner-company.png` (company page, 1128 x 191 at 2x) and `linkedin-banner-personal.png` (personal profile, 1584 x 396 at 2x).
- `logos/`: every concept mark as SVG in dark, light and app icon versions, plus `favicon.svg`

No build step. Live at https://refitconsulting.org via GitHub Pages, served from the `claude/happy-keller-0swddg` branch (the `CNAME` file sets the domain). Anything pushed to that branch goes live within a minute or two.

## Before launch

1. Contact form: submissions go to refit.consulting@gmail.com through FormSubmit. The first submission sends a one-time activation email that must be confirmed. FormSubmit then offers a random alias that can replace the email address in the form's `action`, so the address isn't in the page source.
2. Add the LinkedIn URL in the footer.
3. Add real testimonials and case studies once you have them.
