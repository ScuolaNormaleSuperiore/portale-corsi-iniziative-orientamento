export default () => {
    return {
        modelName: 'unico_stato_civile',
        search: {
            modelName: 'unico_stato_civile',
            type: "v-search",
            fields: [],
            fieldsConfig: {
                'codice': {
                    type: "w-input",
                },
                'descrizione': {
                    type: "w-input",
                },

            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'unico_stato_civile',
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
                'codice',
                'descrizione',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'codice': {
                    type: "w-text",
                },
                'descrizione': {
                    type: "w-text",
                },

            },
            orderFields: {
                'codice': 'codice',
                'descrizione': 'descrizione',

            }

        },

        edit: {
            modelName: 'unico_stato_civile',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'codice',
                'descrizione',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'codice': {
                    type: "w-input",
                },
                'descrizione': {
                    type: "w-input",
                },

            }

        },
    }
}