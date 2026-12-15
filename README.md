# Suryakanth R

The complete site is in **dist**. Open index.html to preview it, or serve the folder with any static host. It runs without a build or package installation. For a local web server run `python -m http.server 8000 --directory dist`.

## Updating the portfolio

- Edit the introduction, social links, about section and form in index.html.
- Edit the projects, roles, schools and awards in projects.js. The four featured scenes in index.html match projects by the data-case value. Each web entry points to a screenshot in images and a live domain. Project entries use local prototype photos or original SVG illustrations from images/covers. The index searches the project fields, and a project can have more than one category. The blue glove illustration and Himalayan backdrop are generated cover art.
- Edit the keyboard legends and explanations in skills.js. The three categories each have twelve keys. With focus in the skills section you can use QWER, ASDF and ZXCV. The blue dial cycles through categories.
- The featured scenes, photo stack and career pass are controlled by studio.js. The photo stack supports swiping and the previous and next controls. The motion settings follow the device preference.
- The black-and-white hero is an AI-generated studio portrait based on three supplied photographs. Replace images/suryakanth-hero.webp with a transparent portrait in the same 4:5 proportions to change it. The browser samples it on demand. Run `python sample.py` with Pillow installed to refresh the offline fallback.
- The updated two-page résumé is dist/Suryakanth-R.pdf. To revise it, update the descriptions in resume.py and the structured records in dist/projects.js. Rebuild it with `python resume.py` using Node.js, ReportLab and fontTools. The latest supplied internship dates supersede the older CV.
- The original Formspree destination remains in the form action. Verify delivery from your own inbox before directing public traffic to the site.
- Theme colors and responsive layouts are in style.css, studio.css and folio.css. The font licenses are included under fonts.

## Project navigation

The Work section starts with four featured projects. Use the filmstrip or swipe the stage. All projects jumps to #project-index. The list shows six projects per page. Filter by group or search across titles, tools and descriptions. Web projects use url, other projects can use photos, repos or both. Keep asset identifiers stable so references from skills, awards and roles continue to resolve. Repositories are relative to the Suryakanth2004 GitHub account.

Experience lists seven roles with full details and a separate education view. Select a role to update the hanging pass, then choose View role. On phones, selection opens the full role directly.

## Awards gallery

All seven entries use original trophy illustrations. The event photos and participation certificate are separate files from the original portfolio. The carousel works with touch, mouse and keyboard. Select the center trophy or View details to turn the model, inspect the supporting materials or see related work. All awards opens a compact index.

- Update the awards array in dist/projects.js. Keep the designs array in dist/awards.js in the same order. Each design uses a trophy filename and an optional project asset ID.
- The layout and mobile breakpoints are in dist/awards.css. Rotation frames load only when an award is opened. Reduced motion turns off the automatic spin.
- Prebuilt art is in dist/images/awards. To regenerate it with Blender 4.3 and ImageMagick installed, run `bash models/build.sh` from the project root. Each model has one 720 px front render and a sheet of 32 views in eight columns and four rows.

## Suryakanth Studio

Serve the contents of the personal portfolio’s dist folder at suryakanth.in and the separate freelance portfolio’s dist folder at studio.suryakanth.in. The Hire me navigation link and the invitation between Work and Skills both point to https://studio.suryakanth.in/ in dist/index.html.

The private preview uses the existing studio preview until the custom domains are set up. This override in dist/freelance.js applies only on suryakanth-r-portfolio.shakti-7969.chatgpt.site. The styling is in dist/freelance.css. The retro computer animation respects the visitor’s reduced motion setting.
