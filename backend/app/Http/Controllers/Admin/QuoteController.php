<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Mail\QuoteReplyMail;
use App\Models\QuoteReply;
use App\Models\QuoteRequest;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class QuoteController extends Controller
{
    public function index(Request $request): Response
    {
        $quotes = QuoteRequest::query()
            ->when($request->filled('status') && array_key_exists($request->string('status')->toString(), QuoteRequest::STATUSES), function ($query) use ($request) {
                $query->where('status', $request->string('status')->toString());
            })
            ->when($request->filled('q'), function ($query) use ($request) {
                $search = '%'.$request->string('q')->toString().'%';
                $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', $search)
                        ->orWhere('email', 'like', $search)
                        ->orWhere('phone', 'like', $search)
                        ->orWhere('service', 'like', $search);
                });
            })
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Admin/Quotes/Index', [
            'quotes' => $quotes,
            'filters' => [
                'status' => $request->string('status')->toString(),
                'q' => $request->string('q')->toString(),
            ],
            'statuses' => QuoteRequest::STATUSES,
        ]);
    }

    public function show(QuoteRequest $quote): Response
    {
        if ($quote->status === 'new') {
            $quote->update(['status' => 'read']);
        }

        return Inertia::render('Admin/Quotes/Show', [
            'quote' => $quote->load('replies.user'),
            'statuses' => QuoteRequest::STATUSES,
        ]);
    }

    public function updateStatus(Request $request, QuoteRequest $quote): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', 'in:'.implode(',', array_keys(QuoteRequest::STATUSES))],
            'admin_note' => ['nullable', 'string', 'max:5000'],
        ]);

        $quote->update($data);

        return back()->with('success', 'Statut du devis mis à jour.');
    }

    public function reply(Request $request, QuoteRequest $quote): RedirectResponse
    {
        $data = $request->validate([
            'subject' => ['required', 'string', 'max:180'],
            'body' => ['required', 'string', 'min:10', 'max:10000'],
        ]);

        if (! $quote->email) {
            return back()->with('error', "Ce client n'a pas laissé d'adresse e-mail. Contactez-le par téléphone ou WhatsApp.");
        }

        try {
            Mail::to($quote->email)->send(new QuoteReplyMail($quote, $data['subject'], $data['body']));
        } catch (Throwable $exception) {
            report($exception);

            return back()->with('error', "L'e-mail n'a pas pu être envoyé. Vérifiez la configuration SMTP dans le fichier .env.");
        }

        QuoteReply::create([
            'quote_request_id' => $quote->id,
            'user_id' => $request->user()->id,
            'subject' => $data['subject'],
            'body' => $data['body'],
            'sent_at' => now(),
        ]);

        $quote->update(['status' => 'replied', 'replied_at' => now()]);

        return back()->with('success', 'Réponse envoyée au client et archivée dans le devis.');
    }

    public function pdf(QuoteRequest $quote)
    {
        return Pdf::loadView('pdf.quote', ['quote' => $quote])
            ->setPaper('a4')
            ->download('devis-jsg-'.$quote->id.'.pdf');
    }

    public function destroy(QuoteRequest $quote): RedirectResponse
    {
        $quote->delete();

        return redirect()->route('admin.quotes.index')->with('success', 'Demande de devis supprimée.');
    }
}
