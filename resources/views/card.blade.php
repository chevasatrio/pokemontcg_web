<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🔴 {{ $card['name'] ?? 'Card Detail' }} - Pokemon TCG</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css\" rel=\"stylesheet\">
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&display=swap');
        body {
            min-height: 100vh;
            background: linear-gradient(135deg, #0c2340 0%, #1f3a88 45%, #0b1f3f 100%);
            color: #f8f9fa;
        }
        .detail-card {
            background: rgba(255,255,255,0.08);
            border: 1px solid rgba(255,255,255,0.12);
            backdrop-filter: blur(16px);
            border-radius: 1.5rem;
            padding: 2rem;
            box-shadow: 0 24px 50px rgba(0,0,0,.3);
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
        .detail-image-wrapper {
            width: 100%;
            max-height: 720px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 255, 255, 0.06);
            border-radius: 1.25rem;
            padding: 1rem;
        }
        .card-image {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
            display: block;
            border-radius: 1.25rem;
        }
        .detail-box {
            background: rgba(255,255,255,0.07);
            border-radius: 1.25rem;
            padding: 1.5rem;
        }
        .badge-type {
            margin-right: 0.5rem;
            margin-bottom: 0.5rem;
        }
        .btn-outline-light {
            border-color: rgba(255, 255, 255, 0.3);
            transition: all 0.3s ease;
        }
        .btn-outline-light:hover {
            background: rgba(255, 255, 255, 0.1);
            border-color: rgba(255, 255, 255, 0.8);
        }
        .back-button-section {
            display: flex;
            gap: 1rem;
            margin-bottom: 2rem;
            align-items: center;
        }
        .card-title-section {
            margin-bottom: 2rem;
        }
        .card-title-section h1 {
            font-size: 2.5rem;
            font-weight: 700;
            margin: 0;
        }
    </style>
</head>
<body>
    <div class="container py-5">
        <div class="back-button-section">
            @if(request()->has('from') && request('from') === 'search')
                <a href="/search?q={{ urlencode(request('q')) }}&filter={{ urlencode(request('filter')) }}" class="btn btn-outline-light btn-lg">
                    ← Back to Search Results
                </a>
            @else
                <a href="/" class="btn btn-outline-light btn-lg">
                    ← Back to Home
                </a>
            @endif
        </div>
        <div class="card-title-section">
            <h1 class="text-white">{{ $card['name'] ?? 'Card Detail' }}</h1>
        </div>

        @if($card)
            <div class="detail-card row g-4">
                <div class="col-lg-5">
                    <div class="detail-image-wrapper mb-3 mb-lg-0">
                        <img src="{{ $card['images']['large'] ?? 'https://via.placeholder.com/500x700?text=No+Image' }}" class="card-image" alt="{{ $card['name'] }}" onerror="this.src='https://via.placeholder.com/500x700?text=No+Image'">
                    </div>
                </div>
                <div class="col-lg-7">
                    <div class="detail-box text-white">
                        <h2 class="fw-bold">{{ $card['name'] }}</h2>
                        <p class="text-muted mb-4">{{ $card['set']['name'] ?? 'Unknown Set' }} • {{ $card['supertype'] ?? '' }}</p>
                        <div class="mb-3">
                            <span class="badge bg-warning text-dark me-2">Rarity: {{ $card['rarity'] ?? 'Unknown' }}</span>
                            <span class="badge bg-light text-dark">HP: {{ $card['hp'] ?? 'N/A' }}</span>
                        </div>
                        <div class="mb-4">
                            <strong>Type:</strong>
                            @if(!empty($card['types']))
                                @foreach($card['types'] as $type)
                                    <span class="badge bg-info text-dark badge-type">{{ $type }}</span>
                                @endforeach
                            @else
                                <span class="text-muted">Unknown</span>
                            @endif
                        </div>
                        @if(!empty($card['abilities']))
                            <div class="mb-4">
                                <h5>Abilities</h5>
                                <ul class="list-unstyled mb-0">
                                    @foreach($card['abilities'] as $ability)
                                        <li class="mb-3">
                                            <strong>{{ $ability['name'] }}</strong>
                                            <p class="mb-0 text-light">{{ $ability['text'] ?? '-' }}</p>
                                        </li>
                                    @endforeach
                                </ul>
                            </div>
                        @endif
                        @if(!empty($card['attacks']))
                            <div class="mb-4">
                                <h5>Attacks</h5>
                                <ul class="list-unstyled mb-0">
                                    @foreach($card['attacks'] as $attack)
                                        <li class="mb-3">
                                            <strong>{{ $attack['name'] }}</strong>
                                            <p class="mb-1 text-light">Damage: {{ $attack['damage'] ?? '—' }}</p>
                                            <p class="mb-0 text-light">{{ $attack['text'] ?? 'No description.' }}</p>
                                        </li>
                                    @endforeach
                                </ul>
                            </div>
                        @endif
                        <div class="d-flex flex-wrap gap-2">
                            <span class="badge bg-secondary">Set Code: {{ $card['set']['id'] ?? 'N/A' }}</span>
                            <span class="badge bg-secondary">Card No: {{ $card['number'] ?? 'N/A' }}</span>
                        </div>
                    </div>
                </div>
            </div>
        @else
            <div class="alert alert-warning bg-warning bg-opacity-10 text-warning border-warning">Card not found.</div>
        @endif
    </div>
</body>
</html>