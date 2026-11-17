<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;
use Inertia\Inertia;
use Inertia\Response;

class PasswordResetLinkController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/ForgotPassword');
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'email' => ['required', 'email'],
        ], [
            'email.required' => 'L’adresse e-mail est obligatoire.',
            'email.email' => 'Cette adresse e-mail n’est pas valide.',
        ]);

        try {
            $status = Password::sendResetLink($request->only('email'));
        } catch (\Throwable $exception) {
            report($exception);

            return back()
                ->withInput($request->only('email'))
                ->withErrors(['email' => 'L’envoi de l’e-mail a échoué. Vérifiez la configuration SMTP, puis réessayez.']);
        }

        if ($status === Password::RESET_LINK_SENT) {
            return back()->with(
                'success',
                'Si un compte correspond à cette adresse, un e-mail contenant un lien de réinitialisation vient d’être envoyé.',
            );
        }

        $message = $status === Password::RESET_THROTTLED
            ? 'Merci de patienter quelques instants avant de demander un nouveau lien.'
            : 'Aucun compte ne correspond à cette adresse e-mail.';

        return back()
            ->withInput($request->only('email'))
            ->withErrors(['email' => $message]);
    }
}
