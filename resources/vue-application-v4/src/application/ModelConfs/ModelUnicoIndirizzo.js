export default () => {
    return {
        modelName: 'unico_indirizzo',
        search: {
            modelName: 'unico_indirizzo',
            type: "v-search",
            fields: [
                'indirizzo',
                'numero_civico',
                'cap',
                'localita',
                'tel',
                'fax',
                'contatto'
            ],
            fieldsConfig: {
                'indirizzo': {
                    type: "w-input",
                },
                'numero_civico': {
                    type: "w-input",
                },
                'cap': {
                    type: "w-input",
                },
                'localita': {
                    type: "w-input",
                },
                'tel': {
                    type: "w-input",
                },
                'fax': {
                    type: "w-input",
                },
                'contatto': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'unico_indirizzo',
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
            modelName: 'unico_indirizzo',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'anagrafica_id',
                'indirizzo',
                'numero_civico',
                'cap',
                'comune_id',
                'localita',
                'tel',
                'fax',
                'note',
                'contatto',
                'ordine'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'anagrafica_id': {
                    type: "w-hidden",
                },
                'indirizzo': {
                    type: "w-input",
                },
                'numero_civico': {
                    type: "w-input",
                },
                'cap': {
                    type: "w-input",
                },
                'comune_id': {
                    type: "w-input",
                },
                'localita': {
                    type: "w-input",
                },
                'tel': {
                    type: "w-input",
                },
                'fax': {
                    type: "w-input",
                },
                'note': {
                    type: "w-input",
                },
                'contatto': {
                    type: "w-input",
                },
                'ordine': {
                    type: "w-input",
                }
            }

        },
    }
}
