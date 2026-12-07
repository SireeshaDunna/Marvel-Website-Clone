Marvel Movies & Series Explorer
A responsive fan redesign of the Marvel Movies page. The catalog features six movies and six series that premiered between 2008 and 2022. Built with HTML, CSS and JavaScript, the site runs without npm, a build step, or API keys.
Try the watchlist
Choose Series, search for Loki, and open its title card. Select Save to collection, then open My collection in the header. Refresh the page to see the saved title persist in the same browser.
Local preview
Open index.html, or serve this folder using Python for reliable browser storage:
py -m http.server 8000
On macOS or Linux use python3 in place of py. Visit http://localhost:8000.
Features
- Switch between movies, series and saved titles. Search the active view by title or year.
- Select a poster for a synopsis and a link to its official Marvel page. Save or remove titles from your browser’s collection.
- Explore three pages of editorial spotlights, browse soundtrack selections and open Spotify to listen.
- Open the Disney+ Marvel hub or the official comics library. External services require an internet connection.
- Visit Archive for the companion character and comics guide. Its collection is separate from saved screen titles.
Publish
Create an empty GitHub repository and run these commands from the directory containing index.html. Substitute your repository URL for the example.
git init -b main
git add .
git commit -m "Build interactive Marvel movies and series portfolio"
git remote add origin https://github.com/SireeshaDunna/Marvel-Website-Clone.git
git push -u origin main
In the repository, choose Settings → Pages → Deploy from a branch → main → / (root), then Save.
Files and credits
index.html, cinema.css and cinema.js implement the main experience. archive.html, style.css and app.js implement the companion guide. assets/ contains local WebP artwork. Promotional banner crops and the logo come from the supplied Marvel screenshots. Movie posters and series title cards are from the English Wikipedia infobox for each production. All Marvel branding and related artwork belong to their respective rights holders. This unofficial student portfolio project is a new implementation inspired by the supplied references.
