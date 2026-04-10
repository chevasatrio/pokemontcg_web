<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pokemon TCG App</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        body {
            min-height: 100vh;
            background: linear-gradient(135deg, #0d1b2a 0%, #1f4068 45%, #16213e 100%);
            color: #f8f9fa;
        }
        .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
        }
        .hero-card {
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.12);
            backdrop-filter: blur(16px);
            box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
        }
        .hero-title {
            text-shadow: 0 4px 20px rgba(0,0,0,.45);
        }
        .btn-primary {
            background-color: #ffcb05;
            border-color: #ffcb05;
            color: #1f3b68;
        }
        .btn-primary:hover {
            background-color: #ffd84d;
            border-color: #ffd84d;
        }
        .form-control {
            min-height: 56px;
            border-radius: 0.75rem;
        }
        .search-button {
            border-radius: 0.75rem;
        }
    </style>
</head>
<body>
    <div class="container hero">
        <div class="hero-card p-5 rounded-4 mx-auto text-center" style="max-width: 800px;">
            <h1 class="hero-title display-5 fw-bold mb-4">Pokemon TCG Card Search</h1>
            <p class="lead text-light mb-4">Cari kartu Pokemon TCG dengan cepat menggunakan public API gratis. Temukan nama, set, rarity, dan detail lengkap kartu favoritmu.</p>
            <form action="/search" method="get">
                <div class="input-group shadow-sm rounded-pill overflow-hidden mb-3">
                    <select class="form-select form-select-lg border-0" name="filter" style="max-width: 180px;">
                        <option value="name">Name</option>
                        <option value="type">Type</option>
                        <option value="set">Set</option>
                    </select>
                    <input type="text" name="q" class="form-control form-control-lg border-0" placeholder="Search Pokemon cards, e.g. Pikachu" required>
                    <button class="btn btn-primary btn-lg search-button" type="submit">Cari</button>
                </div>
            </form>
            <p class="text-muted">Search by card name, type, or set name using the filter above.</p>
            <p class="text-muted mt-4">Powered by <strong>PokemonTCG.io</strong></p>
        </div>
    </div>
</body>
</html>