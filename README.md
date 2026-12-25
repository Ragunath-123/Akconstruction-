# AK Construction: website and ERP dashboard prototype
Open `index.html` in a browser (internet needed for Bootstrap, fonts, charts and photos), or run `python3 -m http.server`.
Demo login: `admin` / `admin123`.

Frontend only: no real database, authentication, payments or secure file storage. Data is kept in localStorage.
Shared layouts are injected by `main.js` (public) and `admin.js` (admin, including the reusable list/add/edit/delete component).
Company figures, people, contacts and testimonials are sample content; replace them before real use.
Photos are hotlinked from Unsplash; replace with your own in `assets/images/`.
