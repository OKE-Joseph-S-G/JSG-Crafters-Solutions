<?php

namespace App\Http\Controllers;

use App\Models\Education;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use Inertia\Inertia;
use Inertia\Response;

class CvController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Cv', [
            'experiences' => Experience::orderBy('sort')->get(),
            'educations' => Education::orderBy('sort')->get(),
            'skills' => Skill::orderBy('sort')->get(),
            'projects' => Project::where('is_published', true)
                ->where('is_featured', true)
                ->orderBy('sort')
                ->limit(4)
                ->get(),
        ]);
    }
}
