<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PokemonController;

Route::get('/', [PokemonController::class, 'index']);
Route::get('/search', [PokemonController::class, 'search']);
Route::get('/card/{id}', [PokemonController::class, 'show']);

// React App Route
Route::get('/react', function () {
    return view('react-app');
});

// Temporary API routes for React frontend (until Laravel 11 API config is fixed)
Route::prefix('api/pokemon')->group(function () {
    Route::get('/health', [PokemonController::class, 'apiHealth']);
    Route::get('/cards/search', [PokemonController::class, 'apiSearch']);
    Route::get('/cards/{id}', [PokemonController::class, 'apiShow']);
});
