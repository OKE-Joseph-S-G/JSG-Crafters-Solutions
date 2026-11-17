<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function __invoke(): Response
    {
        $projects = Project::where('is_published', true)->orderBy('sort')->get();

        return response()->view('sitemap', [
            'projects' => $projects,
        ])->header('Content-Type', 'application/xml');
    }
}
