export default () => {
    return {
        modelName: 'orario',
        search: {
            modelName: 'orario',
            type: "v-search",
            fields: [
                'giorno'
            ],
            fieldsConfig: {
                'giorno': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,
            basicSearch: false,

        },


        list: {
            modelName: 'orario',
            type: "v-list",
            actions: [
//                'action-insert',
                'action-edit',
                // 'action-save-row',
                // 'action-view-mode',
//                'action-delete',
//                'action-delete-selected',
            ],
            actionsConfig: {},
            fields: [
                'id',
                'giorno',
                'orario1_inizio',
                'orario1_fine',
                'orario2_inizio',
                'orario2_fine',

            ],
            fieldsConfig:{
                id: {
                    type: 'w-hidden',
                },
                'orario1_inizio': {
                    type: "w-text",
                },
                'orario2_inizio': {
                    type: "w-text",
                },
                'orario1_fine': {
                    type: "w-text",
                },
                'orario2_fine': {
                    type: "w-text",
                }
            },
            fieldsEditConfig: {
                id: {
                    type: 'w-hidden',
                },
                'orario1_inizio': {
                    type: "w-input",
                    inputType: "time",
                },
                'orario2_inizio': {
                    type: "w-input",
                    inputType: "time",
                },
                'orario1_fine': {
                    type: "w-input",
                    inputType: "time",
                },
                'orario2_fine': {
                    type: "w-input",
                    inputType: "time",
                }
            },
            orderFields: {}

        },

        edit: {
            modelName: 'orario',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'tipo',
                'giorno',
                'orario1_inizio',
                'orario1_fine',
                'orario2_inizio',
                'orario2_fine',
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                tipo: {
                    type: 'w-hidden',
                },
                'giorno': {
                    type: "w-select",
                    layout: {
                        lastInRow: true,
                    }
                },
                'orario1_inizio': {
                    type: "w-input",
                    inputType: "time",
                },
                'orario2_inizio': {
                    type: "w-input",
                    inputType: "time",
                },
                'orario1_fine': {
                    type: "w-input",
                    inputType: "time",
                },
                'orario2_fine': {
                    type: "w-input",
                    inputType: "time",
                }
            }

        },
    }
}
