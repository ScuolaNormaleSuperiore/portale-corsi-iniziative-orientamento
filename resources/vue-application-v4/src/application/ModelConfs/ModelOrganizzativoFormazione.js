export default () => {
    return {
        modelName: 'organizzativo_formazione',
        search: {
            modelName: 'organizzativo_formazione',
            type: "v-search",
            fields: [
                'anno',
                'anagrafica_id',
                'area_geografica_riferimento',
                'attivita_id',
                'ente_id',
            ],
            fieldsConfig: {
                'anno': {
                    type: "w-select",
                },
                'area_geografica_riferimento': {
                    type: "w-select",
                },
                'anagrafica_id': {
                    type: 'w-select',
                },
                'attivita_id': {
                    type: "w-select",
                },
                'ente_id': {
                    type: "w-select",
                },
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,
            basicSearch: false,

        },

        list: {
            modelName: 'organizzativo_formazione',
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
                'anno',
                'attivita',
                'ente',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                attivita: {
                    type: 'w-belongsto',
                    labelFields: [
                        'descrizione'
                    ],
                },
                ente: {
                    type: 'w-belongsto',
                    labelFields: [
                        'descrizione'
                    ],
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'organizzativo_formazione',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'anno',
                'anagrafica_id',
                'attivita_id',
                'ente_id',
                'responsabile',
                'organo_stampa',
                'url',
                'periodicita',
                'note'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'anno': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'anagrafica_id': {
                    type: "w-input",
                },
                'attivita_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'ente_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'responsabile': {
                    type: "w-input",
                },
                'organo_stampa': {
                    type: "w-input",
                },
                'url': {
                    type: "w-input",
                },
                'periodicita': {
                    type: "w-input",
                },
                'note': {
                    type: "w-textarea",
                }
            }

        },
    }
}
