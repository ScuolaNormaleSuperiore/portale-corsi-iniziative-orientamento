export default () => {
    return {
        modelName: 'unico_nazione',
        search: {
            modelName: 'unico_nazione',
            type: "v-search",
            fields: [
                // 'descrizione',
                // 'codice_stato',

            ],
            fieldsConfig: {
                'descrizione': {
                    type: "w-input",
                },
                'codice_stato': {
                    type: "w-input",
                },

            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'unico_nazione',
            type: "v-list",
            actions: [
                'action-insert',
                'action-edit',
                'action-delete',
                'action-delete-selected',
                'action-export-csv',
                //'action-export-pdf-list',
            ],
            actionsConfig: {},
            fields: [
                'id',
                'descrizione',
                'codice_stato',
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'descrizione': {
                    type: "w-text",
                },
                'codice_stato': {
                    type: "w-text",
                }

            },
            orderFields: {
                'descrizione': 'descrizione',
                'codice_stato': 'codice_stato',

            }

        },

        edit: {
            modelName: 'unico_nazione',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'descrizione',
                'codice_stato',
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'descrizione': {
                    type: "w-input",
                },
                'codice_stato': {
                    type: "w-input",
                },
            },
        }
    }
}
