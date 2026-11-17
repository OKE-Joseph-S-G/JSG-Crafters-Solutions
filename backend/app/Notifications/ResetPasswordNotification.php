<?php

namespace App\Notifications;

use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Notifications\Messages\MailMessage;

class ResetPasswordNotification extends ResetPassword
{
    public function toMail($notifiable): MailMessage
    {
        $url = route('password.reset', [
            'token' => $this->token,
            'email' => $notifiable->getEmailForPasswordReset(),
        ]);

        $expire = config('auth.passwords.'.config('auth.defaults.passwords').'.expire');

        return (new MailMessage)
            ->subject('Réinitialisation de votre mot de passe — JSG Crafters')
            ->greeting('Bonjour,')
            ->line('Une réinitialisation du mot de passe de votre compte administrateur a été demandée.')
            ->action('Choisir un nouveau mot de passe', $url)
            ->line('Ce lien est valable '.$expire.' minutes.')
            ->line('Si vous n’êtes pas à l’origine de cette demande, ignorez cet e-mail : votre mot de passe restera inchangé.')
            ->salutation('JSG Crafters');
    }
}
