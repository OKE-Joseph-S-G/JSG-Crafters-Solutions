<?php

namespace App\Http\Controllers;

use App\Mail\QuoteReceived;
use App\Models\QuoteRequest;
use App\Support\Countries;
use App\Support\SiteSettings;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Throwable;

class QuoteController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $phoneError = 'Numéro invalide pour le pays choisi. Vérifiez l’indicatif et le nombre de chiffres.';

        $data = $request->validate([
            'name' => [
                'required', 'string', 'min:2', 'max:120',
                'regex:/^[\p{L}][\p{L}\p{M}\'’\- ]*$/u',
            ],
            'country' => ['required', 'string', 'size:2', 'in:'.implode(',', array_keys(Countries::ALL))],
            'phone' => [
                'required', 'string', 'max:30',
                function (string $attribute, mixed $value, \Closure $fail) use ($phoneError, $request): void {
                    $country = (string) $request->input('country');
                    $dial = Countries::dial($country);
                    $raw = trim((string) $value);
                    $digits = preg_replace('/\D/', '', $raw) ?: '';

                    if (! $dial || ! str_starts_with($digits, ltrim($dial, '+'))) {
                        $fail($phoneError);
                        return;
                    }

                    $local = substr($digits, strlen(ltrim($dial, '+')));

                    if (strlen($local) < 7 || strlen($local) > 12) {
                        $fail($phoneError);
                    }
                },
            ],
            'email' => ['required', 'email', 'max:150'],
            'service' => ['required', 'string', 'max:150'],
            'budget' => ['nullable', 'numeric', 'min:0', 'max:100000000'],
            'message' => ['required', 'string', 'min:10', 'max:5000'],
            'website' => ['nullable', 'string', 'max:0'],
            'started_at' => ['nullable', 'integer'],
            'consent' => ['accepted'],
        ], [
            'name.regex' => 'Le nom ne doit contenir que des lettres, espaces, tirets ou apostrophes.',
            'name.min' => 'Indiquez votre nom complet (2 caractères minimum).',
            'phone.required' => 'Le numéro de téléphone est obligatoire.',
            'country.required' => 'Sélectionnez le pays du numéro.',
            'country.in' => 'Ce pays n’est pas pris en charge.',
            'email.required' => 'L’adresse e-mail est obligatoire pour vous répondre.',
            'email.email' => 'Cette adresse e-mail n’est pas valide.',
            'consent.accepted' => 'Merci de confirmer que vos informations peuvent être utilisées pour vous répondre.',
            'message.min' => 'Décrivez votre projet en quelques mots (10 caractères minimum).',
        ]);

        // Honeypot + délai minimum : bloque les robots de spam.
        if ($request->filled('website')) {
            abort(422, 'Requête invalide.');
        }

        if (isset($data['started_at']) && (now()->timestamp - (int) $data['started_at']) < 2) {
            abort(422, 'Merci de patienter quelques secondes avant de valider.');
        }

        $quote = QuoteRequest::create([
            'name' => $data['name'],
            'phone' => $data['phone'],
            'country' => $data['country'],
            'email' => $data['email'] ?? null,
            'service' => $data['service'],
            'budget' => isset($data['budget']) ? (int) $data['budget'] : null,
            'message' => $data['message'],
            'status' => 'new',
            'ip' => $request->ip(),
            'user_agent' => Str::limit((string) $request->userAgent(), 500, ''),
        ]);

        $notification = SiteSettings::get('notification_email') ?: SiteSettings::get('email');

        try {
            if ($notification) {
                Mail::to($notification)->send(new QuoteReceived($quote));
            }

            return back()->with('success', 'Votre demande a bien été envoyée. Je vous réponds sous 24 à 48 h.');
        } catch (Throwable $exception) {
            report($exception);

            return back()->with(
                'error',
                "Votre demande a été enregistrée, mais l'e-mail de notification n'a pas pu partir. Je la verrai dans mon espace admin."
            );
        }
    }
}
