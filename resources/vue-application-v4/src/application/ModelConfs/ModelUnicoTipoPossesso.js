export default () => {
    return {
        modelName: 'unico_tipo_possesso',
        search: {
            modelName: 'unico_tipo_possesso',
            type: "v-search",
            fields: [],
            fieldsConfig: {
                'codice': {
                    type: "w-input",
                },
                'annullato': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'unico_tipo_possesso',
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
                //'annullato',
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
                'annullato': {
                    type: "w-swap",
                    modelName: 'unico_tipo_possesso',
                    dataSwitched: true,
                },

            },
            orderFields: {
                'codice': 'codice',
                'descrizione': 'descrizione',

            }

        },

        edit: {
            modelName: 'unico_tipo_possesso',
            type: "v-edit",
            actions: [
                'action-save-back',
                'action-back',
            ],
            actionsConfig: {},
            fields: [
                'id',
                'codice',
                'descrizione',
                // 'annullato'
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
                // 'annullato': {
                //     type: "w-input",
                // }
            }

        },
    }
}
