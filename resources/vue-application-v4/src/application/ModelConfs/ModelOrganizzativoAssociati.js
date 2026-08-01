export default () => {
    return {
        modelName: 'organizzativo_associati',
        search: {
            modelName: 'organizzativo_associati',
            type: "v-search",
            fields: [
                'anno',
                'anagrafica_id',
                'area_geografica_riferimento',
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
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,
            basicSearch: false,

        },

        list: {
            modelName: 'organizzativo_associati',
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
                'n_soci',
                'n_ettari',
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'organizzativo_associati',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'anno',
                'anagrafica_id',
                'n_soci',
                'n_soci_proprietari',
                'n_soci_affittuari',
                'n_soci_coltivatori',
                'n_soci_concedenti',
                'n_ettari',
                'n_agriturismi',
                'n_donne',
                'n_giovani_40',
                'n_cooperative',
                'n_op',
                'n_consorzi',
                'n_produttori_energia',
                'n_altro',
                'note'
            ],
            groups: [
                {
                    name: 'ettari',
                    fields: [
                        'anno',
                        'anagrafica_id',
                        'n_ettari',
                    ]
                },
                {
                    name: 'associati',
                    title: 'app.groups.org-associati.associati',
                    wrapper: 'accordion',
                    fields: [
                        'n_soci',
                        'n_soci_proprietari',
                        'n_soci_affittuari',
                        'n_soci_coltivatori',
                        'n_soci_concedenti',
                    ]
                },
                {
                    name: 'dettaglio_associati',
                    title: 'app.groups.org-associati.dettaglio-associati',
                    wrapper: 'accordion',
                    fields: [
                        'n_agriturismi',
                        'n_donne',
                        'n_giovani_40',
                        'n_cooperative',
                        'n_op',
                        'n_consorzi',
                        'n_produttori_energia',
                        'n_altro',
                    ]
                },
                {
                    name: 'note',
                    fields: [
                        'note',
                    ]
                },

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'anno': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'anagrafica_id': {
                    type: "w-input",
                },
                'n_soci': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_soci_proprietari': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_soci_affittuari': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_soci_coltivatori': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_soci_concedenti': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_ettari': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_agriturismi': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_donne': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_giovani_40': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_cooperative': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_op': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_consorzi': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_produttori_energia': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_altro': {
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
