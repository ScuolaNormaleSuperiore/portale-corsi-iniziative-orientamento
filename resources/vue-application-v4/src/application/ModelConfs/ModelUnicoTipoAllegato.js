export default () => {
    return {
        modelName: 'unico_tipo_allegato',
        search: {
            modelName: 'unico_tipo_allegato',
            type: "v-search",
            fields: [

            ],
            fieldsConfig: {
                'codice': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'unico_tipo_allegato',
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
                'categoria',
                'scadenza_obbligatoria',
                // 'created_at',
                // 'updated_at',
                // 'minchia',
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
                'scadenza_obbligatoria': {
                    type: "w-swap",
                    modelName: 'unico_tipo_allegato',
                    // dataSwitched: true,
                },

            },
            orderFields: {
                'codice': 'codice',
                'descrizione': 'descrizione',

            }

        },

        edit: {
            modelName: 'unico_tipo_allegato',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'codice',
                'descrizione',
                'categoria',
                'scadenza_obbligatoria',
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
                'categoria': {
                    type: 'w-select',
                },
                'scadenza_obbligatoria': {
                    type: 'w-select',
                }
            }

        },
    }
}
