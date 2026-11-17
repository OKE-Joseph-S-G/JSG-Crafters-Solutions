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
            'country' => 'BJ',
            'email' => 'awa@example.com',
            'service' => 'Site vitrine',
            'budget' => 150000,
            'message' => 'Je souhaite un site vitrine pour mon activitÃ©.',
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
            'country' => 'BJ',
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
            'country' => 'BJ',
            'email' => 'rapide@example.com',
            'service' => 'Site vitrine',
            'message' => 'Message envoyÃ© instantanÃ©ment par un robot.',
            'consent' => true,
            'started_at' => now()->timestamp,
        ]);

        $response->assertStatus(422);
    }

    public function test_quote_locale_is_stored(): void
    {
        Mail::fake();

        $this->post('/devis', [
            'name' => 'John Test',
            'phone' => '+44 20 7946 0958',
            'country' => 'GB',
            'locale' => 'en',
            'email' => 'john@example.com',
            'service' => 'Site vitrine',
            'message' => 'I would like a website for my business.',
            'consent' => true,
            'started_at' => now()->subSeconds(10)->timestamp,
        ])->assertRedirect();

        $this->assertDatabaseHas('quote_requests', ['locale' => 'en', 'country' => 'GB']);
    }

    public function test_admin_can_delete_a_quote_request(): void
    {
        $admin = \App\Models\User::factory()->create(['is_admin' => true]);
        $quote = QuoteRequest::create([
            'name' => 'Awa Test',
            'phone' => '+229 01 59 88 57 34',
            'country' => 'BJ',
            'email' => 'awa@example.com',
            'service' => 'Site vitrine',
            'message' => 'Je souhaite un site vitrine pour mon activitÃ©.',
        ]);

        $this->actingAs($admin)->delete("/admin/quotes/{$quote->id}")
            ->assertRedirect(route('admin.quotes.index'));

        $this->assertDatabaseMissing('quote_requests', ['id' => $quote->id]);
    }

    public function test_numeric_names_and_invalid_phones_are_rejected(): void
    {
        $base = [
            'email' => 'client@example.com',
            'service' => 'Site vitrine',
            'message' => 'Je souhaite un site vitrine pour mon activitÃ©.',
            'consent' => true,
            'started_at' => now()->subSeconds(10)->timestamp,
        ];

        $this->post('/devis', $base + ['name' => '12345', 'phone' => '+229 01 00 00 00 00'])
            ->assertSessionHasErrors('name');

        $this->post('/devis', $base + ['name' => 'Awa Test', 'phone' => '12345'])
            ->assertSessionHasErrors('phone');

        $this->post('/devis', $base + ['name' => 'Awa Test', 'phone' => '+229 123'])
            ->assertSessionHasErrors('phone');

        $this->assertSame(0, QuoteRequest::count());
    }

    public function test_a_custom_budget_amount_is_accepted(): void
    {
        Mail::fake();

        $this->post('/devis', [
            'name' => 'Awa Test',
            'phone' => '+229 01 59 88 57 34',
            'country' => 'BJ',
            'email' => 'awa@example.com',
            'service' => 'Site vitrine',
            'budget' => 250000,
            'message' => 'Je souhaite un site vitrine pour mon activitÃ©.',
            'consent' => true,
            'started_at' => now()->subSeconds(10)->timestamp,
        ])->assertRedirect();

        $this->assertDatabaseHas('quote_requests', ['budget' => 250000]);
    }

    public function test_consent_and_required_fields_are_validated(): void
    {
        $response = $this->post('/devis', []);

        $response->assertSessionHasErrors(['name', 'phone', 'service', 'message', 'consent']);
    }
}
