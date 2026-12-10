<?php

namespace App\Models\Relations;

trait PaginaLaNormaleRelations
{
    public function statistiche()
    {
        return $this->hasMany('App\Models\PaginaLaNormaleStatistica', 'pagina_la_normale_id')
            ->orderBy('ordine')
            ->orderBy('id');
    }

    public function aree()
    {
        return $this->hasMany('App\Models\PaginaLaNormaleArea', 'pagina_la_normale_id')
            ->orderBy('ordine')
            ->orderBy('id');
    }

    public function sezioni()
    {
        return $this->hasMany('App\Models\PaginaLaNormaleSezione', 'pagina_la_normale_id')
            ->orderBy('ordine')
            ->orderBy('id');
    }

    public function fotos()
    {
        return $this->morphMany('App\Models\Foto', 'mediable', null, null, null);
    }
}
