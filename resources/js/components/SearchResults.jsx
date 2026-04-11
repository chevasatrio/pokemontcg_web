import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [totalCount, setTotalCount] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize] = useState(20);

    const query = searchParams.get('q') || '';
    const filter = searchParams.get('filter') || 'name';

    useEffect(() => {
        if (query) {
            // Temporarily use mock data for testing
            fetchMockCards();
        }
    }, [query, filter, currentPage]);

    const fetchMockCards = async () => {
        setLoading(true);
        setError(null);

        try {
            // Mock data for testing
            const mockCards = [
                {
                    id: 'base1-1',
                    name: 'Pikachu',
                    images: { small: 'https://images.pokemontcg.io/base1/58.png' },
                    types: ['Lightning'],
                    rarity: 'Common',
                    set: { name: 'Base Set', series: 'Base' }
                },
                {
                    id: 'base1-2',
                    name: 'Charizard',
                    images: { small: 'https://images.pokemontcg.io/base1/4.png' },
                    types: ['Fire'],
                    rarity: 'Rare Holo',
                    set: { name: 'Base Set', series: 'Base' }
                },
                {
                    id: 'base1-3',
                    name: 'Blastoise',
                    images: { small: 'https://images.pokemontcg.io/base1/2.png' },
                    types: ['Water'],
                    rarity: 'Rare Holo',
                    set: { name: 'Base Set', series: 'Base' }
                }
            ];

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            setCards(mockCards);
            setTotalCount(150); // Mock total count
        } catch (err) {
            setError('Failed to load mock data');
        } finally {
            setLoading(false);
        }
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
        // Update URL params
        const params = new URLSearchParams(searchParams);
        params.set('page', page.toString());
        navigate(`/search?${params}`, { replace: true });
    };

    const getFilterLabel = (filter) => {
        switch (filter) {
            case 'type': return 'Type';
            case 'set': return 'Set';
            default: return 'Name';
        }
    };

    const renderPagination = () => {
        const totalPages = Math.ceil(totalCount / pageSize);
        if (totalPages <= 1) return null;

        const pages = [];
        const maxVisiblePages = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }

        return (
            <div className="flex justify-center items-center space-x-2 mt-8">
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-2 bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                    ← Previous
                </button>

                {startPage > 1 && (
                    <>
                        <button
                            onClick={() => handlePageChange(1)}
                            className="px-3 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors"
                        >
                            1
                        </button>
                        {startPage > 2 && <span className="text-gray-400">...</span>}
                    </>
                )}

                {pages.map(page => (
                    <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`px-3 py-2 rounded-lg transition-colors ${
                            page === currentPage
                                ? 'bg-yellow-500 text-black font-semibold'
                                : 'bg-gray-600 hover:bg-gray-500 text-white'
                        }`}
                    >
                        {page}
                    </button>
                ))}

                {endPage < totalPages && (
                    <>
                        {endPage < totalPages - 1 && <span className="text-gray-400">...</span>}
                        <button
                            onClick={() => handlePageChange(totalPages)}
                            className="px-3 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors"
                        >
                            {totalPages}
                        </button>
                    </>
                )}

                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                    Next →
                </button>
            </div>
        );
    };

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto">
                <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
                    <p className="text-white mt-4">Searching for Pokemon cards...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-6xl mx-auto">
                <div className="text-center py-12">
                    <div className="text-red-400 text-xl mb-4">⚠️ Error</div>
                    <p className="text-gray-300 mb-4">{error}</p>
                    <Link to="/" className="inline-block px-6 py-2 bg-yellow-500 text-black rounded-lg hover:bg-yellow-400 transition-colors">
                        Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="pokemon-title text-4xl font-bold text-white mb-4">
                    Search Results
                </h1>
                <p className="text-xl text-gray-300">
                    Found <span className="text-yellow-400 font-semibold">{totalCount}</span> cards
                    {query && (
                        <> for <span className="text-yellow-400 font-semibold">"{query}"</span></>
                    )}
                    {filter !== 'name' && (
                        <> by <span className="text-blue-400 font-semibold">{getFilterLabel(filter)}</span></>
                    )}
                </p>
                <div className="mt-4">
                    <Link to="/" className="inline-block px-6 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors">
                        ← New Search
                    </Link>
                </div>
            </div>

            {/* Results Grid */}
            {cards.length > 0 ? (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                        {cards.map((card) => (
                            <div key={card.id} className="bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:bg-white/10 transition-all duration-300 hover:transform hover:scale-105">
                                <div className="aspect-[3/4] overflow-hidden">
                                    <img
                                        src={card.images?.small || '/placeholder-card.png'}
                                        alt={card.name}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="p-4">
                                    <h3 className="text-white font-semibold text-lg mb-2 truncate">
                                        {card.name}
                                    </h3>
                                    <p className="text-gray-300 text-sm mb-2">
                                        {card.set?.name || 'Unknown Set'}
                                    </p>
                                    <div className="flex flex-wrap gap-1 mb-3">
                                        {card.types?.slice(0, 2).map((type) => (
                                            <span
                                                key={type}
                                                className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full"
                                            >
                                                {type}
                                            </span>
                                        ))}
                                        {card.rarity && (
                                            <span className="px-2 py-1 bg-yellow-500/20 text-yellow-300 text-xs rounded-full">
                                                {card.rarity}
                                            </span>
                                        )}
                                    </div>
                                    <Link
                                        to={`/card/${card.id}`}
                                        className="inline-block w-full text-center px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-lg transition-colors"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    {renderPagination()}
                </>
            ) : (
                <div className="text-center py-12">
                    <div className="text-gray-400 text-6xl mb-4">🔍</div>
                    <h3 className="text-xl text-white mb-2">No cards found</h3>
                    <p className="text-gray-300 mb-6">
                        Try adjusting your search terms or filter criteria.
                    </p>
                    <Link to="/" className="inline-block px-6 py-2 bg-yellow-500 text-black rounded-lg hover:bg-yellow-400 transition-colors">
                        Try New Search
                    </Link>
                </div>
            )}
        </div>
    );
};

export default SearchResults;