<?php

namespace Tests\Feature;

use App\Models\Setting;
use App\Models\User;
use App\Support\SiteSettings;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AdminSettingsTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_use_a_local_pdf_path_for_the_cv(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)->put('/admin/settings', $this->settings([
            'cv_url' => '/documents/CV-Joseph-OKE.pdf',
        ]))->assertSessionHasNoErrors()->assertSessionHas('success');

        $this->assertSame('/documents/CV-Joseph-OKE.pdf', Setting::where('key', 'cv_url')->value('value'));
        $this->assertSame('/documents/CV-Joseph-OKE.pdf', SiteSettings::all()['cv_url']);
    }

    public function test_admin_can_still_use_an_external_cv_url(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)->put('/admin/settings', $this->settings([
            'cv_url' => 'https://example.com/cv.pdf',
        ]))->assertSessionHasNoErrors();

        $this->assertSame('https://example.com/cv.pdf', SiteSettings::all()['cv_url']);
    }

    public function test_invalid_cv_path_is_rejected(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)->put('/admin/settings', $this->settings([
            'cv_url' => 'documents/cv.pdf',
        ]))->assertSessionHasErrors('cv_url');
    }

    public function test_admin_can_upload_a_new_cv_and_the_old_stored_file_is_deleted(): void
    {
        Storage::fake('public');
        Storage::disk('public')->put('documents/old.pdf', 'ancien contenu');

        Setting::put('cv_url', '/storage/documents/old.pdf');

        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)->put('/admin/settings', $this->settings([
            'cv_file' => UploadedFile::fake()->create('CV-Joseph.pdf', 120, 'application/pdf'),
        ]))->assertSessionHasNoErrors()->assertSessionHas('success');

        $cv = Setting::where('key', 'cv_url')->value('value');

        $this->assertStringStartsWith('/storage/documents/', $cv);
        $this->assertStringEndsWith('.pdf', $cv);
        $this->assertSame($cv, SiteSettings::all()['cv_url']);
        Storage::disk('public')->assertExists(ltrim(str_replace('/storage/', '', $cv), '/'));
        Storage::disk('public')->assertMissing('documents/old.pdf');
    }

    public function test_admin_cannot_upload_a_cv_that_is_not_a_pdf(): void
    {
        Storage::fake('public');

        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)->put('/admin/settings', $this->settings([
            'cv_file' => UploadedFile::fake()->image('photo.jpg'),
        ]))->assertSessionHasErrors('cv_file');
    }

    public function test_clearing_the_cv_deletes_the_stored_pdf(): void
    {
        Storage::fake('public');
        Storage::disk('public')->put('documents/cv.pdf', 'contenu');

        Setting::put('cv_url', '/storage/documents/cv.pdf');

        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)->put('/admin/settings', $this->settings([
            'cv_url' => '',
        ]))->assertSessionHasNoErrors();

        $this->assertSame('', SiteSettings::all()['cv_url']);
        Storage::disk('public')->assertMissing('documents/cv.pdf');
    }

    public function test_admin_can_update_availability_and_booking_link(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)->put('/admin/settings', $this->settings([
            'booking_url' => 'https://cal.com/joseph-oke/15min',
            'availability_text' => 'Disponible dès janvier 2027',
        ]))->assertSessionHasNoErrors()->assertSessionHas('success');

        $settings = SiteSettings::all();

        $this->assertSame('https://cal.com/joseph-oke/15min', $settings['booking_url']);
        $this->assertSame('Disponible dès janvier 2027', $settings['availability_text']);
    }

    public function test_invalid_booking_link_is_rejected(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)->put('/admin/settings', $this->settings([
            'booking_url' => 'pas-une-url',
        ]))->assertSessionHasErrors('booking_url');
    }

    /**
     * @param array<string, string> $overrides
     *
     * @return array<string, string>
     */
    private function settings(array $overrides = []): array
    {
        return array_merge([
            'brand_name' => 'JSG Crafters',
            'creator_name' => 'Joseph OKE',
            'email' => 'contact@example.com',
            'notification_email' => 'contact@example.com',
            'hero_title' => 'Une architecture numérique pensée pour durer.',
            'hero_lead' => 'Un texte de présentation suffisamment long pour la validation.',
            'about_text' => 'Un texte de présentation suffisamment long pour la validation.',
        ], $overrides);
    }
}
