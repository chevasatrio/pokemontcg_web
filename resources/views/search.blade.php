<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🔴 Search Results - Pokemon TCG</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&display=swap');
        
        .pokemon-title {
            font-family: 'Fredoka', sans-serif;
            font-weight: 700;
            letter-spacing: 2px;
        }
        body {
            min-height: 100vh;
            background: linear-gradient(135deg, #0c2340 0%, #1f3a88 45%, #16213e 100%);
            color: #f8f9fa;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .card {
            border: none;
            border-radius: 1.2rem;
            overflow: hidden;
            transition: transform 0.25s ease, box-shadow 0.25s ease;
            background: rgba(255,255,255,0.12);
            backdrop-filter: blur(20px);
        }
        .card:hover {
            transform: translateY(-6px);
            box-shadow: 0 24px 50px rgba(0, 0, 0, .32);
        }
        .card-image-wrapper {
            width: 100%;
            height: 520px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 255, 255, 0.06);
            padding: 1rem;
        }
        .card-img-top {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
            display: block;
        }
        .card-body {
            min-height: 170px;
        }
        .card-title {
            color: #ffffff;
            font-weight: 700;
            letter-spacing: 0.02em;
        }
        .card-text {
            color: rgba(255, 255, 255, 0.82);
            font-size: 0.95rem;
            line-height: 1.5;
        }
        .pack-label {
            color: rgba(255, 255, 255, 0.76);
        }
        .badge-type {
            margin-right: .35rem;
            margin-bottom: .35rem;
        }
        .page-header {
            padding: 40px 0 20px;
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
        .search-summary {
            color: #d7d7d7;
        }
        .pokemon-title {
            font-family: 'Fredoka', sans-serif;
            font-weight: 700;
            letter-spacing: 2px;
        }
        
        .pokemon-title::before {
            content: '🔴';
            margin-right: 10px;
        }
        
        .btn-light-outline {
            border: 2px solid rgba(255, 255, 255, 0.3);
            color: rgba(255, 255, 255, 0.9);
            transition: all 0.3s ease;
        }
        .btn-light-outline:hover {
            border-color: rgba(255, 255, 255, 0.8);
            background: rgba(255, 255, 255, 0.08);
        }
    </style>
</head>
<body>
    <div class="container page-header">
        <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
            <div>
                <h1 class=\"pokemon-title display-6 text-white mb-1\">Search Results for \"{{ $query }}\"</h1>
                <p class="search-summary">{{ count($cards) }} card(s) found using {{ $searchLabel }} search.</p>
            </div>
            <div>
                <a href="/" class="btn btn-outline-light btn-lg">← Back to Home</a>
            </div>
        </div>
    </div>

    <div class="container mb-4">
        <form action="/search" method="get">
            <div class="row g-2 align-items-center">
                <div class="col-md-3">
                    <select class="form-select form-select-lg" name="filter">
                        <option value="name" {{ ($filter ?? 'name') === 'name' ? 'selected' : '' }}>Name</option>
                        <option value="type" {{ ($filter ?? '') === 'type' ? 'selected' : '' }}>Type</option>
                        <option value="set" {{ ($filter ?? '') === 'set' ? 'selected' : '' }}>Set</option>
                        <option value="rarity" {{ ($filter ?? '') === 'rarity' ? 'selected' : '' }}>Rarity</option>
                        <option value="subtypes" {{ ($filter ?? '') === 'subtypes' ? 'selected' : '' }}>Sub Types</option>
                        <option value="supertypes" {{ ($filter ?? '') === 'supertypes' ? 'selected' : '' }}>Super Types</option>
                    </select>
                </div>
                <div class="col-md-7">
                    <input type="text" name="q" value="{{ $query }}" class="form-control form-control-lg" placeholder="Search by {{ strtolower($searchLabel) }}..." required>
                </div>
                <div class="col-md-2 d-grid">
                    <button class="btn btn-primary btn-lg" type="submit">Search</button>
                </div>
            </div>
        </form>
    </div>

    <div class="container">
        @if(!empty($error))
            <div class="alert alert-danger bg-danger bg-opacity-10 text-danger border-danger">{{ $error }}</div>
        @endif
        @if(!empty($cards))
            <div class="row gy-4">
                @foreach($cards as $card)
                    <div class="col-12 col-md-6 col-lg-4">
                        <div class="card h-100">
                            <div class="card-image-wrapper">
                                <img src="{{ $card['images']['large'] ?? 'https://via.placeholder.com/300x400?text=No+Image' }}" class="card-img-top" alt="{{ $card['name'] }}" onerror="this.src='https://via.placeholder.com/300x400?text=No+Image'">
                            </div>
                            <div class="card-body d-flex flex-column">
                                <h5 class="card-title">{{ $card['name'] }}</h5>
                                <p class="card-text pack-label mb-3">{{ $card['set']['name'] ?? 'Unknown Set' }}</p>
                                <div class="mt-auto">
                                    <a href="/card/{{ urlencode($card['id']) }}?from=search&q={{ urlencode($query) }}&filter={{ urlencode($filter) }}" class="btn btn-primary w-100">View Details</a>
                                </div>
                            </div>
                        </div>
                    </div>
                @endforeach
            </div>
        @else
            <div class="alert alert-warning bg-warning bg-opacity-10 text-warning border-warning">No cards found. Try another search term.</div>
        @endif
    </div>
</body>
</html>