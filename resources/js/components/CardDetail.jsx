import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const CardDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [card, setCard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            fetchMockCard();
        }
    }, [id]);

    const fetchMockCard = async () => {
        setLoading(true);
        setError(null);

        try {
            // Mock data for testing
            const mockCard = {
                id: 'base1-4',
                name: 'Charizard',
                images: {
                    large: 'https://images.pokemontcg.io/base1/4_hires.png',
                    small: 'https://images.pokemontcg.io/base1/4.png'
                },
                types: ['Fire'],
                rarity: 'Rare Holo',
                artist: 'Mitsuhiro Arita',
                number: '4',
                set: {
                    name: 'Base Set',
                    series: 'Base',
                    releaseDate: '1999-01-09',
                    total: 102
                },
                hp: 120,
                attacks: [
                    {
                        name: 'Energy Burn',
                        damage: '80',
                        cost: ['Fire', 'Fire', 'Fire', 'Fire'],
                        text: 'As long as this Pokémon has at least 2 Energy attached to it, this attack does 80 damage.'
                    }
                ],
                weaknesses: [{ type: 'Water', value: '×2' }],
                resistances: [],
                flavorText: 'Spits fire that is hot enough to melt boulders. Known to cause forest fires unintentionally.'
            };

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            setCard(mockCard);
        } catch (err) {
            setError('Failed to load card details');
        } finally {
            setLoading(false);
        }
    };

    const getTypeColor = (type) => {
        const colors = {
            'Grass': 'bg-green-500',
            'Fire': 'bg-red-500',
            'Water': 'bg-blue-500',
            'Lightning': 'bg-yellow-500',
            'Psychic': 'bg-purple-500',
            'Fighting': 'bg-orange-500',
            'Darkness': 'bg-gray-800',
            'Metal': 'bg-gray-500',
            'Fairy': 'bg-pink-500',
            'Dragon': 'bg-indigo-500',
            'Colorless': 'bg-gray-400'
        };
        return colors[type] || 'bg-gray-500';
    };

    const renderStats = () => {
        if (!card) return null;

        const stats = [];

        if (card.hp) stats.push({ label: 'HP', value: card.hp, icon: '❤️' });
        if (card.attacks && card.attacks.length > 0) {
            stats.push({ label: 'Attacks', value: card.attacks.length, icon: '⚔️' });
        }
        if (card.weaknesses && card.weaknesses.length > 0) {
            stats.push({ label: 'Weaknesses', value: card.weaknesses.length, icon: '💔' });
        }
        if (card.resistances && card.resistances.length > 0) {
            stats.push({ label: 'Resistances', value: card.resistances.length, icon: '🛡️' });
        }

        return stats.map((stat, index) => (
            <div key={index} className="text-center">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-white font-semibold">{stat.value}</div>
                <div className="text-gray-300 text-sm">{stat.label}</div>
            </div>
        ));
    };

    const renderAttacks = () => {
        if (!card?.attacks || card.attacks.length === 0) return null;

        return (
            <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-4">Attacks</h3>
                <div className="space-y-4">
                    {card.attacks.map((attack, index) => (
                        <div key={index} className="bg-white/5 border border-white/10 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="text-lg font-semibold text-white">{attack.name}</h4>
                                {attack.damage && (
                                    <span className="text-yellow-400 font-bold text-lg">{attack.damage}</span>
                                )}
                            </div>
                            {attack.cost && attack.cost.length > 0 && (
                                <div className="flex gap-1 mb-2">
                                    {attack.cost.map((cost, costIndex) => (
                                        <span
                                            key={costIndex}
                                            className={`px-2 py-1 text-xs font-semibold rounded-full text-white ${getTypeColor(cost)}`}
                                        >
                                            {cost}
                                        </span>
                                    ))}
                                </div>
                            )}
                            {attack.text && (
                                <p className="text-gray-300 text-sm leading-relaxed">{attack.text}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderWeaknessesAndResistances = () => {
        if ((!card?.weaknesses || card.weaknesses.length === 0) &&
            (!card?.resistances || card.resistances.length === 0)) return null;

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {card.weaknesses && card.weaknesses.length > 0 && (
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Weaknesses</h3>
                        <div className="space-y-2">
                            {card.weaknesses.map((weakness, index) => (
                                <div key={index} className="flex items-center justify-between bg-red-500/20 border border-red-500/30 rounded-lg p-3">
                                    <span className={`px-3 py-1 text-sm font-semibold rounded-full text-white ${getTypeColor(weakness.type)}`}>
                                        {weakness.type}
                                    </span>
                                    <span className="text-red-300 font-semibold">{weakness.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {card.resistances && card.resistances.length > 0 && (
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Resistances</h3>
                        <div className="space-y-2">
                            {card.resistances.map((resistance, index) => (
                                <div key={index} className="flex items-center justify-between bg-green-500/20 border border-green-500/30 rounded-lg p-3">
                                    <span className={`px-3 py-1 text-sm font-semibold rounded-full text-white ${getTypeColor(resistance.type)}`}>
                                        {resistance.type}
                                    </span>
                                    <span className="text-green-300 font-semibold">{resistance.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    };

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto">
                <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
                    <p className="text-white mt-4">Loading card details...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-4xl mx-auto">
                <div className="text-center py-12">
                    <div className="text-red-400 text-xl mb-4">⚠️ Error</div>
                    <p className="text-gray-300 mb-4">{error}</p>
                    <div className="space-x-4">
                        <button
                            onClick={fetchCard}
                            className="inline-block px-6 py-2 bg-yellow-500 text-black rounded-lg hover:bg-yellow-400 transition-colors"
                        >
                            Try Again
                        </button>
                        <Link to="/" className="inline-block px-6 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors">
                            Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    if (!card) {
        return (
            <div className="max-w-4xl mx-auto">
                <div className="text-center py-12">
                    <div className="text-gray-400 text-6xl mb-4">❓</div>
                    <h3 className="text-xl text-white mb-2">Card not found</h3>
                    <p className="text-gray-300 mb-6">The card you're looking for doesn't exist.</p>
                    <Link to="/" className="inline-block px-6 py-2 bg-yellow-500 text-black rounded-lg hover:bg-yellow-400 transition-colors">
                        Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="pokemon-title text-3xl font-bold text-white mb-2">
                    {card.name}
                </h1>
                <p className="text-gray-300 text-lg">
                    {card.set?.name || 'Unknown Set'} • {card.set?.series || ''}
                </p>
                <div className="mt-4">
                    <Link to="/" className="inline-block px-6 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors mr-4">
                        ← Back to Home
                    </Link>
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-block px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
                    >
                        ← Go Back
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Card Image */}
                <div className="flex justify-center">
                    <div className="bg-white/5 border border-white/10 rounded-lg p-4 max-w-sm">
                        <img
                            src={card.images?.large || card.images?.small || '/placeholder-card.png'}
                            alt={card.name}
                            className="w-full h-auto rounded-lg shadow-lg"
                        />
                    </div>
                </div>

                {/* Card Details */}
                <div className="space-y-6">
                    {/* Basic Info */}
                    <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                        <h2 className="text-xl font-bold text-white mb-4">Card Information</h2>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <span className="text-gray-400">Rarity:</span>
                                <p className="text-white font-semibold">{card.rarity || 'Unknown'}</p>
                            </div>
                            <div>
                                <span className="text-gray-400">Artist:</span>
                                <p className="text-white font-semibold">{card.artist || 'Unknown'}</p>
                            </div>
                            <div>
                                <span className="text-gray-400">Number:</span>
                                <p className="text-white font-semibold">{card.number || 'N/A'}</p>
                            </div>
                            <div>
                                <span className="text-gray-400">Release Date:</span>
                                <p className="text-white font-semibold">
                                    {card.set?.releaseDate ? new Date(card.set.releaseDate).toLocaleDateString() : 'Unknown'}
                                </p>
                            </div>
                        </div>

                        {/* Types */}
                        {card.types && card.types.length > 0 && (
                            <div className="mt-4">
                                <span className="text-gray-400 block mb-2">Types:</span>
                                <div className="flex flex-wrap gap-2">
                                    {card.types.map((type) => (
                                        <span
                                            key={type}
                                            className={`px-3 py-1 text-sm font-semibold rounded-full text-white ${getTypeColor(type)}`}
                                        >
                                            {type}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Subtypes */}
                        {card.subtypes && card.subtypes.length > 0 && (
                            <div className="mt-4">
                                <span className="text-gray-400 block mb-2">Subtypes:</span>
                                <div className="flex flex-wrap gap-2">
                                    {card.subtypes.map((subtype) => (
                                        <span
                                            key={subtype}
                                            className="px-3 py-1 bg-gray-600 text-white text-sm rounded-full"
                                        >
                                            {subtype}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Stats */}
                    {card.hp && (
                        <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                            <h2 className="text-xl font-bold text-white mb-4">Stats</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {renderStats()}
                            </div>
                        </div>
                    )}

                    {/* Flavor Text */}
                    {card.flavorText && (
                        <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                            <h2 className="text-xl font-bold text-white mb-4">Flavor Text</h2>
                            <p className="text-gray-300 italic leading-relaxed">"{card.flavorText}"</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Attacks */}
            {renderAttacks()}

            {/* Weaknesses and Resistances */}
            {renderWeaknessesAndResistances()}

            {/* Set Information */}
            {card.set && (
                <div className="bg-white/5 border border-white/10 rounded-lg p-6 mb-8">
                    <h2 className="text-xl font-bold text-white mb-4">Set Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="text-gray-400">Set Name:</span>
                            <p className="text-white font-semibold">{card.set.name}</p>
                        </div>
                        <div>
                            <span className="text-gray-400">Series:</span>
                            <p className="text-white font-semibold">{card.set.series || 'Unknown'}</p>
                        </div>
                        <div>
                            <span className="text-gray-400">Total Cards:</span>
                            <p className="text-white font-semibold">{card.set.total || 'Unknown'}</p>
                        </div>
                        <div>
                            <span className="text-gray-400">Release Date:</span>
                            <p className="text-white font-semibold">
                                {card.set.releaseDate ? new Date(card.set.releaseDate).toLocaleDateString() : 'Unknown'}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CardDetail;