<?php

namespace Tests\Feature;

use App\Models\User;
use App\Notifications\ResetPasswordNotification;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Password;
use Tests\TestCase;

class PasswordResetTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_can_view_the_forgot_password_page(): void
    {
        $this->get('/mot-de-passe-oublie')->assertOk();
    }

    public function test_a_reset_link_is_sent_to_the_admin(): void
    {
        Notification::fake();

        $admin = User::factory()->create(['is_admin' => true]);

        $this->post('/mot-de-passe-oublie', ['email' => $admin->email])
            ->assertSessionHas('success');

        Notification::assertSentTo($admin, ResetPasswordNotification::class);
    }

    public function test_password_can_be_reset_with_a_valid_token(): void
    {
        $admin = User::factory()->create([
            'is_admin' => true,
            'password' => 'ancien-mot-de-passe',
        ]);

        $token = Password::broker()->createToken($admin);

        $this->post('/reinitialiser-mot-de-passe', [
            'token' => $token,
            'email' => $admin->email,
            'password' => 'nouveau-mot-de-passe',
            'password_confirmation' => 'nouveau-mot-de-passe',
        ])->assertRedirect('/connexion');

        $this->assertTrue(Hash::check('nouveau-mot-de-passe', $admin->fresh()->password));
    }

    public function test_an_invalid_token_is_rejected(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $this->post('/reinitialiser-mot-de-passe', [
            'token' => 'jeton-invalide',
            'email' => $admin->email,
            'password' => 'nouveau-mot-de-passe',
            'password_confirmation' => 'nouveau-mot-de-passe',
        ])->assertSessionHasErrors('email');

        $this->assertTrue(Hash::check('password', $admin->fresh()->password));
    }

    public function test_admin_can_change_the_password_from_the_account_page(): void
    {
        $admin = User::factory()->create([
            'is_admin' => true,
            'password' => 'mot-de-passe-actuel',
        ]);

        $this->actingAs($admin)->get('/admin/compte')->assertOk();

        $this->actingAs($admin)->put('/admin/compte/mot-de-passe', [
            'current_password' => 'mot-de-passe-actuel',
            'password' => 'mot-de-passe-nouveau',
            'password_confirmation' => 'mot-de-passe-nouveau',
        ])->assertSessionHas('success');

        $this->assertTrue(Hash::check('mot-de-passe-nouveau', $admin->fresh()->password));
    }

    public function test_a_wrong_current_password_is_rejected(): void
    {
        $admin = User::factory()->create([
            'is_admin' => true,
            'password' => 'mot-de-passe-actuel',
        ]);

        $this->actingAs($admin)->put('/admin/compte/mot-de-passe', [
            'current_password' => 'mauvais-mot-de-passe',
            'password' => 'mot-de-passe-nouveau',
            'password_confirmation' => 'mot-de-passe-nouveau',
        ])->assertSessionHasErrors('current_password');

        $this->assertTrue(Hash::check('mot-de-passe-actuel', $admin->fresh()->password));
    }

    public function test_admin_can_update_the_account_identity(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $this->actingAs($admin)->put('/admin/compte/identite', [
            'name' => 'Joseph OKE',
            'email' => 'joseph@example.com',
        ])->assertSessionHas('success');

        $admin->refresh();

        $this->assertSame('Joseph OKE', $admin->name);
        $this->assertSame('joseph@example.com', $admin->email);
    }
}
