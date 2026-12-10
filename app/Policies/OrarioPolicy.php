<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Orario;
use Gecche\PolicyBuilder\Facades\PolicyBuilder;
use Illuminate\Auth\Access\HandlesAuthorization;

class OrarioPolicy
{
    use HandlesAuthorization;

    /**
     * Determine whether the user can view the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Orario  $model
     * @return mixed
     */
    public function view(User $user, Orario $model)
    {
        //
        if ($user && $user->can('view orario')) {
            return true;
        }

        return false;

    }

    /**
     * Determine whether the user can create models.
     *
     * @param  \App\Models\User  $user
     * @return mixed
     */
    public function create(User $user)
    {
        //
        if ($user && $user->can('create orario')) {
            return true;
        }

        return false;
    }

    /**
     * Determine whether the user can update the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Orario  $model
     * @return mixed
     */
    public function update(User $user, Orario $model)
    {
        //
        if ($user && $user->can('edit orario')) {
            return true;
        }

        return false;
    }

    /**
     * Determine whether the user can delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Orario  $model
     * @return mixed
     */
    public function delete(User $user, Orario $model)
    {
        //
        if ($user && $user->can('delete orario')) {
            return true;
        }

        return false;
    }

    /**
     * Determine whether the user can access to the listing of the models.
     *
     * @param  \App\Models\User  $user
     * @return mixed
     */
    public function listing(User $user)
    {
        //
        if ($user && $user->can('listing orario')) {
            return true;
        }

        return false;
    }

    /**
     * Determine whether the user can access to the listing of the models.
     *
     * @param  \App\Models\User  $user
     * @return mixed
     */
    public function acl(User $user, $builder)
    {

        if ($user && $user->can('view orario')) {
            return PolicyBuilder::all($builder,Orario::class);
        }

        return PolicyBuilder::none($builder,Orario::class);

    }
}
