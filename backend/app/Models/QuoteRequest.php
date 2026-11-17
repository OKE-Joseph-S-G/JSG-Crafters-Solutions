<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable([
    'name', 'phone', 'country', 'locale', 'email', 'service', 'budget', 'message', 'status',
    'admin_note', 'ip', 'user_agent', 'replied_at',
])]
class QuoteRequest extends Model
{
    public const STATUSES = [
        'new' => 'Nouveau',
        'read' => 'Lu',
        'replied' => 'Répondu',
        'archived' => 'Archivé',
    ];

    protected $appends = ['status_label', 'budget_label', 'country_label', 'locale_label'];

    protected function casts(): array
    {
        return [
            'budget' => 'integer',
            'replied_at' => 'datetime',
        ];
    }

    public function replies(): HasMany
    {
        return $this->hasMany(QuoteReply::class)->latest();
    }

    public function statusLabel(): string
    {
        return self::STATUSES[$this->status] ?? $this->status;
    }

    public function getStatusLabelAttribute(): string
    {
        return $this->statusLabel();
    }

    public function budgetLabel(): string
    {
        return $this->budget ? number_format($this->budget, 0, ',', ' ').' FCFA' : 'Non précisé';
    }

    public function getBudgetLabelAttribute(): string
    {
        return $this->budgetLabel();
    }

    public function countryLabel(): string
    {
        return $this->country ? \App\Support\Countries::label($this->country) : 'Non précisé';
    }

    public function getCountryLabelAttribute(): string
    {
        return $this->countryLabel();
    }

    public function localeLabel(): string
    {
        return $this->locale === 'en' ? 'English' : 'Français';
    }

    public function getLocaleLabelAttribute(): string
    {
        return $this->localeLabel();
    }
}
