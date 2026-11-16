export default () => {
    return {
        modelName: 'impostazioni',
        search: {
            type: 'v-search',
            modelName: 'impostazioni',
            fields: [],
            fieldsConfig: {},
            searchType: 'basic',
            searchLabel: false,
        },
        list: {
            type: 'v-list',
            modelName: 'impostazioni',
            actions: ['action-edit'],
            fields: ['news_attive', 'eventi_attivi', 'fascia_partner_attiva'],
            fieldsConfig: {
                news_attive: { type: 'w-swap', modelName: 'impostazioni' },
                eventi_attivi: { type: 'w-swap', modelName: 'impostazioni' },
                fascia_partner_attiva: { type: 'w-swap', modelName: 'impostazioni' },
            },
            orderFields: {},
        },
        edit: {
            type: 'v-edit',
            modelName: 'impostazioni',
            actions: ['action-save', 'action-save-back', 'action-back'],
            fields: [
                'id',
                'brand_titolo',
                'brand_tagline',
                'hero_overlay_opacity',
                'hero_la_normale_overlay_opacity',
                'news_attive',
                'eventi_attivi',
                'fascia_partner_attiva',
                'media_policy_url',
            ],
            fieldsConfig: {
                id: { type: 'w-hidden' },
                news_attive: {
                    type: 'w-radio',
                    label: 'News attive in homepage',
                    help: 'Mostra o nasconde il blocco news nella homepage del portale.',
                    layout: { colClass: 'col-span-12 md:col-span-6' },
                },
                eventi_attivi: {
                    type: 'w-radio',
                    label: 'Eventi attivi in homepage',
                    help: 'Mostra o nasconde il blocco eventi nella homepage del portale.',
                    layout: { colClass: 'col-span-12 md:col-span-6' },
                },
                hero_overlay_opacity: {
                    type: 'w-input',
                    inputType: 'number',
                    label: 'Opacità overlay hero homepage (%)',
                    help: 'Valore 0–100. Valori più bassi rendono l’immagine più visibile. Consigliato: 35–55.',
                    layout: { colClass: 'col-span-12 md:col-span-6' },
                },
                hero_la_normale_overlay_opacity: {
                    type: 'w-input',
                    inputType: 'number',
                    label: 'Opacità overlay hero La Normale (%)',
                    help: 'Valore 0–100 per la pagina La Normale. Consigliato: 45–70 a seconda della foto.',
                    layout: { colClass: 'col-span-12 md:col-span-6' },
                },
                brand_titolo: {
                    type: 'w-input',
                    label: 'Titolo (OrientaMenti)',
                    help: 'Lasciare vuoto per usare il titolo predefinito «OrientaMenti».',
                    layout: { colClass: 'col-span-12 md:col-span-6' },
                },
                brand_tagline: {
                    type: 'w-textarea',
                    label: 'Tagline (Attività di orientamento della Scuola Normale Superiore)',
                    help: 'Lasciare vuoto per la tagline predefinita sotto il titolo.',
                    layout: { colClass: 'col-span-12' },
                },
                fascia_partner_attiva: {
                    type: 'w-radio',
                    label: 'Fascia loghi partner nel footer',
                    help: 'Mostra o nasconde la fascia con i loghi MIUR, NextGen EU, ecc.',
                    layout: { colClass: 'col-span-12 md:col-span-6' },
                },
                media_policy_url: {
                    type: 'w-input',
                    label: 'URL esterno Media Policy',
                    help: 'Se compilato, il link «Media policy» nel footer apre questo URL (sito esterno). Lasciare vuoto per la pagina interna /pagina/media-policy.',
                    layout: { colClass: 'col-span-12 md:col-span-6' },
                },
            },
        },
    };
};