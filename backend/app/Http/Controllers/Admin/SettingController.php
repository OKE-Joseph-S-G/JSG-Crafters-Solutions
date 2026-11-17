<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\SiteSettings;
use App\Support\UploadStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\Process\Process;
use Throwable;

class SettingController extends Controller
{
    /**
     * Clés modifiables depuis l'administration.
     *
     * @var array<int, string>
     */
    private const KEYS = [
        'brand_name', 'brand_tagline', 'creator_name', 'creator_title', 'company_status',
        'hero_eyebrow', 'hero_title', 'hero_lead', 'about_title', 'about_text', 'about_image',
        'about_image_back',
        'email', 'phone', 'phone_alt', 'whatsapp', 'location',
        'github', 'linkedin', 'facebook', 'x',
        'seo_title', 'seo_description', 'footer_note', 'notification_email',
        'booking_url', 'availability_text',
    ];

    public function edit(): Response
    {
        return Inertia::render('Admin/Settings/Edit', [
            'settings' => SiteSettings::all(),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $request->validate([
            'brand_name' => ['required', 'string', 'max:120'],
            'creator_name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:150'],
            'notification_email' => ['required', 'email', 'max:150'],
            'hero_title' => ['required', 'string', 'max:255'],
            'hero_lead' => ['required', 'string', 'max:2000'],
            'about_text' => ['required', 'string', 'max:5000'],
            'cv_url' => ['nullable', 'string', 'max:255', function (string $attribute, mixed $value, \Closure $fail) {
                if ($value === null || $value === '') {
                    return;
                }

                if (str_starts_with($value, '/') || filter_var($value, FILTER_VALIDATE_URL)) {
                    return;
                }

                $fail('Le lien du CV doit être une URL complète ou un chemin commençant par /.');
            }],
            'cv_file' => ['nullable', 'file', 'mimes:pdf', 'max:10240'],
            'booking_url' => ['nullable', 'url', 'max:255'],
            'availability_text' => ['nullable', 'string', 'max:160'],
            'github' => ['nullable', 'url', 'max:255'],
            'linkedin' => ['nullable', 'url', 'max:255'],
            'facebook' => ['nullable', 'url', 'max:255'],
            'x' => ['nullable', 'url', 'max:255'],
        ]);

        foreach (self::KEYS as $key) {
            if ($key === 'about_image' || $key === 'about_image_back') {
                continue;
            }

            if ($request->has($key)) {
                Setting::put($key, $request->input($key));
            }
        }

        if ($request->hasFile('about_image')) {
            $request->validate(['about_image' => ['image', 'max:5120']]);

            $path = UploadStorage::store($request->file('about_image'), 'site');

            self::replaceImages($path);
        } elseif ($request->filled('about_image_url')) {
            self::replaceImages(trim((string) $request->input('about_image_url')));
        }

        if ($request->hasFile('about_image_back')) {
            $request->validate(['about_image_back' => ['image', 'max:5120']]);

            $path = UploadStorage::store($request->file('about_image_back'), 'site');

            self::replaceBackImage($path);
        } elseif ($request->exists('about_image_back_url')) {
            $value = trim((string) $request->input('about_image_back_url'));

            self::replaceBackImage($value === '' ? null : $value);
        }

        foreach (['booking_url', 'availability_text'] as $key) {
            if ($request->exists($key)) {
                Setting::put($key, trim((string) $request->input($key)));
            }
        }

        if ($request->hasFile('cv_file')) {
            $path = UploadStorage::store($request->file('cv_file'), 'documents');

            self::replaceCv('/storage/'.$path);
        } elseif ($request->exists('cv_url')) {
            $value = trim((string) $request->input('cv_url'));

            self::replaceCv($value === '' ? null : $value);
        }

        SiteSettings::forget();

        return back()->with('success', 'Réglages enregistrés.');
    }

    /**
     * Enregistre la photo « À propos » et l'utilise aussi comme photo de profil
     * de l'administration, puis supprime les anciens fichiers stockés.
     */
    private static function replaceImages(string $path): void
    {
        $previous = [
            Setting::query()->where('key', 'about_image')->value('value'),
            Setting::query()->where('key', 'avatar_image')->value('value'),
        ];

        Setting::put('about_image', $path);
        Setting::put('avatar_image', $path);

        foreach (array_unique(array_filter($previous)) as $old) {
            self::deleteStoredImage($old);
        }
    }

    /**
     * Enregistre (ou efface) la photo de dos utilisée pour le retournement.
     */
    private static function replaceBackImage(?string $path): void
    {
        $previous = Setting::query()->where('key', 'about_image_back')->value('value');

        Setting::put('about_image_back', $path ?? '');

        self::deleteStoredImage($previous);
    }

    /**
     * Enregistre (ou efface) le lien du CV et supprime l'ancien PDF stocké.
     */
    private static function replaceCv(?string $url): void
    {
        $previous = Setting::query()->where('key', 'cv_url')->value('value');

        Setting::put('cv_url', $url ?? '');

        self::refreshCvPreview($url);

        $oldPath = self::diskPath($previous);
        $newPath = self::diskPath($url);

        if ($oldPath !== null && $oldPath !== $newPath) {
            Storage::disk('public')->delete($oldPath);
        }
    }

    /**
     * Régénère l'aperçu PNG du CV quand un nouveau PDF stocké est configuré.
     * Sans pdftoppm (développement local), l'aperçu existant est conservé.
     */
    private static function refreshCvPreview(?string $url): void
    {
        $diskPath = self::diskPath($url);
        $directory = public_path('documents');

        if (! $diskPath || ! is_dir($directory) || PHP_OS_FAMILY === 'Windows') {
            return;
        }

        try {
            $process = new Process([
                'pdftoppm', '-f', '1', '-l', '1', '-png', '-r', '90', '-singlefile',
                Storage::disk('public')->path($diskPath),
                $directory.'/cv-preview',
            ]);

            $process->setTimeout(30)->run();
        } catch (Throwable) {
            // L'aperçu reste inchangé si l'outil n'est pas disponible.
        }
    }

    /**
     * Supprime un ancien fichier du disque public, sauf s'il est encore
     * référencé par l'une des photos du site.
     */
    private static function deleteStoredImage(?string $value): void
    {
        $path = self::diskPath($value);

        if ($path === null) {
            return;
        }

        $stillUsed = [
            Setting::query()->where('key', 'about_image')->value('value'),
            Setting::query()->where('key', 'about_image_back')->value('value'),
            Setting::query()->where('key', 'avatar_image')->value('value'),
        ];

        foreach ($stillUsed as $current) {
            if (self::diskPath($current) === $path) {
                return;
            }
        }

        Storage::disk('public')->delete($path);
    }

    /**
     * Chemin relatif au disque « public », ou null si la valeur n'est pas un
     * fichier stocké (URL externe, fichier livré avec l'application…).
     */
    private static function diskPath(?string $value): ?string
    {
        $value = trim((string) $value);

        if ($value === '') {
            return null;
        }

        if (str_starts_with($value, '/storage/')) {
            return ltrim(substr($value, strlen('/storage/')), '/');
        }

        if (str_starts_with($value, '/') || str_starts_with($value, '//') || str_starts_with($value, 'data:')) {
            return null;
        }

        if (preg_match('#^[a-z][a-z0-9+.-]*:#i', $value) === 1 || str_contains($value, '..')) {
            return null;
        }

        return ltrim($value, '/');
    }
}
