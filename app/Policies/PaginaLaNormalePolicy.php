<?php

namespace App\Policies;

use App\Models\PaginaLaNormale;
use App\Models\User;
use Gecche\PolicyBuilder\Facades\PolicyBuilder;
use Illuminate\Auth\Access\HandlesAuthorization;

class PaginaLaNormalePolicy
{
    use HandlesAuthorization;

    public function view(User $user, PaginaLaNormale $model)
    {
        return $user && $user->can('view pagina_la_normale');
    }

    public function create(User $user)
    {
        return $user && $user->can('create pagina_la_normale');
    }

    public function update(User $user, PaginaLaNormale $model)
    {
        return $user && $user->can('edit pagina_la_normale');
    }

    public function delete(User $user, PaginaLaNormale $model)
    {
        return $user && $user->can('delete pagina_la_normale');
    }

    public function listing(User $user)
    {
        return $user && $user->can('listing pagina_la_normale');
    }

    public function acl(User $user, $builder)
    {
        if ($user && $user->can('view pagina_la_normale')) {
            return PolicyBuilder::all($builder, PaginaLaNormale::class);
        }

        return PolicyBuilder::none($builder, PaginaLaNormale::class);
    }
}
