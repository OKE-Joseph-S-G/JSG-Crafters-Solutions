<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['degree', 'school', 'period', 'description', 'sort'])]
class Education extends Model
{
    protected $table = 'educations';
}
