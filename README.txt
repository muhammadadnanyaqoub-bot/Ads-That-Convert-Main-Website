ADS THAT CONVERT — website (v2 redesign, December 2026)
=======================================================

UPLOAD (GitHub → Vercel deploys automatically)
  Upload EVERYTHING in this folder to the root of the GitHub repo, including the
  "assets" folder. Same file names replace the old pages automatically.

WHAT'S WHERE
  *.html                 the 13 pages (home, services, industries, results, about, contact,
                         4 industry pages, privacy, terms, email-policy)
  assets/site.css        all the styling for every page (one file, cached by browsers)
  assets/site.js         all the animations, Cal.com booking, Google Tag Manager, cookie notice
  assets/fonts/          the 3 fonts, hosted on your own site (faster than Google Fonts)
  assets/img/            logos (maroon / white / black, crisp SVG), favicon, social preview image
  assets/img/results/    all result screenshots (compressed WebP)
  sitemap.xml, robots.txt, llms.txt, vercel.json

GOOD TO KNOW
  • Tracking (GTM → Meta Pixel) only fires on adsthatconvert.agency, so local previews
    never add fake visits to your ad data.
  • email-policy.html has NO scripts on purpose (SURBL requirement). Keep it that way.
  • After changing site.css or site.js, bump the "?v=20261216" number in the pages so
    browsers fetch the new version.
