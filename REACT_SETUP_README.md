# React Setup Commands

## 1. Install Dependencies
```bash
cd c:\xampp\htdocs\tcg_1
npm install
```

## 2. Build Assets (Development)
```bash
npm run dev
```

## 3. Build Assets (Production)
```bash
npm run build
```

## 4. Start Laravel Server
```bash
php artisan serve
```

## 5. Access React App
Open browser to: `http://localhost:8000/react`

## File Structure Created:
```
resources/
├── js/
│   ├── App.jsx                    # Main React app
│   ├── components/
│   │   ├── Home.jsx              # Converted home page
│   │   ├── SearchResults.jsx     # Search results component
│   │   ├── CardDetail.jsx        # Card detail component
│   │   └── Layout.jsx            # Layout wrapper
│   └── app.js                    # Updated to render React
├── css/
│   └── app.css                   # Updated with React styles
└── views/
    └── react-app.blade.php       # React app entry point

routes/
└── web.php                       # Added /react route

vite.config.js                    # Updated with React plugin
package.json                      # Updated with React dependencies
```

## What's Working:
✅ React components created and structured
✅ Vite configured for React
✅ Dependencies added to package.json
✅ Routes configured
✅ Basic component conversion completed

## Next Steps:
1. Run `npm install` to install React dependencies
2. Run `npm run dev` to start Vite dev server
3. Start Laravel with `php artisan serve`
4. Visit `/react` route to see the React app
5. Gradually migrate more functionality from Blade to React