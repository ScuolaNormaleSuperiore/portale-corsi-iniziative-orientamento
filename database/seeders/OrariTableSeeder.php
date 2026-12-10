<?php
namespace Database\Seeders;

use App\Enums\OrariTipologie;
use App\Models\Corso;
use App\Models\Iniziativa;
use App\Models\Materia;
use App\Models\Orario;
use App\Models\Settore;
use App\Models\SezioneLayout;
use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

class OrariTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {

        DB::table('orari')->where('id','>',0)->delete();

        $orari = [
          "lun" => [["09:30","12:30"],["14:30","16:30"]],
            "mar" => [["09:30","12:30"],["14:30","16:30"]],
            "mer" => [["09:30","12:30"],["14:30","16:30"]],
            "gio" => [["09:30","12:30"],["14:30","16:30"]],
            "ven" => [["09:30","12:30"]],
            "sab" => [],
            "dom" => [],
        ];

        $giorni = OrariTipologie::getGiorniOptions();
        $id = 1;
        foreach (array_keys($giorni) as $giorno) {

            $orariGiorno = Arr::get($orari,$giorno,[]);
            $orario1 = Arr::get($orariGiorno,0,[]);
            $orario2 = Arr::get($orariGiorno,1,[]);
            $orario = Orario::create([
                "id" => $id,
                "tipo" => OrariTipologie::OPERATORI->value,
                "giorno" => $giorno,
                "orario1_inizio" => Arr::get($orario1,0),
                "orario2_inizio" => Arr::get($orario2,0),
                "orario1_fine" => Arr::get($orario1,1),
                "orario2_fine" => Arr::get($orario2,1),
            ]);

            $id++;
        }


    }
}
