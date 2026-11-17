<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <style>
        * { box-sizing: border-box; }
        body { font-family: DejaVu Sans, sans-serif; color: #1a1c1a; font-size: 12px; margin: 0; padding: 34px; }
        .top { display: flex; justify-content: space-between; border-bottom: 3px solid #c29b62; padding-bottom: 18px; }
        .brand { font-size: 22px; font-weight: bold; letter-spacing: 1px; }
        .brand small { display: block; font-size: 10px; color: #77766e; font-weight: normal; letter-spacing: 2px; margin-top: 4px; }
        .meta { text-align: right; font-size: 10px; color: #555; line-height: 1.7; }
        h1 { font-size: 17px; margin: 26px 0 14px; color: #1a1c1a; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
        td { padding: 8px 10px; border-bottom: 1px solid #e2e2dd; vertical-align: top; }
        td.label { width: 32%; color: #77766e; font-size: 10px; text-transform: uppercase; letter-spacing: .8px; }
        .box { border: 1px solid #e2e2dd; background: #faf9f5; padding: 14px; white-space: pre-line; line-height: 1.6; }
        .amount { font-size: 16px; font-weight: bold; color: #9a7439; }
        .note { margin-top: 22px; padding: 12px; background: #f4efe4; border-left: 4px solid #c29b62; font-size: 10px; color: #555; line-height: 1.6; }
        .footer { margin-top: 34px; border-top: 1px solid #e2e2dd; padding-top: 14px; text-align: center; font-size: 9px; color: #888; }
    </style>
</head>
<body>
    <div class="top">
        <div class="brand">
            JSG CRAFTERS
            <small>FROM IDEA TO CODE.</small>
        </div>
        <div class="meta">
            Devis indicatif n° JSG-{{ str_pad((string) $quote->id, 4, '0', STR_PAD_LEFT) }}<br>
            Date : {{ $quote->created_at->format('d/m/Y') }}<br>
            Créé par Gbènakpon Sèkloka Joseph OKE
        </div>
    </div>

    <h1>Demande de devis</h1>

    <table>
        <tr><td class="label">Client</td><td>{{ $quote->name }}</td></tr>
        <tr><td class="label">Téléphone</td><td>{{ $quote->phone }}</td></tr>
        <tr><td class="label">E-mail</td><td>{{ $quote->email ?: 'Non fourni' }}</td></tr>
        <tr><td class="label">Service</td><td>{{ $quote->service }}</td></tr>
        <tr><td class="label">Budget proposé</td><td class="amount">{{ $quote->budget_label }}</td></tr>
        <tr><td class="label">Statut</td><td>{{ $quote->status_label }}</td></tr>
    </table>

    <h1>Description du projet</h1>
    <div class="box">{{ $quote->message }}</div>

    <div class="note">
        Ce document reprend la demande formulée par le client. Il ne constitue pas encore un devis contractuel :
        le tarif final sera confirmé après échange sur le périmètre exact du projet.
    </div>

    <div class="footer">
        JSG Crafters Solutions — marque d'entreprise en cours de création · {{ $quote->phone }}<br>
        gbesekjosoke2006@gmail.com · Cotonou, Bénin
    </div>
</body>
</html>
