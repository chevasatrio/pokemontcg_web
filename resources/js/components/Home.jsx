import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchFilter, setSearchFilter] = useState('name');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery)}&filter=${searchFilter}`);
        }
    };

    const handleExampleClick = (query, filter = 'name') => {
        navigate(`/search?q=${encodeURIComponent(query)}&filter=${filter}`);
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
        ]
    };

    const featuredCards = [
        { name: 'Pikachu', query: 'pikachu', image: 'https://images.pokemontcg.io/base1/58.png', type: 'Electric' },
        { name: 'Charizard', query: 'charizard', image: 'https://images.pokemontcg.io/base1/4.png', type: 'Fire' },
        { name: 'Blastoise', query: 'blastoise', image: 'https://images.pokemontcg.io/base1/2.png', type: 'Water' },
        { name: 'Venusaur', query: 'venusaur', image: 'https://images.pokemontcg.io/base1/15.png', type: 'Grass' },
        { name: 'Dragonite', query: 'dragonite', image: 'https://images.pokemontcg.io/base1/26.png', type: 'Dragon' },
        { name: 'Mewtwo', query: 'mewtwo', image: 'https://images.pokemontcg.io/base1/10.png', type: 'Psychic' }
    ];

    return (
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="pokemon-title text-5xl md:text-6xl font-bold text-white mb-6">
                    Pokemon TCG Explorer
                </h1>
                <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                    Discover and explore the amazing world of Pokemon Trading Cards.
                    Search through thousands of cards from various sets and generations.
                </p>

                <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <input
                                type="text"
                                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-lg"
                                placeholder="Search Pokemon cards, e.g. Pikachu"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                required
                            />
                        </div>
                        <div className="md:w-48">
                            <select
                                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-lg"
                                value={searchFilter}
                                onChange={(e) => setSearchFilter(e.target.value)}
                            >
                                <option value="name" className="bg-gray-800">Search by Name</option>
                                <option value="type" className="bg-gray-800">Search by Type</option>
                                <option value="set" className="bg-gray-800">Search by Set</option>
                            </select>
                        </div>
                        <button
                            className="px-8 py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-lg transition-colors text-lg"
                            type="submit"
                        >
                            🔍 Search
                        </button>
                    </div>
                </form>
                <p className="text-gray-400 mb-8">Choose the filter above to change your search method</p>
            </div>

            {/* Featured Cards */}
            <div className="mb-12">
                <h2 className="text-3xl font-bold text-white text-center mb-8">Featured Pokemon</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredCards.map((card) => (
                        <div
                            key={card.name}
                            onClick={() => handleExampleClick(card.query)}
                            className="bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:bg-white/10 hover:transform hover:scale-105 transition-all duration-300 cursor-pointer group"
                        >
                            <div className="aspect-[3/4] overflow-hidden">
                                <img
                                    src={card.image}
                                    alt={card.name}
                                    className="w-full h-full object-cover group-hover:brightness-110 transition-all"
                                    loading="lazy"
                                />
                            </div>
                            <div className="p-4 text-center">
                                <h3 className="text-lg font-semibold text-white mb-2">{card.name}</h3>
                                <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full text-white ${
                                    card.type === 'Electric' ? 'bg-yellow-500' :
                                    card.type === 'Fire' ? 'bg-red-500' :
                                    card.type === 'Water' ? 'bg-blue-500' :
                                    card.type === 'Grass' ? 'bg-green-500' :
                                    card.type === 'Dragon' ? 'bg-indigo-500' :
                                    'bg-purple-500'
                                }`}>
                                    {card.type}
                                </span>
                                <p className="text-yellow-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity mt-2">
                                    Click to search →
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Examples Section */}
            <div className="space-y-8">
                {/* Name Filter Examples */}
                <div>
                    <h3 className="text-yellow-400 text-2xl font-bold mb-4">🔍 Search by CARD NAME</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        {examples.name.map((example, index) => (
                            <div
                                key={index}
                                className="bg-white/5 border border-yellow-500/30 rounded-lg p-4 cursor-pointer hover:bg-yellow-500/10 hover:border-yellow-500 transition-all duration-300 hover:transform hover:scale-105"
                                onClick={() => handleExampleClick(example.title, 'name')}
                            >
                                <div className="text-yellow-400 font-semibold mb-2">{example.title}</div>
                                <div className="text-gray-300 text-sm">{example.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Type Filter Examples */}
                <div>
                    <h3 className="text-blue-400 text-2xl font-bold mb-4">⚡ Search by CARD TYPE</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        {examples.type.map((example, index) => (
                            <div
                                key={index}
                                className="bg-white/5 border border-blue-500/30 rounded-lg p-4 cursor-pointer hover:bg-blue-500/10 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105"
                                onClick={() => handleExampleClick(example.title, 'type')}
                            >
                                <div className="text-blue-400 font-semibold mb-2">{example.title}</div>
                                <div className="text-gray-300 text-sm">{example.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Set Filter Examples */}
                <div>
                    <h3 className="text-green-400 text-2xl font-bold mb-4">📦 Search by SET NAME</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        {examples.set.map((example, index) => (
                            <div
                                key={index}
                                className="bg-white/5 border border-green-500/30 rounded-lg p-4 cursor-pointer hover:bg-green-500/10 hover:border-green-500 transition-all duration-300 hover:transform hover:scale-105"
                                onClick={() => handleExampleClick(example.title, 'set')}
                            >
                                <div className="text-green-400 font-semibold mb-2">{example.title}</div>
                                <div className="text-gray-300 text-sm">{example.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 mb-8">
                <div className="bg-white/5 border border-white/10 rounded-lg p-6 text-center">
                    <div className="text-4xl mb-2">🎴</div>
                    <h3 className="text-xl font-bold text-white mb-2">Thousands of Cards</h3>
                    <p className="text-gray-300">Explore cards from every Pokemon generation</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-6 text-center">
                    <div className="text-4xl mb-2">🔍</div>
                    <h3 className="text-xl font-bold text-white mb-2">Advanced Search</h3>
                    <p className="text-gray-300">Search by name, type, set, or rarity</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-6 text-center">
                    <div className="text-4xl mb-2">📊</div>
                    <h3 className="text-xl font-bold text-white mb-2">Detailed Stats</h3>
                    <p className="text-gray-300">View HP, attacks, weaknesses, and more</p>
                </div>
            </div>

            <div className="text-center mt-12">
                <p className="text-gray-400">Powered by <strong className="text-white">PokemonTCG.io</strong></p>
            </div>
        </div>
    );
};

export default Home;