<?php

use App\Http\Controllers\Admin\AccountController as AdminAccountController;
use App\Http\Controllers\Admin\FaqController as AdminFaqController;
use App\Http\Controllers\Admin\JourneyController as AdminJourneyController;
use App\Http\Controllers\Admin\ProjectController as AdminProjectController;
use App\Http\Controllers\Admin\QuoteController as AdminQuoteController;
use App\Http\Controllers\Admin\ServiceController as AdminServiceController;
use App\Http\Controllers\Admin\SettingController as AdminSettingController;
use App\Http\Controllers\Admin\TestimonialController as AdminTestimonialController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Auth\NewPasswordController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\CvController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\JourneyController;
use App\Http\Controllers\LegalController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\QuoteController;
use App\Http\Controllers\SitemapController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');
Route::get('/projets', [ProjectController::class, 'index'])->name('projects.index');
Route::get('/projets/{project:slug}', [ProjectController::class, 'show'])->name('projects.show');
Route::get('/parcours', JourneyController::class)->name('journey');
Route::get('/cv', CvController::class)->name('cv');
Route::get('/mentions-legales', LegalController::class)->name('legal');
Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');

Route::prefix('en')->group(function () {
    Route::get('/', HomeController::class)->name('home.en');
    Route::get('/projets', [ProjectController::class, 'index'])->name('projects.index.en');
    Route::get('/projets/{project:slug}', [ProjectController::class, 'show'])->name('projects.show.en');
    Route::get('/parcours', JourneyController::class)->name('journey.en');
    Route::get('/cv', CvController::class)->name('cv.en');
    Route::get('/mentions-legales', LegalController::class)->name('legal.en');
});

Route::post('/devis', [QuoteController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('quotes.store');

Route::middleware('guest')->group(function () {
    Route::get('/connexion', [AuthController::class, 'create'])->name('login');
    Route::post('/connexion', [AuthController::class, 'store'])->middleware('throttle:5,1');

    Route::get('/mot-de-passe-oublie', [PasswordResetLinkController::class, 'create'])->name('password.request');
    Route::post('/mot-de-passe-oublie', [PasswordResetLinkController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('password.email');
    Route::get('/reinitialiser-mot-de-passe/{token}', [NewPasswordController::class, 'create'])->name('password.reset');
    Route::post('/reinitialiser-mot-de-passe', [NewPasswordController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('password.store');
});

Route::post('/deconnexion', [AuthController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

Route::prefix('admin')->name('admin.')->middleware(['auth', 'admin'])->group(function () {
    Route::get('/', DashboardController::class)->name('dashboard');

    Route::get('quotes', [AdminQuoteController::class, 'index'])->name('quotes.index');
    Route::get('quotes/{quote}', [AdminQuoteController::class, 'show'])->name('quotes.show');
    Route::patch('quotes/{quote}/status', [AdminQuoteController::class, 'updateStatus'])->name('quotes.status');
    Route::post('quotes/{quote}/reply', [AdminQuoteController::class, 'reply'])->name('quotes.reply');
    Route::get('quotes/{quote}/pdf', [AdminQuoteController::class, 'pdf'])->name('quotes.pdf');
    Route::delete('quotes/{quote}', [AdminQuoteController::class, 'destroy'])->name('quotes.destroy');

    Route::resource('services', AdminServiceController::class)->except(['show', 'create', 'edit']);
    Route::resource('projects', AdminProjectController::class)->except(['show']);
    Route::post('projects/{project}/toggle-published', [AdminProjectController::class, 'togglePublished'])->name('projects.toggle-published');
    Route::post('projects/{project}/images', [AdminProjectController::class, 'storeImage'])->name('projects.images.store');
    Route::delete('projects/{project}/images/{image}', [AdminProjectController::class, 'destroyImage'])->name('projects.images.destroy');
    Route::resource('testimonials', AdminTestimonialController::class)->except(['show', 'create', 'edit']);
    Route::resource('faqs', AdminFaqController::class)->except(['show', 'create', 'edit']);

    Route::get('journey', [AdminJourneyController::class, 'index'])->name('journey.index');
    Route::post('journey/experiences', [AdminJourneyController::class, 'storeExperience'])->name('journey.experiences.store');
    Route::put('journey/experiences/{experience}', [AdminJourneyController::class, 'updateExperience'])->name('journey.experiences.update');
    Route::delete('journey/experiences/{experience}', [AdminJourneyController::class, 'destroyExperience'])->name('journey.experiences.destroy');
    Route::post('journey/educations', [AdminJourneyController::class, 'storeEducation'])->name('journey.educations.store');
    Route::put('journey/educations/{education}', [AdminJourneyController::class, 'updateEducation'])->name('journey.educations.update');
    Route::delete('journey/educations/{education}', [AdminJourneyController::class, 'destroyEducation'])->name('journey.educations.destroy');
    Route::post('journey/skills', [AdminJourneyController::class, 'storeSkill'])->name('journey.skills.store');
    Route::put('journey/skills/{skill}', [AdminJourneyController::class, 'updateSkill'])->name('journey.skills.update');
    Route::delete('journey/skills/{skill}', [AdminJourneyController::class, 'destroySkill'])->name('journey.skills.destroy');
    Route::post('journey/skills/{skill}/toggle-visible', [AdminJourneyController::class, 'toggleSkillVisibility'])->name('journey.skills.toggle-visible');

    Route::get('settings', [AdminSettingController::class, 'edit'])->name('settings.edit');
    Route::put('settings', [AdminSettingController::class, 'update'])->name('settings.update');

    Route::get('compte', [AdminAccountController::class, 'edit'])->name('account.edit');
    Route::put('compte/identite', [AdminAccountController::class, 'updateProfile'])->name('account.profile');
    Route::put('compte/mot-de-passe', [AdminAccountController::class, 'updatePassword'])->name('account.password');
});
