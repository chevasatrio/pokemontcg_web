<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PokemonController;

Route::get('/', [PokemonController::class, 'index']);
Route::get('/search', [PokemonController::class, 'search']);
Route::get('/card/{id}', [PokemonController::class, 'show']);
