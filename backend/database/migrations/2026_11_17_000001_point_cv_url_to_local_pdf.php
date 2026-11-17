<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    private const OLD_URL = 'https://oke-joseph-sg-portfolio.netlify.app/cv/';

    private const NEW_URL = '/documents/CV-Joseph-OKE.pdf';

    public function up(): void
    {
        DB::table('settings')
            ->where('key', 'cv_url')
            ->where('value', self::OLD_URL)
            ->update(['value' => self::NEW_URL, 'updated_at' => now()]);
    }

    public function down(): void
    {
        DB::table('settings')
            ->where('key', 'cv_url')
            ->where('value', self::NEW_URL)
            ->update(['value' => self::OLD_URL, 'updated_at' => now()]);
    }
};
