<?php

namespace Tests\Feature;

use App\Models\Skill;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminJourneySkillTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed();
    }

    public function test_admin_can_hide_and_restore_a_skill(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $skill = Skill::firstOrFail();

        $this->actingAs($admin)->post("/admin/journey/skills/{$skill->id}/toggle-visible")
            ->assertRedirect()
            ->assertSessionHas('success');

        $this->assertFalse($skill->fresh()->is_visible);

        $response = $this->get('/');
        preg_match('/<script data-page="app" type="application\/json">(.*?)<\/script>/s', $response->getContent(), $matches);
        $data = json_decode($matches[1], true);
        $this->assertFalse(in_array($skill->name, array_column($data['props']['skills'], 'name'), true));

        $this->actingAs($admin)->post("/admin/journey/skills/{$skill->id}/toggle-visible")
            ->assertRedirect();

        $this->assertTrue($skill->fresh()->is_visible);
    }

    public function test_guests_cannot_toggle_a_skill(): void
    {
        $skill = Skill::firstOrFail();

        $this->post("/admin/journey/skills/{$skill->id}/toggle-visible")
            ->assertRedirect('/connexion');

        $this->assertTrue($skill->fresh()->is_visible);
    }
}
