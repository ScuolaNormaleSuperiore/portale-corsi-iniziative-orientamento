export default () => {
    return {
        modelName: 'attachment',
        search: {
            modelName: 'attachment',
            type: "v-search",
            fields: [
                'anagrafica_id',
                'tipo_id',
                'data_fine_validita_da',
                'data_fine_validita_a',
                'data_inizio_validita_da',
                'data_inizio_validita_a',
            ],
            fieldsConfig: {
                'nome': {
                    type: "w-input",
                },
                'tipo_id': {
                    type: "w-select",
                },
                'data_fine_validita_da': {
                    type: "w-input",
                    inputType: 'date',
                },
                'data_fine_validita_a': {
                    type: "w-input",
                    inputType: 'date',
                },
                'data_inizio_validita_da': {
                    type: "w-input",
                    inputType: 'date',
                },
                'data_inizio_validita_a': {
                    type: "w-input",
                    inputType: 'date',
                },
                'anagrafica_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'attachment',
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

            },
            advancedFields: [
                'data_fine_validita_da',
                'data_fine_validita_a',
                'data_inizio_validita_da',
                'data_inizio_validita_a',
            ],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'attachment',
            type: "v-list",
            actions: [
                // 'action-insert',
                // 'action-edit',
                // 'action-delete',
                // 'action-delete-selected',
            ],
            actionsConfig: {},
            fields: [
                'id',
                'resource',
                'anagrafica',
                'tipo',
                //'nome',
                'descrizione',
                'data_fine_validita',
                'data_inizio_validita',
                'rilasciato_da',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                resource: {
                    type: 'w-download',
                    // hideName: true,
                },
                'nome': {
                    type: "w-text",
                },
                'descrizione': {
                    type: "w-text",
                },
                'tipo': {
                    type: "w-custom",
                    ready() {
                        this.value = this.value ? this.value.descrizione : "N.D.";
                    }
                },
                'anagrafica': {
                    type: "w-custom",
                    ready() {
                        this.value = this.value ? this.value.denominazione : "N.D.";
                    }
                },
                'data_fine_validita': {
                    type: "w-date-text",
                },
                'data_inizio_validita': {
                    type: "w-date-text",
                },
                'rilasciato_da': {
                    type: "w-text",
                }


            },
            orderFields: {
                'nome': 'nome',
                'descrizione': 'descrizione',

            }

        },

        edit: {
            modelName: 'attachment',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'nome',
                'descrizione',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'nome': {
                    type: "w-input",
                },
                'descrizione': {
                    type: "w-input",
                },

            }

        },
    }
}
