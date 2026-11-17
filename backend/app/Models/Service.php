<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['name', 'slug', 'icon', 'summary', 'price_from', 'price_to', 'unit', 'features', 'sort', 'is_active'])]
class Service extends Model
{
    protected $appends = ['price_label'];

    protected function casts(): array
    {
        return [
            'features' => 'array',
            'is_active' => 'boolean',
            'price_from' => 'integer',
            'price_to' => 'integer',
        ];
    }

    public function getPriceLabelAttribute(): string
    {
        $format = fn (int $value) => number_format($value, 0, ',', ' ');

        if ($this->price_from && $this->price_to) {
            $label = $format($this->price_from).' – '.$format($this->price_to).' FCFA';
        } elseif ($this->price_from) {
            $label = 'À partir de '.$format($this->price_from).' FCFA';
        } elseif ($this->price_to) {
            $label = "Jusqu'à ".$format($this->price_to).' FCFA';
        } else {
            $label = 'Sur devis';
        }

        return $this->unit ? $label.' / '.$this->unit : $label;
    }
}
