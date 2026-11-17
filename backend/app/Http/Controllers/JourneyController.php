<?php

namespace App\Http\Controllers;

use App\Models\Education;
use App\Models\Experience;
use App\Models\Skill;
use App\Support\SiteSettings;
use Inertia\Inertia;
use Inertia\Response;

class JourneyController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Journey', [
            'settings' => SiteSettings::all(),
            'experiences' => Experience::orderBy('sort')->get(),
            'educations' => Education::orderBy('sort')->get(),
            'skills' => Skill::orderBy('sort')->get()->groupBy('category'),
        ]);
    }
}
