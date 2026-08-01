export default () => {
    return {
        modelName: 'organizzativo_servizio_delega',
        search: {
            modelName: 'organizzativo_servizio_delega',
            type: "v-search",
            fields: [
                'anno',
                'anagrafica_id',
                'area_geografica_riferimento',
                'servizio_id',
                'servizio|tipo_servizio',
                'servizio|settore_id',
                'n_pratiche_da',
                'n_pratiche_a',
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
                'servizio_id' : {
                    type: 'w-select',
                },
                'servizio|tipo_servizio' : {
                    type: 'w-select',
                },
                'servizio|settore_id' : {
                    type: 'w-select',
                },
                'n_pratiche_da': {
                    type: 'w-input',
                    inputType: 'number',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'n_pratiche_a': {
                    type: 'w-input',
                    inputType: 'number',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,
            basicSearch: false,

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
                'anagrafica_id',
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
                    type: "w-input",
                },
                'anagrafica_id': {
                    type: "w-input",
                },
                'servizio_id': {
                    type: "w-input",
                },
                'area_geografica_riferimento': {
                    type: "w-hidden",
                },
                'erogante_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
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
