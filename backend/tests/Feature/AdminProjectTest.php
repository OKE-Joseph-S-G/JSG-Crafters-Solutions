<?php

namespace Tests\Feature;

use App\Models\Project;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminProjectTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed();
    }

    public function test_admin_can_hide_and_restore_a_project(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $project = Project::where('is_published', true)->firstOrFail();

        $this->actingAs($admin)
            ->post("/admin/projects/{$project->id}/toggle-published")
            ->assertRedirect()
            ->assertSessionHas('success');

        $this->assertFalse($project->fresh()->is_published);
        $this->get('/projets/'.$project->slug)->assertNotFound();
        $this->get('/projets')->assertDontSee($project->slug);
        $this->get('/sitemap.xml')->assertDontSee($project->slug);

        $this->actingAs($admin)
            ->post("/admin/projects/{$project->id}/toggle-published")
            ->assertRedirect()
            ->assertSessionHas('success');

        $this->assertTrue($project->fresh()->is_published);
        $this->get('/projets/'.$project->slug)->assertOk();
        $this->get('/projets')->assertSee($project->slug);
        $this->get('/sitemap.xml')->assertSee($project->slug);
    }

    public function test_guests_cannot_toggle_project_visibility(): void
    {
        $project = Project::where('is_published', true)->firstOrFail();

        $this->post("/admin/projects/{$project->id}/toggle-published")
            ->assertRedirect('/connexion');

        $this->assertTrue($project->fresh()->is_published);
    }

    public function test_non_admin_users_cannot_toggle_project_visibility(): void
    {
        $user = User::factory()->create(['is_admin' => false]);
        $project = Project::where('is_published', true)->firstOrFail();

        $this->actingAs($user)
            ->post("/admin/projects/{$project->id}/toggle-published")
            ->assertForbidden();

        $this->assertTrue($project->fresh()->is_published);
    }
}
