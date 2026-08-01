export default () => {
    return {
        modelName: 'unico_banca_appoggio',
        search: {
            modelName: 'unico_banca_appoggio',
            type: "v-search",
            fields: [
                'agenzia',
                'cab',
                'abi',
                'cin',
                'cc',
                'mav',
                'rid',
                'iban'
            ],
            fieldsConfig: {
                'agenzia': {
                    type: "w-input",
                },
                'cab': {
                    type: "w-input",
                },
                'abi': {
                    type: "w-input",
                },
                'cin': {
                    type: "w-input",
                },
                'cc': {
                    type: "w-input",
                },
                'mav': {
                    type: "w-input",
                },
                'rid': {
                    type: "w-input",
                },
                'iban': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'unico_banca_appoggio',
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

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'unico_banca_appoggio',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'anagrafica_id',
                'banca_id',
                'ordine',
                'agenzia',
                'cab',
                'abi',
                'cin',
                'cc',
                'mav',
                'rid',
                'iban',
                'altro_servizio_id'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'anagrafica_id': {
                    type: "w-input",
                },
                'banca_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'ordine': {
                    type: "w-input",
                },
                'agenzia': {
                    type: "w-input",
                },
                'cab': {
                    type: "w-input",
                },
                'abi': {
                    type: "w-input",
                },
                'cin': {
                    type: "w-input",
                },
                'cc': {
                    type: "w-input",
                },
                'mav': {
                    type: "w-input",
                },
                'rid': {
                    type: "w-input",
                },
                'iban': {
                    type: "w-input",
                },
                'altro_servizio_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                }
            }

        },
    }
}
