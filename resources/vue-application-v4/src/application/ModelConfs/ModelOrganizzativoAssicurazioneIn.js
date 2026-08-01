export default () => {
    return {
        modelName: 'organizzativo_assicurazione',
        search: {
            modelName: 'organizzativo_assicurazione',
            type: "v-search",
            fields: [
                'anno',
                'attivita_id',
                'copertura_id',
            ],
            fieldsConfig: {
                'anno': {
                    type: "w-select",
                },
                'attivita_id': {
                    type: "w-select",
                },
                'copertura_id': {
                    type: "w-select",
                },
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'organizzativo_assicurazione',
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
                'attivita',
                'copertura',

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
                copertura: {
                    type: 'w-belongsto',
                    labelFields: [
                        'descrizione'
                    ],
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'organizzativo_assicurazione',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'anno',
                // 'anagrafica_id',
                'attivita_id',
                'copertura_id',
                'n_assicurati',
                'premio',
                'agenzia',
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
                'copertura_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'n_assicurati': {
                    type: "w-input",
                    inputType: "number",
                },
                'premio': {
                    type: "w-input",
                    inputType: "number",
                },
                'agenzia': {
                    type: "w-input",
                },
                'note': {
                    type: "w-input",
                }
            }

        },
    }
}
