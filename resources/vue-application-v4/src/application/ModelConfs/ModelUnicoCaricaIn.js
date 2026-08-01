import cs from "@cupparis-lib";
//import WBelongsto from "@templates/widgets/wBelongsto.vue";

export default () => {
    return {
        title: 'Cariche interne',
        modelName: 'unico_carica',
        search: {
            modelName: 'unico_carica',
            type: "v-search",
            fields: [
                'aderente_id',
                'natura_relazione_id'
            ],
            fieldsConfig: {
                'aderente_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'unico_carica',
                    viewType: 'edit',
                    labelFields: [
                        'denominazione',
                        'id',
                        'codice_fiscale',
                        'partita_iva',
                    ],
                    placeholder: "Digita alcune lettere di una anagrafica...",
                    // layout: {
                    //     colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    // }
                },
                'natura_relazione_id': {
                    type: "w-select",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,
            basicSearch: false,

        },

        list: {
            modelName: 'unico_carica',
            type: "v-list",
            actions: [
                'action-insert',
                'action-edit',
                'action-delete',
                'action-delete-selected',
            ],
            actionsConfig: {},
            headerClass: 'lg:flex-col!',
            fields: [
                'id',
                //'aderito',
                'aderente',
                'natura_relazione',
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                natura_relazione: {
                    type: 'w-belongsto',
                    labelFields: [
                        'descrizione'
                    ],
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



            },
            orderFields: {}

        },

        edit: {
            modelName: 'unico_carica',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            afterDraw() {

                var that = this;

            },
            fields: [
                'id',
                'aderito_id',
                'aderente_id',
                'natura_relazione_id',
                'matricola',
                'data_iscrizione',
                'data_variazione',
                'data_dimissioni',
                'annotazioni',
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'aderito_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'aderente_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'unico_carica',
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
                'natura_relazione_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'data_iscrizione': {
                    type: "w-input",
                    inputType: "date",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    }
                },
                'data_variazione': {
                    type: "w-input",
                    inputType: "date",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    }
                },
                'data_dimissioni': {
                    type: "w-input",
                    inputType: "date",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    }
                },
                'matricola': {
                    type: "w-input",
                },
                'annotazioni': {
                    type: "w-input",
                    layout: {
                        colClass: 'col-span-12',
                    }
                },
            }

        },
    }
}
