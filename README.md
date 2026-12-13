# ARIA Fashion — Full React (Vite) Project

## How to Run from Terminal
1. Extract the `aria-react-app` folder and open it in VS Code.
2. Open the VS Code Terminal (`Ctrl + ~` or `Terminal > New Terminal`).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Click the `http://localhost:5173` link shown in the terminal (or it will open automatically in your browser).

## Folder Structure
- `index.html`: Main Vite HTML template
- `package.json`: Project dependencies (`react`, `react-dom`, `react-router-dom`, `vite`)
- `src/main.jsx`: React root entry point
- `src/App.jsx`: Client-side routing for all pages
- `src/context/ShopContext.jsx`: Shared state for Cart, Wishlist, Dark Mode, Toast & Search
- `src/components/`: Reusable `Navbar.jsx`, `Footer.jsx`, `ProductCard.jsx`, `SearchOverlay.jsx`
- `src/pages/`: Separate `.jsx` pages (`HomePage.jsx`, `WesternPage.jsx`, `EthnicPage.jsx`, `AccessoriesPage.jsx`, `FootwearPage.jsx`, `SalePage.jsx`, `ContactPage.jsx`, `CartPage.jsx`, `WishlistPage.jsx`, `SearchPage.jsx`, `LoginPage.jsx`)
- `src/data/productsData.js`: All product catalogs and categories
- `src/styles/global.css`: Unified ARIA stylesheet
