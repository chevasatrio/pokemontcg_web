// src/services/api.js
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

class PokemonAPI {
    constructor() {
        this.baseURL = API_BASE_URL;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || `HTTP error! status: ${response.status}`);
            }

            return data;
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    // Search cards
    async searchCards(query, filter = 'name', page = 1, pageSize = 20) {
        const params = new URLSearchParams({
            q: query,
            filter,
            page: page.toString(),
            pageSize: pageSize.toString()
        });

        return this.request(`/pokemon/cards/search?${params}`);
    }

    // Get single card by ID
    async getCard(id) {
        return this.request(`/pokemon/cards/${id}`);
    }

    // Health check
    async healthCheck() {
        return this.request('/pokemon/health');
    }
}

// Export singleton instance
const api = new PokemonAPI();
export default api;

// Example usage in React components:

/*
// In a SearchResults component:
import { useState, useEffect } from 'react';
import api from '../services/api';

const SearchResults = () => {
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const searchCards = async (query, filter) => {
        setLoading(true);
        setError(null);

        try {
            const response = await api.searchCards(query, filter);
            setCards(response.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Use in component...
};
*/