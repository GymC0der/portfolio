# Roshan Sinha portfolio

Extract the ZIP. Open the folder in VS Code and use Live Server, or run `python -m http.server 8000` in the folder and open http://localhost:8000. Serving the folder lets the portrait canvas read the photo.

## Common changes

- Edit content.js for the home page bio, About Me text, social links, contact message and featured projects.
- Reorder project entries in content.js to change the gallery order. Set url for a live link and action for its button text. Omit both for projects without a live site.
- Duplicate an object in projects to add a project. Separate entries with commas. The scroll distance, index and gallery update automatically.
- Set title, label, info, tools, paper, views and slides. Use one caption in views for each file in slides. The first image is the cover. For phone projects with at least three screenshots, set mobileScreens to true.
- Place screenshots in images and use paths such as images/menu.webp. Images retain their proportions. Open a project and select its central image or caption to enlarge it.
- Replace resume.pdf with a new PDF of the same name. Replace about.webp with a 3:4 photograph for the About Me puzzle. Replace portrait.webp with a centred 3:4 photo in the same pose and framing. The cutout and depth profile in portrait.js are fitted to the current face.
- Edit portfolio.html for the separate About, Skills and Experience pages and the classic computer portfolio.
- signal.css controls colours and layout. work.js controls scrolling and the gallery. There is no build step.

## Deploy

For a separate host, publish the extracted folder containing index.html. Keep filenames and subfolders intact. The ZIP contains your contact details and résumé. Review those before sharing publicly. The contact backdrop uses a crop of the supplied reference clip. Replace hall.webp if you need different artwork.
