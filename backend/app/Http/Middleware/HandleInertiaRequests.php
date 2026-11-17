<?php

namespace App\Http\Middleware;

use App\Models\QuoteRequest;
use App\Support\SiteSettings;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user()?->only('id', 'name', 'email', 'is_admin'),
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'site' => function () {
                $site = SiteSettings::all();

                foreach ($site as $key => $value) {
                    if (is_string($value)) {
                        $site[$key] = \App\Support\ContentTranslator::text($value);
                    }
                }

                return $site;
            },
            'locale' => fn () => app()->getLocale(),
            'notifications' => function () use ($request) {
                if (! $request->user()?->is_admin) {
                    return null;
                }

                return [
                    'count' => QuoteRequest::where('status', 'new')->count(),
                    'items' => QuoteRequest::query()
                        ->where('status', 'new')
                        ->latest()
                        ->limit(5)
                        ->get(['id', 'name', 'service', 'status', 'budget', 'created_at']),
                ];
            },
        ];
    }
}
