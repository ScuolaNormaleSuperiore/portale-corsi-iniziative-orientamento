<?php

namespace App\Http\Controllers;

use App\Models\Avviso;
use App\Models\CategoriaIniziativa;
use App\Models\Classe;
use App\Models\Copertina;
use App\Models\Corso;
use App\Models\Evento;
use App\Models\Impostazioni;
use App\Models\Iniziativa;
use App\Models\MateriaOrientamento;
use App\Models\News;
use App\Models\Pagina;
use App\Models\PaginaInfo;
use App\Models\PaginaLaNormale;
use App\Models\PaginaOrientamento;
use App\Models\SezioneLayout;
use App\Models\StudenteOrientamento;
use App\Models\Video;
use App\Providers\RouteServiceProvider;
use Carbon\Carbon;
use Igaster\LaravelTheme\Facades\Theme;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\View;
use willvincent\Feeds\Facades\FeedsFacade;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class FEController extends Controller
{
    private const VIDEO_SHOWCASE_LIMIT = 4;
    /**
     * Create a new controller instance.
     *
     * @return void
     */
    public function __construct()
    {
        Theme::set('sns');
    }

    protected function getFeeds()
    {

        $url = Config::get('feeds.url');
//        Log::info("URL:");
//        Log::info($url);
        $f = FeedsFacade::make($url, 3, true);
        //        $data = array(
        //            'title'     => $feed->get_title(),
        //            'permalink' => $feed->get_permalink(),
        //            'items'     => $feed->get_items(),
        //        );

        //        echo count($f->get_items()) . "<br/>";

//        Log:info("MURL::");Log::info($f->multifeed_url);
//
//
//        Log::info("ERROR:::");
//        Log::info($f->error());

        $response = Arr::get(Arr::get(Arr::get($f->data, 'child', []), "", []), 'response', []);
        $items    = Arr::get(Arr::get(Arr::get(Arr::get($response, 0, []), "child", []), "", []), 'item', []);

        $news = [];

        foreach ($items as $item) {
            $itemData = Arr::get(Arr::get($item, 'child', []), "", []);

            $singleNews = [];

            $singleNews['title'] = html_entity_decode(Arr::get(Arr::get(Arr::get($itemData, 'title', []), 0, []), 'data'));
            $singleNews['link']  = Arr::get(Arr::get(Arr::get($itemData, 'link', []), 0, []), 'data');
            $singleNews['date']  = Carbon::parse(Arr::get(Arr::get(Arr::get($itemData, 'pubDate', []), 0, []), 'data'))->toDateTimeString();
            $singleNews['media'] = Arr::get(Arr::get(Arr::get($itemData, 'media', []), 0, []), 'data');

            $news[] = $singleNews;
            if (count($news) >= 3) {
                break;
            }
        }

        return $news;
    }

    /**
     * Show the application dashboard.
     *
     * @return \Illuminate\Contracts\Support\Renderable
     */
    public function index()
    {
        $pagine = PaginaOrientamento::where('attivo', 1)
            ->where('homepage', 1)
            ->orderBy('ordine', 'ASC')
            //Rimuovo il limit
            //->limit(6)
            ->get();

        $impostazioni = Impostazioni::current();

        $news = $impostazioni->news_attive
            ? News::where('attivo', 1)
                ->whereNotNull('evidenza')
                ->orderBy('evidenza', 'ASC')
                ->limit(4)
                ->get()
            : collect();

        $homeIniziative = $this->getHomeIniziativeData();

        $feeds = $this->getFeeds();

        $avvisi = Avviso::where('attivo', 1)->get();

        $newsBasse = $news->where('evidenza', '>', 1)->all();

        $eventi = $impostazioni->eventi_attivi
            ? Evento::where('attivo', 1)
                ->whereIn('evidenza', [1, 2, 3])
                ->orderBy('evidenza', 'ASC')
                ->get()
            : collect();
        $eventoSpeciale = $impostazioni->eventi_attivi
            ? Evento::where('attivo', 1)
                ->where('evidenza', 9)
                ->first()
            : null;

        $videoShowcase = $this->getHomepageVideoShowcase();
        $videoFeatured = $videoShowcase['featured'];
        $videoPreviews = $videoShowcase['previews'];

        $copertina = Copertina::with('fotos')->find(1);

        $paginaLaNormale = PaginaLaNormale::with(['fotos', 'statistiche'])->find(1);

        $tutorAttivi = StudenteOrientamento::where('attivo', 1)->count();

        return view('index', compact(
            'pagine',
            'newsBasse',
            'eventi',
            'eventoSpeciale',
            'avvisi',
            'videoFeatured',
            'videoPreviews',
            'feeds',
            'copertina',
            'homeIniziative',
            'impostazioni',
            'paginaLaNormale',
            'tutorAttivi'
        ));
    }

    protected function getHomeIniziativeData(): array
    {
        $with = [
            'categorie',
            'corsi' => fn ($q) => $q->where('attivo', 1)->with('fotos'),
        ];

        $iniziative = Iniziativa::with($with)
            ->where('attivo', 1)
            ->orderBy('data_chiusura', 'ASC')
            ->orderBy('titolo', 'ASC')
            ->get();

        $categorie = CategoriaIniziativa::orderBy('nome')->get();
        $conteggiCategorie = $categorie->mapWithKeys(
            fn ($categoria) => [
                $categoria->id => $iniziative
                    ->filter(fn ($item) => $item->categorie->contains('id', $categoria->id))
                    ->count(),
            ]
        );

        return [
            'iniziative' => $iniziative,
            'categorie' => $categorie,
            'conteggiCategorie' => $conteggiCategorie,
            'conteggioTotale' => $iniziative->count(),
        ];
    }

    public function paginaOrientamento(Request $request, PaginaOrientamento $pagina)
    {

        $navleft     = [
            'sezioni'  => $pagina->sezioni,
            'allegati' => $pagina->attachments,
        ];
        $breadcrumbs = [
            'Home'             => '/',
            'Orientamento'     => '/orientamento',
            $pagina->titolo_it => '#',
        ];
        $headTitle = $pagina->titolo_it;
        return view('pagina-orientamento', compact('pagina', 'navleft', 'breadcrumbs','headTitle'));
    }

    public function paginaLaNormale(Request $request)
    {

        $paginaLaNormale = PaginaLaNormale::find(1);

//        $navleft     = [
//            'sezioni'  => $pagina->sezioni,
//            'allegati' => $pagina->attachments,
//        ];
        $breadcrumbs = [
            'Home'             => '/',
            $paginaLaNormale->titolo_it => '#',
        ];
        $headTitle = $paginaLaNormale->titolo_it;
        return view('pagina-la-normale', compact('paginaLaNormale',  'breadcrumbs','headTitle'));
    }

    public function pagina(Request $request, Pagina $pagina)
    {

        $navleft     = [
            'sezioni'  => $pagina->sezioni,
            'allegati' => $pagina->attachments,
        ];
        $breadcrumbs = [
            'Home'             => '/',
            $pagina->titolo_it => '#',
        ];
        $headTitle = $pagina->titolo_it;
        return view('pagina', compact('pagina', 'navleft', 'breadcrumbs','headTitle'));
    }

    public function sportelloStudenti(Request $request)
    {

        $descrizione = SezioneLayout::where('codice', 'sportello-studenti-intro')->firstOrNew();
        $paginaLaNormale = PaginaLaNormale::with('aree')->find(1);
        $areeByTitle = $paginaLaNormale?->aree->keyBy('titolo_it') ?? collect();

        $classiCards = [];
        $studentiTotali = StudenteOrientamento::where('attivo', 1)->count();
        if ($studentiTotali > 0) {
            foreach (Classe::orderBy('nome_it')->get() as $classe) {
                $tutorCount = StudenteOrientamento::where('attivo', 1)
                    ->whereHas('materia', fn ($q) => $q->where('classe_id', $classe->id))
                    ->count();

                $classiCards[] = [
                    'title' => $classe->nome_it,
                    'text' => $areeByTitle->get($classe->nome_it)?->testo_it,
                    'url' => '/sportello-studenti/' . $classe->slug_it,
                    'tutors' => $tutorCount,
                ];
            }
        }

        $chatConfig = $this->getChatConfig();

        $breadcrumbs = [
            'Home'                             => '/',
            'Sportello da studente a studente' => '#',
        ];
        $headTitle = 'Sportello da studente a studente';

        return view('sportello-studenti', compact('descrizione', 'classiCards', 'breadcrumbs', 'headTitle', 'chatConfig'));
    }

    public function orientamento(Request $request)
    {

        $descrizione = SezioneLayout::where('codice', 'orientamento-intro')->firstOrNew();
        $pagine      = PaginaOrientamento::where('attivo', 1)->orderBy('ordine', 'ASC')->orderBy('titolo_it', 'ASC')->get();
        $breadcrumbs = [
            'Home'         => '/',
            'Orientamento' => '#',
        ];
        $headTitle = 'Orientamento';
        return view('orientamento', compact('descrizione', 'pagine', 'breadcrumbs','headTitle'));
    }

    public function infoCorsi(Request $request, PaginaInfo $pagina = null)
    {

        $iniziative  = Iniziativa::with('corsi')
            ->where('attivo', 1)
            ->whereDate('data_apertura', '<=', date('Y-m-d'))
            ->whereDate('data_chiusura', '>=', date('Y-m-d'))
            ->orderBy('data_apertura', 'ASC')
            ->get();
        $descrizione = SezioneLayout::where('codice', 'info-corsi-intro')->firstOrNew();
        $pagine      = PaginaInfo::where('attivo', 1)->orderBy('ordine', 'ASC')->orderBy('titolo_it', 'ASC')->get();

        $navleft = [];
        if ($pagina) {
            $navleft = [
                'sezioni'  => $pagina->sezioni,
                'allegati' => $pagina->attachments,
            ];
        }
        $navleftInfo = [
            'pagine' => $pagine->pluck('slug_it', 'id')->all(),
        ];
        $breadcrumbs = [
            'Home'       => '/',
            'Info corsi' => '#',
        ];
        $headTitle = "Info corsi";

        return view('info-corsi', compact('descrizione', 'navleftInfo', 'pagine', 'breadcrumbs', 'pagina', 'navleft', 'iniziative','headTitle'));
    }

    public function infoCorso(Request $request, Corso $corso)
    {
        $corso->load([
            'fotos',
            'attachments',
            'provincia',
            'iniziativa' => fn ($q) => $q->with(['categorie', 'corsi']),
        ]);

        $iniziativa = $corso->iniziativa;

        $navleft = [
            'allegati' => $corso->attachments,
        ];

        $breadcrumbs = ['Home' => '/'];
        if ($iniziativa) {
            $breadcrumbs[$iniziativa->titolo] = route('dettaglio-iniziativa', $iniziativa);
        } else {
            $breadcrumbs['Info corsi'] = '/info-corsi';
        }
        $breadcrumbs[$corso->titolo] = '#';

        $headTitle = $corso->titolo;

        return view('info-corso', compact('breadcrumbs', 'corso', 'iniziativa', 'navleft', 'headTitle'));
    }

    public function sportelloStudentiClasse(Request $request, Classe $classe)
    {
        $query = trim((string) $request->input('q', ''));

        $studentiQuery = StudenteOrientamento::with(['materia', 'fotos'])
            ->whereHas('materia', function ($q) use ($classe) {
                return $q->where('classe_id', $classe->id);
            })
            ->where('attivo', 1);

        if ($query !== '') {
            $studentiQuery->where(function ($builder) use ($query) {
                $builder->where('nome', 'like', '%' . $query . '%')
                    ->orWhere('cognome', 'like', '%' . $query . '%')
                    ->orWhereHas('materia', fn ($q) => $q->where('nome_it', 'like', '%' . $query . '%'));
            });
        }

        $studenti = $studentiQuery
            ->orderBy('cognome')
            ->orderBy('nome')
            ->get();

        $paginaLaNormale = PaginaLaNormale::with('aree')->find(1);
        $areaDescription = $paginaLaNormale?->aree->firstWhere('titolo_it', $classe->nome_it)?->testo_it;
        $tutorsLead = 'Contatta liberamente una studentessa o uno studente disponibile: ti risponderà via email o potrà fissare un appuntamento online per parlare a voce. Nessuna prenotazione obbligatoria.';
        $pageLead = trim(($areaDescription ? $areaDescription . ' ' : '') . $tutorsLead);

        $breadcrumbs = [
            'Home'                             => '/',
            'Sportello da studente a studente' => '/sportello-studenti',
            'Tutor ' . $classe->nome_it => '/sportello-studenti/' . $classe->id,
        ];
        $headTitle = 'Tutor ' . $classe->nome_it . ' - Sportello da studente a studente';

        return view('sportello-studenti-classe', compact(
            'studenti',
            'classe',
            'query',
            'pageLead',
            'breadcrumbs',
            'headTitle'
        ));
    }


    protected function getArchivioItems(Request $request, $filter, $className)
    {

        $items = $className::where('attivo', 1);


        switch ($className) {
            case Video::class:
                $items->with(['categoria', 'fotos'])->orderBy('titolo_it', 'ASC');
                if ($filter) {
                    $items->where(function ($q) use ($filter) {
                        return $q->where('titolo_it', 'LIKE', '%' . $filter . '%')
                            ->orWhere('descrizione_it', 'LIKE', '%' . $filter . '%');
                    });
                }
                $categoriaSelected = intval($request->get('categoria') ?: $request->get('video-categoria'));
                if ($categoriaSelected > 0) {
                    $items->where('materia_id', $categoriaSelected);
                }
                break;
            case Evento::class:
                $items->with('fotos')->orderBy('data', 'ASC')->orderBy('titolo_it', 'ASC');

                $mese = $request->get('mese');
                if ($mese && preg_match('/^\d{4}-\d{2}$/', $mese)) {
                    [$year, $month] = explode('-', $mese);
                    $items->whereYear('data', $year)->whereMonth('data', $month);
                }

                $periodo = $request->get('periodo', 'tutti');
                if ($periodo === 'futuri') {
                    $items->where('data', '>=', Carbon::today()->toDateString());
                }
                break;
            default:
                $items = $items->orderBy('data', 'DESC');
                if ($filter) {
                    $items->where(function ($q) use ($filter) {
                        return $q->where('titolo_it', 'LIKE', '%' . $filter . '%')
                            ->orWhere('sottotitolo_it', 'LIKE', '%' . $filter . '%');
                    });
                }
                break;
        }

        $items = $items->paginate(Config::get('sns.per-page'))->withQueryString();

        return $items;
    }

    public
    function archivioNews(
        Request $request,
    ) {

        $filter = $request->get('filter');

        $items = $this->getArchivioItems($request, $filter, News::class);

        $breadcrumbs = [
            'Home'    => '/',
            'Notizie' => '#',
        ];
        $headTitle = "Notizie";
        return view('archivio-news', compact('items', 'filter', 'breadcrumbs','headTitle'));
    }

    protected function getEventiMesiConEventi(): array
    {
        $mesi = Evento::where('attivo', 1)
            ->whereNotNull('data')
            ->selectRaw("DATE_FORMAT(data, '%Y-%m') as mese")
            ->distinct()
            ->orderBy('mese')
            ->pluck('mese');

        $options = ['' => 'Tutti i mesi'];
        foreach ($mesi as $mese) {
            $date = Carbon::createFromFormat('Y-m', $mese)->locale('it_IT');
            $options[$mese] = ucfirst($date->translatedFormat('F Y'));
        }

        return $options;
    }

    public function archivioIniziative(Request $request)
    {
        $descrizione = SezioneLayout::where('codice', 'info-corsi-intro')->firstOrNew();
        $query = trim((string) $request->get('q', ''));
        $categoriaSelected = (int) $request->get('categoria', 0);
        $ordine = $request->get('ordine', 'data_chiusura');

        $itemsQuery = Iniziativa::with([
            'categorie',
            'corsi' => fn ($q) => $q->where('attivo', 1)->with('fotos'),
        ])->where('attivo', 1);

        if ($query !== '') {
            $itemsQuery->where(function ($builder) use ($query) {
                $builder->where('titolo', 'like', '%' . $query . '%')
                    ->orWhere('descrizione', 'like', '%' . $query . '%');
            });
        }

        if ($categoriaSelected > 0) {
            $itemsQuery->whereHas('categorie', fn ($q) => $q->where('categorie_iniziative.id', $categoriaSelected));
        }

        if ($ordine === 'titolo') {
            $itemsQuery->orderBy('titolo', 'ASC');
        } else {
            $itemsQuery->orderBy('data_chiusura', 'ASC')->orderBy('titolo', 'ASC');
        }

        $items = $itemsQuery->paginate(Config::get('sns.per-page'))->withQueryString();

        $categorie = CategoriaIniziativa::orderBy('nome')->pluck('nome', 'id');

        $breadcrumbs = [
            'Home'      => '/',
            'Attività'  => '#',
        ];
        $headTitle = 'Attività di orientamento';
        $pageLead = null;

        return view('archivio-iniziative', compact(
            'items',
            'query',
            'categoriaSelected',
            'ordine',
            'categorie',
            'descrizione',
            'breadcrumbs',
            'headTitle',
            'pageLead'
        ));
    }

    public function dettaglioIniziativa(Request $request, Iniziativa $iniziativa)
    {
        if (!$iniziativa->attivo) {
            return redirect(RouteServiceProvider::HOME);
        }

        $iniziativa->load([
            'categorie',
            'corsi' => fn ($q) => $q->where('attivo', 1)
                ->orderBy('data_inizio')
                ->with(['fotos', 'attachments', 'provincia']),
        ]);

        $iniziativeCorrelate = $this->getIniziativeCorrelate($iniziativa);

        $breadcrumbs = [
            'Home'                      => '/',
            'Attività di orientamento'  => '/archivio-iniziative',
            $iniziativa->titolo        => '#',
        ];
        $headTitle = $iniziativa->titolo;
        $pageLead = null;

        return view('dettaglio-iniziativa', compact('iniziativa', 'iniziativeCorrelate', 'breadcrumbs', 'headTitle', 'pageLead'));
    }

    protected function getIniziativeCorrelate(Iniziativa $iniziativa, int $limit = 3)
    {
        $categoryIds = $iniziativa->categorie->pluck('id')->filter()->values();

        if ($categoryIds->isEmpty()) {
            return collect();
        }

        return Iniziativa::query()
            ->where('attivo', 1)
            ->where('id', '!=', $iniziativa->getKey())
            ->whereHas('categorie', fn ($q) => $q->whereIn('categorie_iniziative.id', $categoryIds))
            ->with([
                'categorie',
                'corsi' => fn ($q) => $q->where('attivo', 1)->with('fotos'),
            ])
            ->withCount([
                'categorie as categorie_match_count' => fn ($q) => $q->whereIn('categorie_iniziative.id', $categoryIds),
            ])
            ->orderByDesc('categorie_match_count')
            ->orderByDesc('data_apertura')
            ->limit($limit)
            ->get();
    }

    public
    function archivioEventi(
        Request $request,
    ) {

        $meseSelected = $request->get('mese', '');
        $periodoSelected = $request->get('periodo', 'tutti');

        $items = $this->getArchivioItems($request, null, Evento::class);
        $mesi = $this->getEventiMesiConEventi();

        $breadcrumbs = [
            'Home'   => '/',
            'Eventi' => '#',
        ];
        $headTitle = 'Eventi in calendario';
        $pageLead = 'Appuntamenti aperti al pubblico, open day e incontri organizzati dalla Scuola Normale.';

        return view('archivio-eventi', compact(
            'items',
            'breadcrumbs',
            'headTitle',
            'pageLead',
            'mesi',
            'meseSelected',
            'periodoSelected'
        ));
    }


    public
    function archivioVideo(
        Request $request,
    ) {

        $descrizione = SezioneLayout::where('codice', 'video-intro')->firstOrNew();

        $filter = $request->get('q') ?: $request->get('filter');
        $categoriaSelected = $request->get('categoria') ?: $request->get('video-categoria');

        $videoShowcase = $this->getHomepageVideoShowcase();
        $featured = $videoShowcase['featured'];
        $previews = $videoShowcase['previews'];

        $items = $this->getArchivioItems($request, $filter, Video::class);

        $categorie = (new MateriaOrientamento())->getForSelectList();

        $breadcrumbs = [
            'Home'  => '/',
            'Video' => '#',
        ];
        $headTitle = 'Video';
        $pageLead = strip_tags($descrizione->testo_it ?? '')
            ?: 'Scopri la Scuola Normale Superiore attraverso incontri, racconti e approfondimenti: guarda i video e trova i contenuti che ti interessano.';

        return view('archivio-video', compact(
            'items',
            'filter',
            'descrizione',
            'breadcrumbs',
            'categoriaSelected',
            'categorie',
            'headTitle',
            'pageLead',
            'featured',
            'previews'
        ));
    }

    public
    function dettaglioNews(
        Request $request,
        News $notizia,
    ) {

        $navleft     = [
            'sezioni'   => $notizia->sezioni,
            'data_news' => $notizia->data,
            'allegati'  => $notizia->attachments,
        ];
        $breadcrumbs = [
            'Home'              => '/',
            'Notizie'           => '/archivio-news',
            $notizia->titolo_it => '#',
        ];
        return view('dettaglio-news', compact('notizia', 'navleft', 'breadcrumbs'));
    }

    public
    function dettaglioEvento(
        Request $request,
        Evento $evento,
    ) {

        $evento->load(['sezioni', 'fotos', 'attachments']);

        $breadcrumbs = [
            'Home'             => '/',
            'Eventi'           => '/archivio-eventi',
            $evento->titolo_it => '#',
        ];
        $headTitle = $evento->titolo_it;

        return view('dettaglio-evento', compact('evento', 'breadcrumbs', 'headTitle'));
    }

    public function newsletter(Request $request)
    {
        $breadcrumbs = [
            'Home'       => '/',
            'Newsletter' => '#',
        ];
        $headTitle    = 'Newsletter';
        $pageTitle    = 'Resta aggiornato sulle nostre attività';
        $pageLead     = 'Iscriviti alla newsletter per ricevere in anteprima informazioni su candidature, eventi e novità.';
        $prefillEmail = trim((string) $request->get('email', ''));

        return view('newsletter', compact('breadcrumbs', 'headTitle', 'pageTitle', 'pageLead', 'prefillEmail'));
    }

    public
    function scuolaRichiestaCortesia(
        Request $request,
    ) {
        return view('cortesia-scuola-richiesta');
    }

    public function chat()
    {
        // Don't touch this ...
        try {
            $chatManifest     = file_get_contents(public_path('chat/manifest.json'));
            $chatManifestJSON = json_decode($chatManifest, true);
            $JSAssets         = $chatManifestJSON['entries']['index']['initial']['js'] ?? [];
            $CSSAssets        = $chatManifestJSON['entries']['index']['initial']['css'] ?? [];
        } catch (\Throwable $th) {
            $JSAssets  = [];
            $CSSAssets = [];
        }
        // ...to this
        $userAvatar             = '';
        $faqs = [
            'title' => 'Qualche argomento di cui posso parlarti:',
            'questions' => [
                [
                    'heading' => 'Domande studenti',
                    'items' => [
                        ['title' => 'Cosa sono i corsi di orientamento della Scuola Normale Superiore?'],
                        ['title' => 'Quali sono gli obiettivi principali dei corsi di orientamento?'],
                        ['title' => 'Quali sono le tematiche principali trattate nei corsi di orientamento?'],
                        ['title' => 'I corsi di orientamento sono incentrati su materie specifiche o sono interdisciplinari?'],
                        ['title' => 'I corsi di orientamento sono incentrati su materie insegnate alla Normale?'],
                        ['title' => 'Quando si svolgono i corsi di orientamento?'],
                        ['title' => 'Quali sono i criteri di selezione ai corsi di orientamento?'],
                        ['title' => 'La Scuola offre vitto e alloggio per chi partecipa ai corsi?'],
                        ['title' => 'Che differenza c’è tra \'Settimane orientamento\' e \'Scuola Orientamento\'?'],
                    ],
                ],
                [
                    'heading' => 'Domande genitori',
                    'items' => [
                        ['title' => 'Cosa sono i corsi di orientamento organizzati dalla Scuola Normale Superiore?'],
                        ['title' => 'Quali sono gli obiettivi principali di questi corsi di orientamento?'],
                        ['title' => 'A chi sono rivolti i corsi di orientamento?'],
                        ['title' => 'Quanti studenti partecipano ogni anno ai corsi di orientamento?'],
                        ['title' => 'Quali sono i temi principali trattati durante i corsi di orientamento?'],
                        ['title' => 'Se mio figlio viene scelto, quanto impegno richiedono questi corsi di orientamento?'],
                        ['title' => 'È necessario avere conoscenze o competenze specifiche per partecipare ai corsi di orientamento?'],
                        ['title' => 'Il corso di orientamento è adatto anche a chi viene da piccole scuole o paesi?'],
                        ['title' => 'Mio figlio non è mai stato fuori casa da solo. Sarebbe seguito e accompagnato durante i corsi di orientamento?'],
                        ['title' => 'Quali sono i criteri di selezione ai corsi di orientamento per gli studenti?'],
                        ['title' => 'Come si invia la candidatura ai corsi di orientamento e quali documenti sono necessari?'],
                        ['title' => 'Entro quando bisogna presentare la domanda di iscrizione ai corsi di orientamento?'],
                        ['title' => 'Posso presentare la domanda ai corsi di orientamento per conto di mio figlio/figlia?'],
                        ['title' => 'I corsi trattano argomenti specifici delle discipline scientifiche, umanistiche o entrambi?'],
                        ['title' => 'Chi sono i docenti che tengono le lezioni dei corsi di orientamento? Si tratta di professori della Scuola Normale o di esperti esterni?'],
                        ['title' => 'Come posso contattare la Scuola Normale per ricevere ulteriori dettagli o chiarimenti sui corsi di orientamento?'],
                    ],
                ],
            ],
        ];
        $questionsTitle = 'Prova a farmi queste domande...';
        $pageTitle              = 'Parla con noi';
        $chatTitle = 'Chiedi al nostro chatbot!';
        $info = [
            'items' => [
                [
                    'bsIcon' => 'info-circle',
                    'title' => 'Parla con noi',
                    'text' => 'Se preferite interagire con un operatore o operatrice o avete esigenze specifiche, vi invitiamo a contattarci direttamente ai seguenti recapiti, durante gli orari di ufficio:',
                ],
                [
                    'bsIcon' => 'clock',
                    'title' => 'Orari ufficio',
                    'list' => [
                        [
                            'key' => 'Lunedì - Venerdì:',
                            'value' => '09:30 - 12:30',
                        ],
                        [
                            'key' => 'Lunedì, Martedì, Mercoledì, Giovedì:',
                            'value' => '14:30 - 16:30',
                        ],
                    ],
                ],
                [
                    'bsIcon' => 'ear',
                    'title' => 'Scrivi o chiama',
                    'list' => [
                        [
                            'key' => 'Email:',
                            'value' => 'orientamento@sns.it',
                            'valueType' => 'email',
                        ],
                        [
                            'key' => 'Telefono:',
                            'value' => '+39 050 50 9307 / 9670 / 9057 / 9493',
                        ],
                        [
                            'key' => 'Cellulare:',
                            'value' => '+39 331 6990724 / +39 347 1092201',
                        ],
                    ],
                    'text' => 'Siamo a vostra disposizione per qualsiasi ulteriore informazione! Vi auguriamo una piacevole esperienza di consultazione e un buon percorso di orientamento presso la Scuola Normale Superiore.',
                ],
            ],
        ];
        $firstAnswer = 'Ciao e benvenuti e benvenute nel chatbot informativo dei Corsi di Orientamento della Scuola Normale Superiore! Sono qui per darti una mano con tutte le informazioni di cui hai bisogno per orientarti nelle tue scelte di studio. Fai pure le tue domande, e cercherò di risponderti in modo veloce e chiaro.';

        return view('sns.chat', [
            'assets'                 => [
                'js'  => $JSAssets,
                'css' => $CSSAssets,
            ],
            'userAvatar'             => $userAvatar,
            'faqs'              => collect($faqs),
            'pageTitle'              => $pageTitle,
            'firstAnswer'            => $firstAnswer,
            'questionsTitle'         => $questionsTitle,
            'info'                   => collect($info),
            'chatTitle'              => $chatTitle,
            'headTitle'              => "Parla con noi",
        ]);
    }

    /** @return array{featured: ?\App\Models\Video, previews: \Illuminate\Support\Collection} */
    private function getHomepageVideoShowcase(): array
    {
        $showcaseVideos = Video::with(['categoria', 'fotos'])
            ->where('attivo', 1)
            ->where('homepage', 1)
            ->orderBy('ordine', 'ASC')
            ->limit(self::VIDEO_SHOWCASE_LIMIT)
            ->get();

        return [
            'featured' => $showcaseVideos->first(),
            'previews' => $showcaseVideos->slice(1, self::VIDEO_SHOWCASE_LIMIT - 1)->values(),
        ];
    }

    private function getChatConfig() {
        $firstAnswer = 'Ciao e benvenuto/a nel servizio informativo dei Corsi di Orientamento della Scuola Normale Superiore. Come posso aiutarti?';
        try {
            $chatManifest     = file_get_contents(public_path('chat/manifest.json'));
            $chatManifestJSON = json_decode($chatManifest, true);
            $JSAssets         = $chatManifestJSON['entries']['index']['initial']['js'] ?? [];
            $CSSAssets        = $chatManifestJSON['entries']['index']['initial']['css'] ?? [];
        } catch (\Throwable $th) {
            $JSAssets  = [];
            $CSSAssets = [];
        }

        return [
            'firstAnswer' => $firstAnswer,
            'assets' => [
                'js' => $JSAssets,
                'css' => $CSSAssets,
            ]
        ];
    }
}
