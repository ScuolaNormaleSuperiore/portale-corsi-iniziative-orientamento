<?php

namespace App\Policies;

use App\Models\Impostazioni;
use App\Models\User;
use Gecche\PolicyBuilder\Facades\PolicyBuilder;
use Illuminate\Auth\Access\HandlesAuthorization;

class ImpostazioniPolicy
{
    use HandlesAuthorization;

    public function view(User $user, Impostazioni $model)
    {
        return $user && $user->can('view impostazioni');
    }

    public function create(User $user)
    {
        return $user && $user->can('create impostazioni');
    }

    public function update(User $user, Impostazioni $model)
    {
        return $user && $user->can('edit impostazioni');
    }

    public function delete(User $user, Impostazioni $model)
    {
        return $user && $user->can('delete impostazioni');
    }

    public function listing(User $user)
    {
        return $user && $user->can('listing impostazioni');
    }

    public function acl(User $user, $builder)
    {
        if ($user && $user->can('view impostazioni')) {
            return PolicyBuilder::all($builder, Impostazioni::class);
        }

        return PolicyBuilder::none($builder, Impostazioni::class);
    }
}
