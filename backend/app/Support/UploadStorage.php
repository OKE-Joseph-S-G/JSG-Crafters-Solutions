<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

class UploadStorage
{
    /**
     * Store an uploaded file on a disk.
     *
     * PHP's realpath() can return false for files created in the system temp
     * directory on some Windows setups. Laravel's store() relies on it, so we
     * read the uploaded file through a stream instead and let the filesystem
     * adapter write it to the destination.
     */
    public static function store(UploadedFile $file, string $directory, string $disk = 'public'): string
    {
        $directory = trim($directory, '/');
        $path = $directory === '' ? $file->hashName() : $directory.'/'.$file->hashName();

        $source = $file->getRealPath();

        if (! is_string($source) || $source === '' || ! is_readable($source)) {
            $source = $file->getPathname();
        }

        $stream = @fopen($source, 'r');

        if (! is_resource($stream)) {
            throw new RuntimeException('Impossible de lire le fichier envoyé.');
        }

        try {
            $stored = Storage::disk($disk)->put($path, $stream);
        } finally {
            if (is_resource($stream)) {
                fclose($stream);
            }
        }

        if (! $stored) {
            throw new RuntimeException('L’enregistrement du fichier a échoué.');
        }

        return $path;
    }
}
