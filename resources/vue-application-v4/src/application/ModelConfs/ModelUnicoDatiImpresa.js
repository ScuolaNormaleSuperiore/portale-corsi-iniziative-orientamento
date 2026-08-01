export default () => {
    return {
        modelName: 'unico_dati_impresa',
        search: {
            modelName: 'unico_dati_impresa',
            type: "v-search",
            fields: [
                'data_inizio_attivita',
                'data_fine_attivita',
                'principale',
                'numero_iscrizione_cciaa',
                'data_iscrizione_cciaa',
                'data_variazione_cciaa',
                'data_cancellazione_cciaa',
                'numero_iscrizione_tribunale',
                'data_iscrizione_tribunale',
                'capitale_sociale',
                'id_com_cc',
                'rea'
            ],
            fieldsConfig: {
                'data_inizio_attivita': {
                    type: "w-input",
                    inputType: "date",
                },
                'data_fine_attivita': {
                    type: "w-input",
                    inputType: "date",
                },
                'principale': {
                    type: "w-input",
                },
                'numero_iscrizione_cciaa': {
                    type: "w-input",
                },
                'data_iscrizione_cciaa': {
                    type: "w-input",
                    inputType: "date",
                },
                'data_variazione_cciaa': {
                    type: "w-input",
                    inputType: "date",
                },
                'data_cancellazione_cciaa': {
                    type: "w-input",
                    inputType: "date",
                },
                'numero_iscrizione_tribunale': {
                    type: "w-input",
                },
                'data_iscrizione_tribunale': {
                    type: "w-input",
                    inputType: "date",
                },
                'capitale_sociale': {
                    type: "w-input",
                },
                'id_com_cc': {
                    type: "w-input",
                },
                'rea': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'unico_dati_impresa',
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
            modelName: 'unico_dati_impresa',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'anagrafica_id',
                'attivita_id',
                'data_inizio_attivita',
                'data_fine_attivita',
                'principale',
                'natura_giuridica_id',
                'numero_iscrizione_cciaa',
                'data_iscrizione_cciaa',
                'data_variazione_cciaa',
                'data_cancellazione_cciaa',
                'numero_iscrizione_tribunale',
                'data_iscrizione_tribunale',
                'capitale_sociale',
                'id_com_cc',
                'rea',
                'ordine'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'anagrafica_id': {
                    type: "w-hidden",
                },
                'attivita_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'data_inizio_attivita': {
                    type: "w-input",
                    inputType: "date",
                },
                'data_fine_attivita': {
                    type: "w-input",
                    inputType: "date",
                },
                'principale': {
                    type: "w-input",
                },
                'natura_giuridica_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'numero_iscrizione_cciaa': {
                    type: "w-input",
                },
                'data_iscrizione_cciaa': {
                    type: "w-input",
                    inputType: "date",
                },
                'data_variazione_cciaa': {
                    type: "w-input",
                    inputType: "date",
                },
                'data_cancellazione_cciaa': {
                    type: "w-input",
                    inputType: "date",
                },
                'numero_iscrizione_tribunale': {
                    type: "w-input",
                },
                'data_iscrizione_tribunale': {
                    type: "w-input",
                    inputType: "date",
                },
                'capitale_sociale': {
                    type: "w-input",
                },
                'id_com_cc': {
                    type: "w-input",
                },
                'rea': {
                    type: "w-input",
                },
                'ordine': {
                    type: "w-input",
                }
            }

        },
    }
}
