<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\QuoteRequest;
use App\Models\Service;
use App\Models\Testimonial;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'new' => QuoteRequest::where('status', 'new')->count(),
                'total' => QuoteRequest::count(),
                'replied' => QuoteRequest::where('status', 'replied')->count(),
                'projects' => Project::count(),
                'services' => Service::count(),
                'testimonials' => Testimonial::count(),
            ],
            'recent' => QuoteRequest::latest()->limit(6)->get(),
        ]);
    }
}
