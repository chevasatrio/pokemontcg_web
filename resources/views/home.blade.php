<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🔴 Pokemon TCG App</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&display=swap');
        
        .pokemon-title {
            font-family: 'Fredoka', sans-serif;
            font-weight: 700;
            letter-spacing: 3px;
            position: relative;
            display: inline-block;
        }
        
        .pokemon-title::before {
            content: '🔴';
            margin-right: 10px;
            animation: bounce 0.6s infinite;
        }
        
        @keyframes bounce {
            0%, 100% {
                transform: translateY(0);
            }
            50% {
                transform: translateY(-10px);
            }
        }
        body {
            min-height: 100vh;
            background: linear-gradient(135deg, #0d1b2a 0%, #1f4068 45%, #16213e 100%);
            color: #f8f9fa;
        }
        .hero {
            min-height: auto;
            display: flex;
            align-items: center;
            padding: 60px 0;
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
        .filter-tabs {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-bottom: 2rem;
            flex-wrap: wrap;
        }
        .filter-btn {
            padding: 0.75rem 1.5rem;
            background: rgba(255, 203, 5, 0.1);
            border: 2px solid #ffcb05;
            color: #ffcb05;
            border-radius: 0.5rem;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        .filter-btn:hover, .filter-btn.active {
            background: #ffcb05;
            color: #1f3b68;
        }
        .example-section {
            margin-top: 4rem;
            padding-top: 2rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .example-card {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 203, 5, 0.3);
            border-radius: 0.75rem;
            padding: 1.5rem;
            transition: all 0.3s ease;
            cursor: pointer;
        }
        .example-card:hover {
            background: rgba(255, 203, 5, 0.1);
            border-color: #ffcb05;
            transform: translateY(-4px);
        }
        .example-title {
            color: #ffcb05;
            font-weight: 600;
            margin-bottom: 0.5rem;
        }
        .example-desc {
            color: #b0b0b0;
            font-size: 0.875rem;
        }
    </style>
</head>
<body>
    <div class="container hero">
        <div class="hero-card p-5 rounded-4 mx-auto text-center" style="max-width: 900px;">
            <h1 class="pokemon-title display-4 mb-4">Pokemon TCG Card Search</h1>
            <p class="lead text-light mb-4">Search Pokemon TCG cards quickly using free public API. Find card names, sets, rarity, and complete details of your favorite cards.</p>
            
            <form action="/search" method="get" id="searchForm">
                <div class="input-group shadow-sm rounded-pill overflow-hidden mb-3">
                    <select class="form-select form-select-lg border-0" name="filter" id="filterSelect" style="max-width: 180px;">
                        <option value="name">Card Name</option>
                        <option value="type">Card Type</option>
                        <option value="set">Set Name</option>
                    </select>
                    <input type="text" name="q" class="form-control form-control-lg border-0" id="searchInput" placeholder="Search Pokemon cards, e.g. Pikachu" required>
                    <button class="btn btn-primary btn-lg search-button" type="submit">Search</button>
                </div>
            </form>
            <p class="text-muted">Choose the filter above to change your search method</p>

            <!-- Examples Section -->
            <div class="example-section">
                <h5 class="text-light fw-bold mb-4">Search Examples</h5>
                
                <!-- Nama Filter Examples -->
                <div class="mb-4">
                    <p class="text-warning fw-bold mb-2">🔍 Search by CARD NAME</p>
                    <div class="row">
                        <div class="col-md-4 mb-3">
                            <div class="example-card" onclick="search('Pikachu', 'name')">
                                <div class="example-title">Pikachu</div>
                                <div class="example-desc">Find all cards with name Pikachu</div>
                            </div>
                        </div>
                        <div class="col-md-4 mb-3">
                            <div class="example-card" onclick="search('Charizard', 'name')">
                                <div class="example-title">Charizard</div>
                                <div class="example-desc">Find all cards with name Charizard</div>
                            </div>
                        </div>
                        <div class="col-md-4 mb-3">
                            <div class="example-card" onclick="search('Blastoise', 'name')">
                                <div class="example-title">Blastoise</div>
                                <div class="example-desc">Find all cards with name Blastoise</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Type Filter Examples -->
                <div class="mb-4">
                    <p class="text-info fw-bold mb-2">⚡ Search by CARD TYPE</p>
                    <div class="row">
                        <div class="col-md-4 mb-3">
                            <div class="example-card" onclick="search('Electric', 'type')">
                                <div class="example-title">Electric</div>
                                <div class="example-desc">Find all cards with Electric type</div>
                            </div>
                        </div>
                        <div class="col-md-4 mb-3">
                            <div class="example-card" onclick="search('Fire', 'type')">
                                <div class="example-title">Fire</div>
                                <div class="example-desc">Find all cards with Fire type</div>
                            </div>
                        </div>
                        <div class="col-md-4 mb-3">
                            <div class="example-card" onclick="search('Water', 'type')">
                                <div class="example-title">Water</div>
                                <div class="example-desc">Find all cards with Water type</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Set Filter Examples -->
                <div class="mb-4">
                    <p class="text-success fw-bold mb-2">📦 Search by SET NAME</p>
                    <div class="row">
                        <div class="col-md-4 mb-3">
                            <div class="example-card" onclick="search('Base Set', 'set')">
                                <div class="example-title">Base Set</div>
                                <div class="example-desc">Find all cards from Base Set</div>
                            </div>
                        </div>
                        <div class="col-md-4 mb-3">
                            <div class="example-card" onclick="search('Jungle', 'set')">
                                <div class="example-title">Jungle</div>
                                <div class="example-desc">Find all cards from Jungle Set</div>
                            </div>
                        </div>
                        <div class="col-md-4 mb-3">
                            <div class="example-card" onclick="search('Fossil', 'set')">
                                <div class="example-title">Fossil</div>
                                <div class="example-desc">Find all cards from Fossil Set</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <p class="text-muted mt-4">Powered by <strong>PokemonTCG.io</strong></p>
        </div>
    </div>

    <script>
        function search(query, filter) {
            document.getElementById('searchInput').value = query;
            document.getElementById('filterSelect').value = filter;
            document.getElementById('searchForm').submit();
        }
    </script>
</body>
</html>