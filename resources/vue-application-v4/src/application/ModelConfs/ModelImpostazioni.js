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
            fields: ['news_attive', 'eventi_attivi'],
            fieldsConfig: {
                news_attive: { type: 'w-swap', modelName: 'impostazioni' },
                eventi_attivi: { type: 'w-swap', modelName: 'impostazioni' },
            },
            orderFields: {},
        },
        edit: {
            type: 'v-edit',
            modelName: 'impostazioni',
            actions: ['action-save', 'action-save-back', 'action-back'],
            fields: ['id', 'news_attive', 'eventi_attivi'],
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
            },
        },
    };
};
