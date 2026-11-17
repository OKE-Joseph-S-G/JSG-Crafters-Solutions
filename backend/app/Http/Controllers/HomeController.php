<?php

namespace App\Http\Controllers;

use App\Models\Education;
use App\Models\Experience;
use App\Models\Faq;
use App\Models\ProcessStep;
use App\Models\Project;
use App\Models\Service;
use App\Models\Skill;
use App\Models\Testimonial;
use App\Support\SiteSettings;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Home', [
            'settings' => SiteSettings::all(),
            'services' => Service::where('is_active', true)->orderBy('sort')->get(),
            'projects' => Project::where('is_published', true)->orderBy('sort')->get(),
            'testimonials' => Testimonial::where('is_active', true)->orderBy('sort')->get(),
            'faqs' => Faq::where('is_active', true)->orderBy('sort')->get(),
            'steps' => ProcessStep::orderBy('sort')->get(),
            'experiences' => Experience::orderBy('sort')->get(),
            'educations' => Education::orderBy('sort')->get(),
            'skills' => Skill::orderBy('sort')->get(),
        ]);
    }
}
