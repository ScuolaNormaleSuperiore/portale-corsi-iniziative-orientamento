export default () => {
    return {
        modelName: 'unico_tipologia_anagrafica',
        search: {
            modelName: 'unico_tipologia_anagrafica',
            type: "v-search",
            fields: [

            ],
            fieldsConfig: {
                'codice': {
                    type: "w-input",
                },
                'tipo_soggetto': {
                    type: "w-input",
                },
                'protetto': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'unico_tipologia_anagrafica',
            type: "v-list",
            actions: [
                'action-insert',
                'action-edit',
                'action-delete',
                'action-export-csv',
                //'action-export-pdf-list',
                // 'action-delete-selected',
            ],
            actionsConfig: {
                'action-delete' : {
                    visible() {
                        return this.modelData.cancellabile;
                    }
                },
                'action-edit' : {
                    visible() {
                        return this.modelData.modificabile;
                    }
                },
            },
            fields: [
                'id',
                'codice',
                'descrizione',
                'tipo_soggetto',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'unico_tipologia_anagrafica',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'codice',
                'tipo_soggetto',
                'descrizione',
                // 'protetto',
                //'info'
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
                    layout: {
                        colClass: 'col-span-12'
                    }
                },
                'tipo_soggetto': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'protetto': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'info': {
                    type: "w-textarea",
                }
            }

        },
    }
}
