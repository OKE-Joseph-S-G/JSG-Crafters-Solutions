<?php

namespace Tests\Feature;

use App\Models\QuoteRequest;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class QuoteRequestTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed();
    }

    public function test_a_valid_quote_request_is_stored(): void
    {
        Mail::fake();

        $response = $this->post('/devis', [
            'name' => 'Awa Test',
            'phone' => '+229 01 00 00 00 00',
            'email' => 'awa@example.com',
            'service' => 'Site vitrine',
            'budget' => 150000,
            'message' => 'Je souhaite un site vitrine pour mon activité.',
            'consent' => true,
            'started_at' => now()->subSeconds(10)->timestamp,
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('quote_requests', [
            'name' => 'Awa Test',
            'email' => 'awa@example.com',
            'status' => 'new',
        ]);
        $this->assertSame(1, QuoteRequest::count());
    }

    public function test_the_honeypot_blocks_spam(): void
    {
        $response = $this->post('/devis', [
            'name' => 'Robot',
            'phone' => '+229 01 00 00 00 00',
            'service' => 'Site vitrine',
            'message' => 'Achat de backlinks pas chers.',
            'consent' => true,
            'website' => 'https://spam.example',
            'started_at' => now()->subSeconds(10)->timestamp,
        ]);

        $response->assertSessionHasErrors('website');
        $this->assertSame(0, QuoteRequest::count());
    }

    public function test_a_too_fast_submission_is_rejected(): void
    {
        $response = $this->post('/devis', [
            'name' => 'Trop Rapide',
            'phone' => '+229 01 00 00 00 00',
            'service' => 'Site vitrine',
            'message' => 'Message envoyé instantanément par un robot.',
            'consent' => true,
            'started_at' => now()->timestamp,
        ]);

        $response->assertStatus(422);
    }

    public function test_consent_and_required_fields_are_validated(): void
    {
        $response = $this->post('/devis', []);

        $response->assertSessionHasErrors(['name', 'phone', 'service', 'message', 'consent']);
    }
}
