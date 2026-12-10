<?php
namespace Database\Seeders;

use App\Models\Foto;
use App\Models\Pagina;
use App\Models\UnicoNazione;
use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class EsempioConFotoTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
//        $fotos = Foto::where('mediable_type',Pagina::class)
//            ->get();
//
//        foreach ($fotos as $foto) {
//            $foto->delete();
//        }
        $table = 'unico_nazioni';
        $recordsPath = $table;


        DB::statement('SET FOREIGN_KEY_CHECKS = 0');
        DB::table($table)->truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS = 1');
        //
//        $users = factory(App\User::class, 3)->make();
        // \App\Models\User::factory(10)->create();


        $files = new Filesystem();

        $recordsData = File::get(database_path('data/'.$recordsPath.'.json'));

        Log::info($recordsData);
        $recordsData = json_decode($recordsData,true);

        foreach ($recordsData as $recordData) {
            $file = Arr::pull($recordData,'file');
            if ($file) {
                $recordData["descrizione"] = $files->get(database_path('data/'.$recordsPath.'/'.$file));
            }

            $fotonames = Arr::pull($recordData,'fotos',[]);
            $model = new UnicoNazione($recordData);
            $saved = $model->save();


            if ($saved) {
                $i = 0;
                foreach ($fotonames as $fotoname) {
                    $fotofile = resource_path('documenti/fotoold/'.$recordsPath.'/'.$fotoname);
                    if ($files->exists($fotofile)) {
                        $foto = Foto::create([
                            'ext' => Str::afterLast($fotoname,'.'),
                            'nome' => Str::beforeLast($fotoname,'.'),
                            'ordine' => $i,
                            'mediable_type' => UnicoNazione::class,
                            'mediable_id' => $model->getKey(),
                        ]);
                        $fotoAbsoluteFile = $foto->getResourcePathAttribute();
                        $files->copy($fotofile,storage_path($fotoAbsoluteFile));
                        $i++;
                    }
                }
            }

        }

    }
}
