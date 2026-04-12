import React, { useState } from 'react';
import './Home.css';

const Home = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchFilter, setSearchFilter] = useState('name');

    const handleSearch = (e) => {
        e.preventDefault();
        // Navigate to search page with query parameters
        window.location.href = `/search?q=${encodeURIComponent(searchQuery)}&filter=${searchFilter}`;
    };

    const handleExampleClick = (query, filter) => {
        setSearchQuery(query);
        setSearchFilter(filter);
        // Auto-submit the form
        setTimeout(() => {
            document.getElementById('searchForm').dispatchEvent(new Event('submit', { cancelable: true }));
        }, 100);
    };

    const examples = {
        name: [
            { title: 'Pikachu', desc: 'Find all cards with name Pikachu' },
            { title: 'Charizard', desc: 'Find all cards with name Charizard' },
            { title: 'Blastoise', desc: 'Find all cards with name Blastoise' }
        ],
        type: [
            { title: 'Electric', desc: 'Find all cards with Electric type' },
            { title: 'Fire', desc: 'Find all cards with Fire type' },
            { title: 'Water', desc: 'Find all cards with Water type' }
        ],
        set: [
            { title: 'Base Set', desc: 'Find all cards from Base Set' },
            { title: 'Jungle', desc: 'Find all cards from Jungle Set' },
            { title: 'Fossil', desc: 'Find all cards from Fossil Set' }
        ],
        rarity: [
            { title: 'Rare', desc: 'Find all Rare cards' },
            { title: 'Common', desc: 'Find all Common cards' },
            { title: 'Uncommon', desc: 'Find all Uncommon cards' }
        ],
        subtypes: [
            { title: 'Basic', desc: 'Find all Basic subtype cards' },
            { title: 'Stage 1', desc: 'Find all Stage 1 subtype cards' },
            { title: 'Stage 2', desc: 'Find all Stage 2 subtype cards' }
        ],
        supertypes: [
            { title: 'Pokémon', desc: 'Find all Pokémon supertype cards' },
            { title: 'Trainer', desc: 'Find all Trainer supertype cards' },
            { title: 'Energy', desc: 'Find all Energy supertype cards' }
        ]
    };

    return (
        <div className="container hero">
            <div className="hero-card p-5 rounded-4 mx-auto text-center" style={{maxWidth: '900px'}}>
                <h1 className="pokemon-title display-4 mb-4">
                    Pokemon TCG Card Search
                </h1>
                <p className="lead text-light mb-4">
                    Search Pokemon TCG cards quickly using free public API. Find card names, sets, rarity, and complete details of your favorite cards.
                </p>

                <form onSubmit={handleSearch} id="searchForm">
                    <div className="input-group shadow-sm rounded-pill overflow-hidden mb-3">
                        <select
                            className="form-select form-select-lg border-0"
                            value={searchFilter}
                            onChange={(e) => setSearchFilter(e.target.value)}
                            style={{maxWidth: '180px'}}
                        >
                            <option value="name">Card Name</option>
                            <option value="type">Card Type</option>
                            <option value="set">Set Name</option>
                            <option value="rarity">Rarity</option>
                            <option value="subtypes">Sub Types</option>
                            <option value="supertypes">Super Types</option>
                        </select>
                        <input
                            type="text"
                            className="form-control form-control-lg border-0"
                            placeholder="Search Pokemon cards, e.g. Pikachu"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            required
                        />
                        <button className="btn btn-primary btn-lg search-button" type="submit">
                            Search
                        </button>
                    </div>
                </form>
                <p className="text-muted">Choose the filter above to change your search method</p>

                {/* Examples Section */}
                <div className="example-section">
                    <h5 className="text-light fw-bold mb-4">Search Examples</h5>

                    {/* Name Filter Examples */}
                    <div className="mb-4">
                        <p className="text-warning fw-bold mb-2">🔍 Search by CARD NAME</p>
                        <div className="row">
                            {examples.name.map((example, index) => (
                                <div key={index} className="col-md-4 mb-3">
                                    <div
                                        className="example-card"
                                        onClick={() => handleExampleClick(example.title, 'name')}
                                    >
                                        <div className="example-title">{example.title}</div>
                                        <div className="example-desc">{example.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Type Filter Examples */}
                    <div className="mb-4">
                        <p className="text-info fw-bold mb-2">⚡ Search by CARD TYPE</p>
                        <div className="row">
                            {examples.type.map((example, index) => (
                                <div key={index} className="col-md-4 mb-3">
                                    <div
                                        className="example-card"
                                        onClick={() => handleExampleClick(example.title, 'type')}
                                    >
                                        <div className="example-title">{example.title}</div>
                                        <div className="example-desc">{example.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Set Filter Examples */}
                    <div className="mb-4">
                        <p className="text-success fw-bold mb-2">📦 Search by SET NAME</p>
                        <div className="row">
                            {examples.set.map((example, index) => (
                                <div key={index} className="col-md-4 mb-3">
                                    <div
                                        className="example-card"
                                        onClick={() => handleExampleClick(example.title, 'set')}
                                    >
                                        <div className="example-title">{example.title}</div>
                                        <div className="example-desc">{example.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Rarity Filter Examples */}
                    <div className="mb-4">
                        <p className="text-warning fw-bold mb-2">💎 Search by RARITY</p>
                        <div className="row">
                            {examples.rarity.map((example, index) => (
                                <div key={index} className="col-md-4 mb-3">
                                    <div
                                        className="example-card"
                                        onClick={() => handleExampleClick(example.title, 'rarity')}
                                    >
                                        <div className="example-title">{example.title}</div>
                                        <div className="example-desc">{example.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Subtypes Filter Examples */}
                    <div className="mb-4">
                        <p className="text-primary fw-bold mb-2">🔄 Search by SUB TYPES</p>
                        <div className="row">
                            {examples.subtypes.map((example, index) => (
                                <div key={index} className="col-md-4 mb-3">
                                    <div
                                        className="example-card"
                                        onClick={() => handleExampleClick(example.title, 'subtypes')}
                                    >
                                        <div className="example-title">{example.title}</div>
                                        <div className="example-desc">{example.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Supertypes Filter Examples */}
                    <div className="mb-4">
                        <p className="text-danger fw-bold mb-2">⭐ Search by SUPER TYPES</p>
                        <div className="row">
                            {examples.supertypes.map((example, index) => (
                                <div key={index} className="col-md-4 mb-3">
                                    <div
                                        className="example-card"
                                        onClick={() => handleExampleClick(example.title, 'supertypes')}
                                    >
                                        <div className="example-title">{example.title}</div>
                                        <div className="example-desc">{example.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <p className="text-muted mt-4">
                    Powered by <strong>PokemonTCG.io</strong>
                </p>
            </div>
        </div>
    );
};

export default Home;