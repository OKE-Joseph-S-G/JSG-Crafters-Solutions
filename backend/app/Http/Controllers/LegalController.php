<?php

namespace App\Http\Controllers;

use App\Support\SiteSettings;
use Inertia\Inertia;
use Inertia\Response;

class LegalController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Legal', [
            'settings' => SiteSettings::all(),
        ]);
    }
}
