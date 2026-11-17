<?php

namespace Tests\Feature;

use App\Models\Project;
use App\Models\Testimonial;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PublicSiteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed();
    }

    public function test_home_page_renders_with_seeded_projects(): void
    {
        $response = $this->get('/');

        $response->assertOk();
        $this->assertGreaterThanOrEqual(10, Project::where('is_published', true)->count());
    }

    public function test_projects_index_lists_published_projects(): void
    {
        $this->get('/projets')->assertOk();
    }

    public function test_project_detail_page_renders(): void
    {
        $project = Project::where('is_published', true)->firstOrFail();

        $this->get('/projets/'.$project->slug)->assertOk();
    }

    public function test_unpublished_project_returns_not_found(): void
    {
        $project = Project::where('is_published', true)->firstOrFail();
        $project->update(['is_published' => false]);

        $this->get('/projets/'.$project->slug)->assertNotFound();
    }

    public function test_home_page_exposes_project_based_testimonials(): void
    {
        $response = $this->get('/');

        $response->assertOk()->assertSee('"testimonials"', false);
        $this->assertGreaterThanOrEqual(4, Testimonial::where('is_active', true)->count());
    }

    public function test_english_pages_translate_database_content(): void
    {
        $response = $this->get('/en/projets');

        $response->assertOk();
        $response->assertSee('Projects', false);
        // Le contenu issu de la base est traduit via content-en.json
        $this->assertStringNotContainsString('Facturation &amp; Encaissement', $response->getContent());
    }

    public function test_english_pages_are_available(): void
    {
        $this->get('/en')->assertOk()->assertSee('"locale":"en"', false);
        $this->get('/en/projets')->assertOk();
        $this->get('/en/cv')->assertOk();
        $this->get('/en/mentions-legales')->assertOk();
    }

    public function test_sitemap_contains_english_alternates(): void
    {
        $this->get('/sitemap.xml')
            ->assertOk()
            ->assertSee('hreflang="en"', false)
            ->assertSee(url('/en'), false);
    }

    public function test_journey_page_renders(): void
    {
        $this->get('/parcours')->assertOk();
    }

    public function test_cv_page_renders_with_the_pdf_link(): void
    {
        $response = $this->get('/cv');

        $response->assertOk();
        $response->assertSee('CV-Joseph-OKE');
        $response->assertSee('"component":"Cv"', false);
    }

    public function test_home_page_exposes_structured_data_for_search_engines(): void
    {
        $response = $this->get('/');

        $response->assertOk();
        $response->assertSee('application/ld+json', false);
        $response->assertSee('ProfessionalService', false);
        $response->assertSee('"@type": "Person"', false);
    }

    public function test_sitemap_lists_projects(): void
    {
        $project = Project::where('is_published', true)->firstOrFail();

        $response = $this->get('/sitemap.xml');

        $response->assertOk();
        $response->assertSee($project->slug);
    }

    public function test_sitemap_lists_the_cv_page(): void
    {
        $this->get('/sitemap.xml')->assertOk()->assertSee(route('cv'), false);
    }
}
