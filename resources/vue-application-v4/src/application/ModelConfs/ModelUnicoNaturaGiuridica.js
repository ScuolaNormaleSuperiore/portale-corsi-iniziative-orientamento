export default () => {
    return {
        modelName: 'unico_natura_giuridica',
        search: {
            modelName: 'unico_natura_giuridica',
            type: "v-search",
            fields: [
                'estera',
                'bilancio_obbligatorio',

            ],
            fieldsConfig: {
                'codice': {
                    type: "w-input",
                },
                'descrizione': {
                    type: "w-input",
                },
                'bilancio_obbligatorio': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'estera': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },

            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'unico_natura_giuridica',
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
                'bilancio_obbligatorio',
                'estera',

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
                'bilancio_obbligatorio': {
                    type: "w-swap",
                    modelName: 'unico_natura_giuridica',
                    //switchClass: 'form-switch-danger banned',
                    //dataSwitched : true,
                },
                'estera': {
                    type: "w-swap",
                    modelName: 'unico_natura_giuridica',
                    //switchClass: 'form-switch-danger banned',
                    //dataSwitched : true,
                },

            },
            orderFields: {
                'codice': 'codice',
                'descrizione': 'descrizione',

            }

        },

        edit: {
            modelName: 'unico_natura_giuridica',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'codice',
                'descrizione',
                'bilancio_obbligatorio',
                'estera',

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
                'bilancio_obbligatorio': {
                    type: "w-radio",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'estera': {
                    type: "w-radio",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },

            }

        },
    }
}
