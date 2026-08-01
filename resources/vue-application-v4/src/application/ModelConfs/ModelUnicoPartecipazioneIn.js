export default () => {
    return {
        hideSearch : true,
        title: 'Partecipazioni interne',
        modelName: 'unico_partecipazione',
        search: {
            modelName: 'unico_partecipazione',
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
            modelName: 'unico_partecipazione',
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
                'tipo',
                'aderente',
                'natura_relazione',
                'quotap',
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
                natura_relazione: {
                    type: 'w-belongsto',
                    labelFields: [
                        'descrizione'
                    ],
                },
                quotap : {
                    type: 'w-text',
                    numberFormat: {
                        options: {
                            style: 'percent',
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        }
                    }
                }
            },
            orderFields: {}

        },

        edit: {
            modelName: 'unico_partecipazione',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'aderito_id',
                'aderente_id',
                'natura_relazione_id',
                'quota',
                // 'gal',
                'tipo',
                'annotazioni',
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'aderito_id': {
                    type: "w-select",
                },
                'aderente_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'unico_partecipazione',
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
                'natura_relazione_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'quota': {
                    type: "w-input",
                    inputType: "number",
                },
                // 'gal': {
                //     type: "w-select",
                //     //domainValues : [],
                //     //domainValuesOrder : [],
                // },
                'tipo': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                }
            }

        },
    }
}
