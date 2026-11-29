STATIC PORTFOLIO (no PHP) - works on GitHub Pages / Netlify

TO TEST ON YOUR LAPTOP: just double-click index.html (no XAMPP needed).

TO EDIT TEXT/LINKS: open index.html in VS Code and use Ctrl+F:
  - "yourusername" -> your LinkedIn link
  - project links  -> add a link inside the project's  <a class="vis" href="...">

CONTACT FORM:
  1. Go to formspree.io, create a free account, make a new form.
  2. Copy the form link (looks like https://formspree.io/f/abcdwxyz).
  3. Open js/main.js and replace  https://formspree.io/f/YOUR_FORM_ID  with your link.
  Until you do this, the form opens the visitor's email app instead.

GITHUB PAGES:
  1. New repository on GitHub (e.g. areeba-iqbal653.github.io or "portfolio").
  2. Upload everything inside this folder (index.html must be at the top level).
  3. Settings -> Pages -> Deploy from branch: main, folder: / (root) -> Save.
