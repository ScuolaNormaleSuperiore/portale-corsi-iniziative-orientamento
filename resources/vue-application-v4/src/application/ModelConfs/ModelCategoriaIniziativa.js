export default () => {
    return {
        modelName: 'categoria_iniziativa',
        search: {
            modelName: 'categoria_iniziativa',
            type: "v-search",
            fields: [
                //'nome'
            ],
            fieldsConfig: {
                'nome': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'categoria_iniziativa',
            type: "v-list",
            actions: [
                'action-insert',
                'action-edit',
                'action-delete',
                //'action-delete-selected',
            ],
            actionsConfig: {},
            fields: [
                'id',
                'nome',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                nome: {
                    type: 'w-text',
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'categoria_iniziativa',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'nome'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'nome': {
                    type: "w-input",
                }
            }

        },
    }
}
