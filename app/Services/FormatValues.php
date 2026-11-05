<?php namespace App\Services;

class FormatValues extends \Gecche\Cupparis\App\Services\FormatValues
{

    public static function filesize($path)
    {
        $size = filesize($path);
        $units = array( 'B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB');
        $power = $size > 0 ? floor(log($size, 1024)) : 0;
        return number_format($size / pow(1024, $power), 2, '.', ',') . ' ' . $units[$power];
    }

    public static function cleanRichText(?string $html): string
    {
        if ($html === null || $html === '') {
            return '';
        }

        $html = html_entity_decode($html, ENT_QUOTES | ENT_HTML5, 'UTF-8');
        $html = str_replace("\xc2\xa0", ' ', $html);
        $html = preg_replace('/\x{00A0}/u', ' ', $html) ?? $html;
        $html = preg_replace('/(<p[^>]*>)\s*(?:<br\s*\/?>\s*)*\s*(<\/p>)/iu', '', $html) ?? $html;
        $html = preg_replace('/(<br\s*\/?>\s*){3,}/iu', '<br><br>', $html) ?? $html;

        return trim($html);
    }

    public static function richTextExcerpt(?string $html, ?int $limit = null): string
    {
        if ($html === null || $html === '') {
            return '';
        }

        $text = html_entity_decode(strip_tags($html), ENT_QUOTES | ENT_HTML5, 'UTF-8');
        $text = preg_replace('/\x{00A0}/u', ' ', $text) ?? $text;
        $text = preg_replace('/\s+/u', ' ', $text) ?? $text;
        $text = trim($text);

        if ($limit !== null && mb_strlen($text) > $limit) {
            $text = rtrim(mb_substr($text, 0, $limit - 1)) . '…';
        }

        return $text;
    }

}
