<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <style>
        body { margin: 0; padding: 0; font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background: #0d0f0e; }
        .container { max-width: 620px; margin: 40px auto; background: #1a1c1a; border-radius: 12px; overflow: hidden; border: 1px solid #2e302e; }
        .header { background: #111211; padding: 34px 30px; border-bottom: 2px solid #c29b62; }
        .header h1 { color: #f3efe6; margin: 0; font-size: 22px; }
        .header p { color: #c29b62; margin: 8px 0 0; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; }
        .content { padding: 34px 30px; color: #d1cfc7; line-height: 1.75; font-size: 15px; }
        .body { white-space: pre-line; color: #f3efe6; }
        .footer { padding: 24px; text-align: center; background: #111211; color: #7a7870; font-size: 12px; }
        a { color: #c29b62; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Réponse à votre demande de devis</h1>
            <p>JSG Crafters · From idea to code.</p>
        </div>
        <div class="content">
            <p>Bonjour {{ $quote->name }},</p>
            <div class="body">{{ $mailBody }}</div>
            <p style="margin-top:28px">Bien cordialement,<br><strong>Gbènakpon Sèkloka Joseph OKE</strong><br>Créateur de JSG Crafters Solutions</p>
        </div>
        <div class="footer">
            Demande #{{ $quote->id }} · {{ $quote->service }}<br>
            Cet e-mail répond à votre demande envoyée depuis le portfolio.
        </div>
    </div>
</body>
</html>
