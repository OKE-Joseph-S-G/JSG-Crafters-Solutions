<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <style>
        body { margin: 0; padding: 0; font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background: #0d0f0e; }
        .container { max-width: 650px; margin: 40px auto; background: #1a1c1a; border-radius: 12px; overflow: hidden; border: 1px solid #2e302e; }
        .header { background: #111211; padding: 36px 30px; text-align: center; border-bottom: 2px solid #c29b62; }
        .header h1 { color: #f3efe6; margin: 0; font-size: 26px; }
        .header p { color: #c29b62; margin: 10px 0 0; font-size: 13px; text-transform: uppercase; letter-spacing: 2px; }
        .content { padding: 36px 30px; color: #d1cfc7; line-height: 1.6; }
        .section-title { font-size: 12px; text-transform: uppercase; letter-spacing: 1.5px; color: #9c9a90; border-bottom: 1px solid #2e302e; padding-bottom: 8px; margin: 28px 0 18px; }
        .item { background: #212420; padding: 14px 18px; border-radius: 8px; border-left: 4px solid #c29b62; margin-bottom: 12px; }
        .label { font-size: 11px; color: #9c9a90; text-transform: uppercase; margin-bottom: 4px; }
        .value { font-size: 15px; color: #f3efe6; }
        .message { background: #151710; border: 1px solid #2e302e; padding: 22px; border-radius: 8px; color: #f3efe6; white-space: pre-line; }
        .btn { display: inline-block; padding: 12px 22px; background: #25D366; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 14px; }
        .footer { padding: 24px; text-align: center; background: #111211; color: #7a7870; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Nouvelle demande de devis</h1>
            <p>Portfolio JSG Crafters</p>
        </div>
        <div class="content">
            <div class="section-title">Client</div>
            <div class="item"><div class="label">Nom</div><div class="value">{{ $quote->name }}</div></div>
            <div class="item"><div class="label">Pays identifié</div><div class="value">{{ $quote->country_label }}</div></div>
            <div class="item"><div class="label">Téléphone / WhatsApp</div><div class="value">{{ $quote->phone }}</div></div>
            <div class="item"><div class="label">E-mail</div><div class="value">{{ $quote->email ?: 'Non fourni' }}</div></div>

            <div class="section-title">Besoin</div>
            <div class="item"><div class="label">Service souhaité</div><div class="value">{{ $quote->service }}</div></div>
            <div class="item"><div class="label">Budget proposé</div><div class="value">{{ $quote->budget_label }}</div></div>

            <div class="section-title">Description du projet</div>
            <div class="message">{{ $quote->message }}</div>

            <p style="text-align:center;margin-top:28px">
                <a class="btn" href="https://wa.me/{{ preg_replace('/[^0-9]/', '', $quote->phone) }}">Contacter sur WhatsApp</a>
            </p>
        </div>
        <div class="footer">
            Demande #{{ $quote->id }} reçue le {{ $quote->created_at->format('d/m/Y à H:i') }}.<br>
            Gérez cette demande depuis votre espace admin.
        </div>
    </div>
</body>
</html>
