<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Projects/Index', [
            'projects' => Project::where('is_published', true)
                ->orderByDesc('is_featured')
                ->orderBy('sort')
                ->get(),
        ]);
    }

    public function show(Project $project): Response
    {
        abort_unless($project->is_published, 404);

        $project->load('images');

        return Inertia::render('Projects/Show', [
            'project' => $project,
            'related' => Project::where('is_published', true)
                ->whereKeyNot($project->id)
                ->orderByDesc('is_featured')
                ->orderBy('sort')
                ->limit(3)
                ->get(),
        ]);
    }
}
