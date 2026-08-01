export default () => {
    return {
        modelName: 'organizzativo_attivita_assicurativa',
        search: {
            modelName: 'organizzativo_attivita_assicurativa',
            type: "v-search",
            fields: [
            ],
            fieldsConfig: {

            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'organizzativo_attivita_assicurativa',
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
                'codice',
                'descrizione'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'organizzativo_attivita_assicurativa',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'codice',
                'descrizione'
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
                }
            }

        },
    }
}
