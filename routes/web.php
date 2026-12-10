<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MiscController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\JsonController;
use App\Http\Controllers\FEController;
use App\Http\Controllers\CandidatureController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/


//Route::get('test', [\App\Http\Controllers\TestController::class,'test'])->name('test');
//Route::get('testn', [\App\Http\Controllers\TestController::class,'newsletter'])->name('testn');

Route::get('/', [FEController::class,'index'])->name('fe-index')->middleware([]);
Route::get('/orientamento', [FEController::class,'orientamento'])->name('orientamento')->middleware([]);
Route::get('/archivio-iniziative', [FEController::class,'archivioIniziative'])->name('archivio-iniziative')->middleware([]);
Route::get('/iniziativa/{iniziativa}', [FEController::class,'dettaglioIniziativa'])->name('dettaglio-iniziativa')->middleware([]);
Route::get('/info-corsi/{pagina?}', [FEController::class,'infoCorsi'])->name('info-corsi')->middleware([]);
Route::get('/info-corso/{corso}', [FEController::class,'infoCorso'])->name('info-corso')->middleware([]);
Route::get('/pagina-orientamento/{pagina}', [FEController::class,'paginaOrientamento'])->name('pagina-orientamento')->middleware([]);
Route::get('/pagina/{pagina}', [FEController::class,'pagina'])->name('pagina')->middleware([]);
Route::get('/sportello-studenti', [FEController::class,'sportelloStudenti'])->name('sportello-studenti')->middleware([]);
Route::get('/sportello-studenti/{classe}', [FEController::class,'sportelloStudentiClasse'])->name('sportello-studenti-classe')->middleware([]);
Route::get('/newsletter', [FEController::class,'newsletter'])->name('newsletter')->middleware([]);
Route::get('/archivio-news', [FEController::class,'archivioNews'])->name('archivio-news')->middleware([]);
Route::get('/dettaglio-news/{notizia}', [FEController::class,'dettaglioNews'])->name('dettaglio-news')->middleware([]);
Route::get('/archivio-eventi', [FEController::class,'archivioEventi'])->name('archivio-eventi')->middleware([]);
Route::get('/dettaglio-evento/{evento}', [FEController::class,'dettaglioEvento'])->name('dettaglio-evento')->middleware([]);
Route::get('/archivio-video', [FEController::class,'archivioVideo'])->name('archivio-video')->middleware([]);
Route::get('/la-normale', [FEController::class,'paginaLaNormale'])->name('pagina-la-normale')->middleware([]);

Route::get('/cortesia-scuola-richiesta', [FEController::class,'scuolaRichiestaCortesia'])->name('cortesia-scuola-richiesta')->middleware([]);

Route::get('/chat', [FEController::class,'chat'])->name('chat')->middleware([]);

Route::group([
    'middleware' => ['auth','verified']
], function () {
    Route::get('/candidature', [CandidatureController::class, 'index'])->name('candidature');
    Route::post('/candidature', [CandidatureController::class, 'index'])->name('candidature-post');
    Route::get('/candidatura/{iniziativa:id}/new', [CandidatureController::class, 'create'])->name('candidatura.new');
    Route::get('/candidatura/edit/{candidatura}/{step?}', [CandidatureController::class, 'edit'])->name('candidatura.edit');
    Route::post('/candidatura/{iniziativa:id}/new', [CandidatureController::class, 'store'])->name('candidatura.store');
    Route::put('/candidatura/edit/{candidatura}/{step?}', [CandidatureController::class, 'update'])->name('candidatura.update');
    Route::get('/candidatura/view/{candidatura}', [CandidatureController::class, 'view'])->name('candidatura.view');
    Route::get('/candidatura/delete/{candidatura}', [CandidatureController::class, 'delete'])->name('candidatura.delete');
});

Route::get('saml2-error',[\App\Http\Controllers\Auth\AuthenticatedSessionController::class, 'saml2Error'])->name('saml2-error');


Route::get('/bladepuro', function () {
    return view('bladepuro');
});

Route::get('/dashboard', function () {
    return view('dashboard');
})->middleware(['auth','role:Superutente'])->name('dashboard');



Route::group(["middleware" => ["auth","verified"]], function() {
    Route::get("profile", [UserController::class, 'getProfile'])->name('user.profile');
    Route::post("profile", [UserController::class, 'postProfile'])->name('user.profile-update');
});

//Route::group(['prefix' => 'crud', 'as' => 'crud'], function () {
//    Route::get('page/{page}', [MiscController::class,'crudPage'])->name('crud.page');
//    });


//Route::get('logout', 'Auth\LoginController@logout')->name('get-logout');

require __DIR__.'/auth.php';
