<?php

namespace App\Http\Controllers;

use App\Models\Education;
use App\Models\Experience;
use App\Models\Skill;
use App\Support\ContentTranslator;
use App\Support\SiteSettings;
use Inertia\Inertia;
use Inertia\Response;

class JourneyController extends Controller
{
    public function __invoke(): Response
    {
        $skills = ContentTranslator::collection(Skill::orderBy('sort')->get(), 'skill');

        return Inertia::render('Journey', [
            'settings' => SiteSettings::all(),
            'experiences' => ContentTranslator::collection(Experience::orderBy('sort')->get(), 'experience'),
            'educations' => ContentTranslator::collection(Education::orderBy('sort')->get(), 'education'),
            'skills' => collect($skills)->groupBy('category')->all(),
        ]);
    }
}
