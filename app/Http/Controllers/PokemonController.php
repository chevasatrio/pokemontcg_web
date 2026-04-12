<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class PokemonController extends Controller
{
    public function index()
    {
        return view('home');
    }

    public function search(Request $request)
    {
        $query = $request->input('q');
        $filter = $request->input('filter', 'name');
        $cards = [];
        $searchLabel = 'Name';

        $error = null;

        if ($query) {
            $field = match ($filter) {
                'type' => 'types',
                'set' => 'set.name',
                'rarity' => 'rarity',
                'subtypes' => 'subtypes',
                'supertypes' => 'supertypes',
                default => 'name',
            };

            $searchLabel = match ($filter) {
                'type' => 'Type',
                'set' => 'Set',
                'rarity' => 'Rarity',
                'subtypes' => 'Sub Types',
                'supertypes' => 'Super Types',
                default => 'Name',
            };

            try {
                $response = Http::withoutVerifying()
                    ->timeout(15)
                    ->get('https://api.pokemontcg.io/v2/cards', [
                        'q' => "{$field}:\"{$query}\""
                    ]);

                if ($response->successful()) {
                    $cards = $response->json('data', []);
                } else {
                    $error = 'Failed to fetch cards from Pokemon TCG API. HTTP ' . $response->status();
                }
            } catch (\Exception $e) {
                $error = 'API request failed: ' . $e->getMessage();
            }
        }

        return view('search', compact('cards', 'query', 'filter', 'searchLabel', 'error'));
    }

    public function show($id)
    {
        $response = Http::withoutVerifying()->get("https://api.pokemontcg.io/v2/cards/{$id}");
        $card = $response->successful() ? $response->json('data') : null;

        return view('card', compact('card'));
    }

    // API methods for React frontend
    public function apiSearch(Request $request)
    {
        $query = $request->input('q');
        $filter = $request->input('filter', 'name');
        $page = $request->input('page', 1);
        $pageSize = $request->input('pageSize', 20);

        if (!$query) {
            return response()->json([
                'success' => false,
                'message' => 'Query parameter is required'
            ], 400);
        }

        $field = match ($filter) {
            'type' => 'types',
            'set' => 'set.name',
            default => 'name',
        };

        try {
            $response = Http::withoutVerifying()->get('https://api.pokemontcg.io/v2/cards', [
                'q' => "{$field}:\"{$query}\"",
                'page' => $page,
                'pageSize' => $pageSize,
                'orderBy' => 'name'
            ]);

            if ($response->successful()) {
                $data = $response->json();
                return response()->json([
                    'success' => true,
                    'data' => $data['data'] ?? [],
                    'totalCount' => $data['totalCount'] ?? 0,
                    'page' => $data['page'] ?? $page,
                    'pageSize' => $data['pageSize'] ?? $pageSize,
                    'query' => $query,
                    'filter' => $filter
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch cards from Pokemon TCG API'
            ], 500);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'API request failed: ' . $e->getMessage()
            ], 500);
        }
    }

    public function apiShow($id)
    {
        try {
            $response = Http::withoutVerifying()->get("https://api.pokemontcg.io/v2/cards/{$id}");

            if ($response->successful()) {
                $card = $response->json('data');
                return response()->json([
                    'success' => true,
                    'data' => $card
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Card not found'
            ], 404);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'API request failed: ' . $e->getMessage()
            ], 500);
        }
    }

    public function apiHealth()
    {
        return response()->json([
            'success' => true,
            'message' => 'Pokemon TCG API is healthy',
            'timestamp' => now()->toISOString()
        ]);
    }
}