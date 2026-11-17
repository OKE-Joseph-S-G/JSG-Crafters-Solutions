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
use App\Support\ContentTranslator;
use App\Support\SiteSettings;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Home', [
            'settings' => SiteSettings::all(),
            'services' => ContentTranslator::collection(Service::where('is_active', true)->orderBy('sort')->get(), 'service'),
            'projects' => ContentTranslator::collection(Project::where('is_published', true)->orderBy('sort')->get(), 'project'),
            'testimonials' => ContentTranslator::collection(Testimonial::where('is_active', true)->orderBy('sort')->get(), 'testimonial'),
            'faqs' => ContentTranslator::collection(Faq::where('is_active', true)->orderBy('sort')->get(), 'faq'),
            'steps' => ContentTranslator::collection(ProcessStep::orderBy('sort')->get(), 'step'),
            'experiences' => ContentTranslator::collection(Experience::orderBy('sort')->get(), 'experience'),
            'educations' => ContentTranslator::collection(Education::orderBy('sort')->get(), 'education'),
            'skills' => ContentTranslator::collection(Skill::orderBy('sort')->get(), 'skill'),
        ]);
    }
}
