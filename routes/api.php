<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PokemonController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group.
|
*/

// Pokemon TCG API routes for React frontend
Route::prefix('pokemon')->group(function () {
    Route::get('/health', [PokemonController::class, 'apiHealth']);
    Route::get('/cards/search', [PokemonController::class, 'apiSearch']);
    Route::get('/cards/{id}', [PokemonController::class, 'apiShow']);
});