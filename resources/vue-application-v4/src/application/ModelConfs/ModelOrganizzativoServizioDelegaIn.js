export default () => {
    return {
        // title: 'Servizi e deleghe',
        modelName: 'organizzativo_servizio_delega',
        search: {
            modelName: 'organizzativo_servizio_delega',
            type: "v-search",
            fields: [
                'anno',
                'area_geografica_riferimento',
                'erogante_id',
            ],
            fieldsConfig: {
                'anno': {
                    type: "w-select",
                },
                'area_geografica_riferimento': {
                    type: "w-select",
                },
                'erogante_id': {
                    type: 'w-select',
                },
                'n_pratiche': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'organizzativo_servizio_delega',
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
                'servizio',
                'n_pratiche',
                'erogante',
                'note',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                servizio: {
                    type: 'w-belongsto',
                    labelFields: [
                        'descrizione'
                    ],
                },
                erogante: {
                    type: 'w-custom',
                    ready() {
                        this.value = this.modelData.aderito.denominazione;
                    }
                },
            },
            orderFields: {}

        },

        edit: {
            modelName: 'organizzativo_servizio_delega',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'anno',
                // 'anagrafica',
                'servizio_id',
                'area_geografica_riferimento',
                'erogante_id',
                'n_pratiche',
                'note'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'anno': {
                    type: "w-select",
                },
                'anagrafica_id': {
                    type: "w-hidden",
                },
                'servizio_id': {
                    type: "w-select",
                },
                'area_geografica_riferimento': {
                    type: "w-hidden",
                },
                'erogante_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'erogante': {

                },
                'n_pratiche': {
                    type: "w-input",
                    inputType: "number",
                },
                'note': {
                    type: "w-textarea",
                }
            }

        },
    }
}
