<?php

namespace Tests\Feature;

use App\Models\Project;
use App\Models\Setting;
use App\Models\User;
use App\Support\SiteSettings;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AdminUploadTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_upload_the_about_image(): void
    {
        Storage::fake('public');

        $admin = User::factory()->create(['is_admin' => true]);

        $response = $this->actingAs($admin)->put('/admin/settings', [
            'brand_name' => 'JSG Crafters',
            'creator_name' => 'Joseph OKE',
            'email' => 'contact@example.com',
            'notification_email' => 'contact@example.com',
            'hero_title' => 'Une architecture numérique pensée pour durer.',
            'hero_lead' => 'Un texte de présentation suffisamment long pour la validation.',
            'about_text' => 'Un texte de présentation suffisamment long pour la validation.',
            'about_image' => UploadedFile::fake()->image('portrait.jpg', 800, 800),
        ]);

        $response->assertSessionHasNoErrors()->assertSessionHas('success');

        $path = Setting::where('key', 'about_image')->value('value');

        $this->assertNotNull($path);
        Storage::disk('public')->assertExists($path);

        // La même photo devient l'avatar de l'administration.
        $this->assertSame($path, Setting::where('key', 'avatar_image')->value('value'));

        // Et l'URL exposée au frontend est directement exploitable.
        $this->assertStringStartsWith('/storage/site/', SiteSettings::all()['about_image']);
        $this->assertSame(SiteSettings::all()['about_image'], SiteSettings::all()['avatar_image']);
    }

    public function test_replacing_the_about_image_deletes_the_previous_file(): void
    {
        Storage::fake('public');

        $admin = User::factory()->create(['is_admin' => true]);

        $payload = fn (string $name) => [
            'brand_name' => 'JSG Crafters',
            'creator_name' => 'Joseph OKE',
            'email' => 'contact@example.com',
            'notification_email' => 'contact@example.com',
            'hero_title' => 'Une architecture numérique pensée pour durer.',
            'hero_lead' => 'Un texte de présentation suffisamment long pour la validation.',
            'about_text' => 'Un texte de présentation suffisamment long pour la validation.',
            'about_image' => UploadedFile::fake()->image($name, 800, 800),
        ];

        $this->actingAs($admin)->put('/admin/settings', $payload('first.jpg'))->assertSessionHasNoErrors();
        $first = Setting::where('key', 'about_image')->value('value');

        $this->actingAs($admin)->put('/admin/settings', $payload('second.jpg'))->assertSessionHasNoErrors();
        $second = Setting::where('key', 'about_image')->value('value');

        $this->assertNotSame($first, $second);
        Storage::disk('public')->assertMissing($first);
        Storage::disk('public')->assertExists($second);
    }

    public function test_re_saving_the_current_image_url_keeps_the_stored_file(): void
    {
        Storage::fake('public');
        Storage::disk('public')->put('site/portrait.jpg', 'contenu');

        Setting::put('about_image', '/storage/site/portrait.jpg');
        Setting::put('avatar_image', '/storage/site/portrait.jpg');

        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)->put('/admin/settings', [
            'brand_name' => 'JSG Crafters',
            'creator_name' => 'Joseph OKE',
            'email' => 'contact@example.com',
            'notification_email' => 'contact@example.com',
            'hero_title' => 'Une architecture numérique pensée pour durer.',
            'hero_lead' => 'Un texte de présentation suffisamment long pour la validation.',
            'about_text' => 'Un texte de présentation suffisamment long pour la validation.',
            'about_image_url' => '/storage/site/portrait.jpg',
        ])->assertSessionHasNoErrors();

        Storage::disk('public')->assertExists('site/portrait.jpg');
        $this->assertSame('/storage/site/portrait.jpg', Setting::where('key', 'about_image')->value('value'));
    }

    public function test_admin_can_upload_a_back_photo_without_changing_the_avatar(): void
    {
        Storage::fake('public');

        $admin = User::factory()->create(['is_admin' => true]);

        $response = $this->actingAs($admin)->put('/admin/settings', [
            'brand_name' => 'JSG Crafters',
            'creator_name' => 'Joseph OKE',
            'email' => 'contact@example.com',
            'notification_email' => 'contact@example.com',
            'hero_title' => 'Une architecture numérique pensée pour durer.',
            'hero_lead' => 'Un texte de présentation suffisamment long pour la validation.',
            'about_text' => 'Un texte de présentation suffisamment long pour la validation.',
            'about_image' => UploadedFile::fake()->image('front.jpg', 800, 800),
            'about_image_back' => UploadedFile::fake()->image('back.jpg', 800, 800),
        ]);

        $response->assertSessionHasNoErrors()->assertSessionHas('success');

        $front = Setting::where('key', 'about_image')->value('value');
        $back = Setting::where('key', 'about_image_back')->value('value');
        $avatar = Setting::where('key', 'avatar_image')->value('value');

        $this->assertNotNull($back);
        $this->assertNotSame($front, $back);
        $this->assertSame($front, $avatar);
        Storage::disk('public')->assertExists($back);
        $this->assertStringStartsWith('/storage/site/', SiteSettings::all()['about_image_back']);
    }

    public function test_clearing_the_back_photo_disables_the_flip_and_deletes_the_file(): void
    {
        Storage::fake('public');
        Storage::disk('public')->put('site/back.jpg', 'contenu');

        Setting::put('about_image_back', '/storage/site/back.jpg');

        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)->put('/admin/settings', [
            'brand_name' => 'JSG Crafters',
            'creator_name' => 'Joseph OKE',
            'email' => 'contact@example.com',
            'notification_email' => 'contact@example.com',
            'hero_title' => 'Une architecture numérique pensée pour durer.',
            'hero_lead' => 'Un texte de présentation suffisamment long pour la validation.',
            'about_text' => 'Un texte de présentation suffisamment long pour la validation.',
            'about_image_back_url' => '',
        ])->assertSessionHasNoErrors();

        Storage::disk('public')->assertMissing('site/back.jpg');
        $this->assertSame('', SiteSettings::all()['about_image_back']);
    }

    public function test_admin_can_upload_a_project_cover(): void
    {
        Storage::fake('public');

        $admin = User::factory()->create(['is_admin' => true]);

        $response = $this->actingAs($admin)->post('/admin/projects', [
            'title' => 'Projet de test',
            'summary' => 'Un résumé de projet suffisamment long pour la validation.',
            'cover' => UploadedFile::fake()->image('cover.jpg', 1200, 800),
            'is_published' => true,
        ]);

        $response->assertSessionHasNoErrors();

        $cover = Project::where('title', 'Projet de test')->value('cover_image');

        $this->assertNotNull($cover);
        Storage::disk('public')->assertExists($cover);
    }
}
