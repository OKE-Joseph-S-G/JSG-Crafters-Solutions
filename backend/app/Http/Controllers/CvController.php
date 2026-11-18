<?php

namespace App\Http\Controllers;

use App\Models\Education;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use App\Support\ContentTranslator;
use Inertia\Inertia;
use Inertia\Response;

class CvController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Cv', [
            'experiences' => ContentTranslator::collection(Experience::orderBy('sort')->get(), 'experience'),
            'educations' => ContentTranslator::collection(Education::orderBy('sort')->get(), 'education'),
            'skills' => ContentTranslator::collection(Skill::where('is_visible', true)->orderBy('sort')->get(), 'skill'),
            'projects' => ContentTranslator::collection(
                Project::where('is_published', true)->where('is_featured', true)->orderBy('sort')->limit(4)->get(),
                'project',
            ),
        ]);
    }
}
