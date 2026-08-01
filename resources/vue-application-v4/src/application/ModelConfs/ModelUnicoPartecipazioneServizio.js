export default () => {
    return {
        modelName: 'unico_partecipazione_servizio',
        search: {
            modelName: 'unico_partecipazione_servizio',
            type: "v-search",
            fields: [

            ],
            fieldsConfig: {
                'quota': {
                    type: "w-input",
                },
                'gal': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,
            basicSearch : false,

        },

        list: {
            modelName: 'unico_partecipazione_servizio',
            type: "v-list",
            actions: [
                'action-insert',
                'action-edit',
                'action-delete',
                'action-delete-selected',
            ],
            actionsConfig: {},
            fields: [
                'id',
                'aderito',
                'aderente',
                'quota',
                'annotazioni',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                aderito: {
                    type: 'w-custom',
                    ready() {
                        this.value = this.modelData.aderito.denominazione;
                    }
                },
                aderente: {
                    type: 'w-custom',
                    ready() {
                        this.value = this.modelData.aderente.denominazione;
                    }
                },
                quota : {
                    type: 'w-text',
                }
            },
            orderFields: {}

        },

        edit: {
            modelName: 'unico_partecipazione_servizio',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'aderito_id',
                'aderente_id',
                'quota',
                'annotazioni',
                // 'gal',
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'aderito_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'unico_partecipazione_servizio',
                    viewType: 'edit',
                    labelFields: [
                        'denominazione',
                        'id',
                        'codice_fiscale',
                        'partita_iva',
                    ],
                    // extraBind: {
                    //     'placeholder': "Digita le iniziali di un comune...",
                    //     'dropdown': true,
                    // },
                    placeholder: "Digita alcune lettere di una anagrafica...",
                },
                'aderente_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'unico_partecipazione_servizio',
                    viewType: 'edit',
                    labelFields: [
                        'denominazione',
                        'id',
                        'codice_fiscale',
                        'partita_iva',
                    ],
                    // extraBind: {
                    //     'placeholder': "Digita le iniziali di un comune...",
                    //     'dropdown': true,
                    // },
                    placeholder: "Digita alcune lettere di una anagrafica...",
                    // layout: {
                    //     colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    // }
                },
                'quota': {
                    type: "w-input",
                    inputType: "number",
                },
                'gal': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
            }

        },
    }
}
