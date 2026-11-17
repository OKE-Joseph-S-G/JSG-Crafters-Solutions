<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;

#[Fillable([
    'title', 'slug', 'category', 'summary', 'description', 'tech', 'github_url', 'demo_url',
    'cover_image', 'problem', 'solution', 'result', 'year', 'is_featured', 'is_published', 'sort',
])]
class Project extends Model
{
    protected $appends = ['cover_url'];

    protected function casts(): array
    {
        return [
            'tech' => 'array',
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
        ];
    }

    public function images(): HasMany
    {
        return $this->hasMany(ProjectImage::class)->orderBy('sort');
    }

    public function coverUrl(): string
    {
        return self::publicUrl($this->cover_image);
    }

    public function getCoverUrlAttribute(): string
    {
        return $this->coverUrl();
    }

    public static function publicUrl(?string $path): string
    {
        if (! $path) {
            return '/images/placeholder-project.svg';
        }

        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://') || str_starts_with($path, '/')) {
            return $path;
        }

        return Storage::url($path);
    }
}
