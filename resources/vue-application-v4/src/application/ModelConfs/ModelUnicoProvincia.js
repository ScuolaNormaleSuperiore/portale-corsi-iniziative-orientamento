export default () => {
    return {
        modelName: 'unico_provincia',
        search: {
            modelName: 'unico_provincia',
            type: "v-search",
            fields: [
                'regione_id',

            ],
            fieldsConfig: {
                'codice': {
                    type: "w-input",
                },
                'descrizione': {
                    type: "w-input",
                },
                'sigla': {
                    type: "w-input",
                },
                'regione_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },

            },
            advancedFields: [
                // 'regione_id'
            ],

            searchWithButton: true,
        },

        list: {
            modelName: 'unico_provincia',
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
                'sigla',
                'regione',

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
                'sigla': {
                    type: "w-text",
                },
                'regione': {
                    type: "w-belongsto",
                    labelFields: [
                        "descrizione"
                    ],
                },

            },
            orderFields: {
                'codice': 'codice',
                'descrizione': 'descrizione',
                'sigla': 'sigla',

            }

        },

        edit: {
            modelName: 'unico_provincia',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'codice',
                'descrizione',
                'sigla',
                'regione_id',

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
                'sigla': {
                    type: "w-input",
                },
                'regione_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },

            }

        },
    }
}