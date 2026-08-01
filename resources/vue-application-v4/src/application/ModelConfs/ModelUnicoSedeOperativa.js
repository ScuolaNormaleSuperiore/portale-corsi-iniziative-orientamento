export default () => {
    return {
        modelName: 'unico_sede_operativa',
        search: {
            modelName: 'unico_sede_operativa',
            type: "v-search",
            fields: [
                'codice',
                'sezionale_iva',
                'centro_costo_ricavo'
            ],
            fieldsConfig: {
                'codice': {
                    type: "w-input",
                },
                'sezionale_iva': {
                    type: "w-input",
                },
                'centro_costo_ricavo': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'unico_sede_operativa',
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
            modelName: 'unico_sede_operativa',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'anagrafica_id',
                'codice',
                'descrizione',
                'sezionale_iva',
                'centro_costo_ricavo',
                'tipo_conduzione_id',
                'ordine'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'anagrafica_id': {
                    type: "w-hidden",
                },
                'codice': {
                    type: "w-input",
                },
                'descrizione': {
                    type: "w-input",
                },
                'sezionale_iva': {
                    type: "w-input",
                },
                'centro_costo_ricavo': {
                    type: "w-input",
                },
                'tipo_conduzione_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'ordine': {
                    type: "w-hidden",
                }
            }

        },
    }
}
