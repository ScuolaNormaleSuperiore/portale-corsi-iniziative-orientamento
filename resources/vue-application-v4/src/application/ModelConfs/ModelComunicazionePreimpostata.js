export default () => {
    return {
        modelName: 'comunicazione_preimpostata',
        search: {
            modelName: 'comunicazione_preimpostata',
            type: "v-search",
            fields: [
            ],
            fieldsConfig: {
                'nome': {
                    type: "w-input",
                },
                'tipo': {
                    type: "w-input",
                },
                'corpo': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'comunicazione_preimpostata',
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
                'nome',
                'tipo',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                nome: {

                }

            },
            orderFields: {}

        },

        edit: {
            modelName: 'comunicazione_preimpostata',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'nome',
                'tipo',
                'corpo'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'nome': {
                    type: "w-input",
                },
                'tipo': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'corpo': {
                    type: "w-textarea",
                }
            }

        },
    }
}
