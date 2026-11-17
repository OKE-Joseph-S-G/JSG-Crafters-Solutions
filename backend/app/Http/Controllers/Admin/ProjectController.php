<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Support\UploadStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Projects/Index', [
            'projects' => Project::withCount('images')->orderBy('sort')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Projects/Form', [
            'project' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlug(Project::class, $data['title']);
        $data['cover_image'] = $this->storeCover($request, null);
        Project::create($data);

        return redirect()->route('admin.projects.index')->with('success', 'Projet créé.');
    }

    public function edit(Project $project): Response
    {
        return Inertia::render('Admin/Projects/Form', [
            'project' => $project->load('images'),
        ]);
    }

    public function update(Request $request, Project $project): RedirectResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlug(Project::class, $data['title'], $project->id);
        $data['cover_image'] = $this->storeCover($request, $project->cover_image) ?? $project->cover_image;
        $project->update($data);

        return redirect()->route('admin.projects.edit', $project)->with('success', 'Projet mis à jour.');
    }

    public function togglePublished(Project $project): RedirectResponse
    {
        $project->update(['is_published' => ! $project->is_published]);

        return back()->with(
            'success',
            $project->is_published ? 'Projet publié sur le site.' : 'Projet masqué du site.',
        );
    }

    public function destroy(Project $project): RedirectResponse
    {
        $this->deleteFile($project->cover_image);

        foreach ($project->images as $image) {
            $this->deleteFile($image->path);
        }

        $project->delete();

        return redirect()->route('admin.projects.index')->with('success', 'Projet supprimé.');
    }

    public function storeImage(Request $request, Project $project): RedirectResponse
    {
        $request->validate([
            'images' => ['required', 'array'],
            'images.*' => ['image', 'max:5120'],
            'captions' => ['nullable', 'array'],
            'captions.*' => ['nullable', 'string', 'max:180'],
        ]);

        $sort = (int) $project->images()->max('sort');

        foreach ($request->file('images', []) as $index => $file) {
            $path = UploadStorage::store($file, 'projects/gallery');
            $project->images()->create([
                'path' => $path,
                'caption' => $request->input("captions.$index"),
                'sort' => ++$sort,
            ]);
        }

        return back()->with('success', 'Captures ajoutées.');
    }

    public function destroyImage(Project $project, ProjectImage $image): RedirectResponse
    {
        abort_unless($image->project_id === $project->id, 404);
        $this->deleteFile($image->path);
        $image->delete();

        return back()->with('success', 'Capture supprimée.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'category' => ['nullable', 'string', 'max:50'],
            'summary' => ['required', 'string', 'max:600'],
            'description' => ['nullable', 'string', 'max:20000'],
            'tech' => ['nullable', 'array'],
            'tech.*' => ['nullable', 'string', 'max:40'],
            'github_url' => ['nullable', 'url', 'max:255'],
            'demo_url' => ['nullable', 'url', 'max:255'],
            'problem' => ['nullable', 'string', 'max:2000'],
            'solution' => ['nullable', 'string', 'max:2000'],
            'result' => ['nullable', 'string', 'max:2000'],
            'year' => ['nullable', 'string', 'max:10'],
            'cover' => ['nullable', 'image', 'max:5120'],
            'is_featured' => ['boolean'],
            'is_published' => ['boolean'],
            'sort' => ['nullable', 'integer', 'min:0'],
        ]);

        $data['tech'] = array_values(array_filter($data['tech'] ?? [], fn ($item) => filled($item)));
        $data['category'] = $data['category'] ?? 'web';
        $data['is_featured'] = $request->boolean('is_featured');
        $data['is_published'] = $request->boolean('is_published', true);
        $data['sort'] = $data['sort'] ?? 0;
        unset($data['cover']);

        return $data;
    }

    private function storeCover(Request $request, ?string $current): ?string
    {
        if (! $request->hasFile('cover')) {
            return $current;
        }

        $this->deleteFile($current);

        return UploadStorage::store($request->file('cover'), 'projects');
    }

    private function deleteFile(?string $path): void
    {
        if ($path && ! str_starts_with($path, '/') && ! str_starts_with($path, 'http')) {
            Storage::disk('public')->delete($path);
        }
    }
}
