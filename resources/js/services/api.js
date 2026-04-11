// resources/js/services/api.js
const API_BASE_URL = window.location.origin + '/api';

class PokemonAPI {
    async searchCards(query, filter = 'name', page = 1, pageSize = 20) {
        try {
            const params = new URLSearchParams({
                q: query,
                filter,
                page: page.toString(),
                per_page: pageSize.toString()
            });

            const response = await fetch(`${API_BASE_URL}/pokemon/cards/search?${params}`, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            if (!data.success) {
                throw new Error(data.message || 'Search failed');
            }

            return {
                data: data.data,
                totalCount: data.total_count || 0,
                currentPage: data.current_page || page,
                totalPages: data.total_pages || 0
            };
        } catch (error) {
            console.error('Search API error:', error);
            throw new Error(`Failed to search cards: ${error.message}`);
        }
    }

    async getCard(id) {
        try {
            const response = await fetch(`${API_BASE_URL}/pokemon/cards/${id}`, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('Card not found');
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            if (!data.success) {
                throw new Error(data.message || 'Failed to fetch card');
            }

            return data.data;
        } catch (error) {
            console.error('Get card API error:', error);
            throw new Error(`Failed to fetch card: ${error.message}`);
        }
    }

    async healthCheck() {
        try {
            const response = await fetch(`${API_BASE_URL}/pokemon/health`, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Health check API error:', error);
            throw new Error(`Health check failed: ${error.message}`);
        }
    }
}

const api = new PokemonAPI();
export default api;