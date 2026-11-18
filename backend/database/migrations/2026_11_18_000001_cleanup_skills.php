<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('skills')->where('name', 'VS Code')->delete();
        DB::table('skills')->where('name', 'C++')->update(['category' => 'Desktop']);
        DB::table('skills')->where('level', 'Amateur')->update(['level' => 'Notions']);
    }

    public function down(): void
    {
        DB::table('skills')->where('level', 'Notions')->update(['level' => 'Amateur']);
        DB::table('skills')->where('name', 'C++')->update(['category' => 'Mobile']);
    }
};
