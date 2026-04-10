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

        if ($query) {
            $field = match ($filter) {
                'type' => 'types',
                'set' => 'set.name',
                default => 'name',
            };

            $searchLabel = match ($filter) {
                'type' => 'Type',
                'set' => 'Set',
                default => 'Name',
            };

            $response = Http::withoutVerifying()->get('https://api.pokemontcg.io/v2/cards', [
                'q' => "{$field}:\"{$query}\""
            ]);

            if ($response->successful()) {
                $cards = $response->json('data', []);
            }
        }

        return view('search', compact('cards', 'query', 'filter', 'searchLabel'));
    }

    public function show($id)
    {
        $response = Http::withoutVerifying()->get("https://api.pokemontcg.io/v2/cards/{$id}");
        $card = $response->successful() ? $response->json('data') : null;

        return view('card', compact('card'));
    }
}