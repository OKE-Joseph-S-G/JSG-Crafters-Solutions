<?php

namespace App\Http\Controllers;

use App\Models\Education;
use App\Models\Experience;
use App\Models\Skill;
use App\Support\ContentTranslator;
use Inertia\Inertia;
use Inertia\Response;

class JourneyController extends Controller
{
    public function __invoke(): Response
    {
        $skills = ContentTranslator::collection(Skill::where('is_visible', true)->orderBy('sort')->get(), 'skill');

        return Inertia::render('Journey', [
            'experiences' => ContentTranslator::collection(Experience::orderBy('sort')->get(), 'experience'),
            'educations' => ContentTranslator::collection(Education::orderBy('sort')->get(), 'education'),
            'skills' => collect($skills)->groupBy('category')->all(),
        ]);
    }
}
