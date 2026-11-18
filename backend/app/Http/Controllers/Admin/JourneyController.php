<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Education;
use App\Models\Experience;
use App\Models\Skill;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class JourneyController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Journey/Index', [
            'experiences' => Experience::orderBy('sort')->get(),
            'educations' => Education::orderBy('sort')->get(),
            'skills' => Skill::orderBy('sort')->get(),
        ]);
    }

    public function storeExperience(Request $request): RedirectResponse
    {
        Experience::create($this->experienceData($request));

        return back()->with('success', 'Expérience ajoutée.');
    }

    public function updateExperience(Request $request, Experience $experience): RedirectResponse
    {
        $experience->update($this->experienceData($request));

        return back()->with('success', 'Expérience mise à jour.');
    }

    public function destroyExperience(Experience $experience): RedirectResponse
    {
        $experience->delete();

        return back()->with('success', 'Expérience supprimée.');
    }

    public function storeEducation(Request $request): RedirectResponse
    {
        Education::create($this->educationData($request));

        return back()->with('success', 'Formation ajoutée.');
    }

    public function updateEducation(Request $request, Education $education): RedirectResponse
    {
        $education->update($this->educationData($request));

        return back()->with('success', 'Formation mise à jour.');
    }

    public function destroyEducation(Education $education): RedirectResponse
    {
        $education->delete();

        return back()->with('success', 'Formation supprimée.');
    }

    public function storeSkill(Request $request): RedirectResponse
    {
        Skill::create($this->skillData($request));

        return back()->with('success', 'Compétence ajoutée.');
    }

    public function updateSkill(Request $request, Skill $skill): RedirectResponse
    {
        $skill->update($this->skillData($request));

        return back()->with('success', 'Compétence mise à jour.');
    }

    public function destroySkill(Skill $skill): RedirectResponse
    {
        $skill->delete();

        return back()->with('success', 'Compétence supprimée.');
    }

    public function toggleSkillVisibility(Skill $skill): RedirectResponse
    {
        $skill->update(['is_visible' => ! $skill->is_visible]);

        return back()->with(
            'success',
            $skill->is_visible ? 'Compétence affichée sur le site.' : 'Compétence masquée du site.',
        );
    }

    /**
     * @return array<string, mixed>
     */
    private function experienceData(Request $request): array
    {
        return $request->validate([
            'role' => ['required', 'string', 'max:150'],
            'company' => ['required', 'string', 'max:150'],
            'period' => ['required', 'string', 'max:60'],
            'description' => ['nullable', 'string', 'max:2000'],
            'sort' => ['nullable', 'integer', 'min:0'],
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function educationData(Request $request): array
    {
        return $request->validate([
            'degree' => ['required', 'string', 'max:150'],
            'school' => ['required', 'string', 'max:150'],
            'period' => ['required', 'string', 'max:60'],
            'description' => ['nullable', 'string', 'max:2000'],
            'sort' => ['nullable', 'integer', 'min:0'],
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function skillData(Request $request): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'level' => ['required', 'string', 'max:40'],
            'category' => ['required', 'string', 'max:60'],
            'sort' => ['nullable', 'integer', 'min:0'],
        ]);
    }
}
