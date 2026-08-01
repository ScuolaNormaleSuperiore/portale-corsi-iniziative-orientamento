export default () => {
    return {
        modelName: 'organizzativo_personale',
        search: {
            modelName: 'organizzativo_personale',
            type: "v-search",
            fields: [
                'anno',
                'anagrafica_id',
                'area_geografica_riferimento',
                'n_dip_ti_da',
                'n_dip_ti_a',
                'n_dip_td_da',
                'n_dip_td_a',
                'n_collaboratori_da',
                'n_collaboratori_a',
                'n_dip_a_altri_da',
                'n_dip_a_altri_a',
                'n_dip_da_altri_da',
                'n_dip_da_altri_a',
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
                'n_dip_ti_da' : {
                                        type: 'w-input',
                    inputType: 'number',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'n_dip_ti_a' : {
                                        type: 'w-input',
                    inputType: 'number',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'n_dip_td_da' : {
                                        type: 'w-input',
                    inputType: 'number',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'n_dip_td_a' : {
                                        type: 'w-input',
                    inputType: 'number',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'n_collaboratori_da' : {
                                        type: 'w-input',
                    inputType: 'number',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'n_collaboratori_a' : {
                                        type: 'w-input',
                    inputType: 'number',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'n_dip_a_altri_da' : {
                                        type: 'w-input',
                    inputType: 'number',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'n_dip_a_altri_a' : {
                                        type: 'w-input',
                    inputType: 'number',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'n_dip_da_altri_da' : {
                                        type: 'w-input',
                    inputType: 'number',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'n_dip_da_altri_a' : {
                                        type: 'w-input',
                    inputType: 'number',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },

            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,
            basicSearch: false,

        },

        list: {
            modelName: 'organizzativo_personale',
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
                'direttore',
                'segretario',
                'vicedirettore',
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'organizzativo_personale',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'anno',
                'anagrafica_id',
                'direttore',
                'segretario',
                'vicedirettore',
                'perc_tempo_gestione',
                'perc_tempo_sindacale',
                'perc_tempo_coordinamento_servizi',
                'perc_tempo_svolgimento_servizi',
                'note',
                'n_dip_ti',
                'n_dip_ti_part_time',
                'n_dip_td',
                'n_dip_td_part_time',
                'n_collaboratori',
                'n_dip_a_altri',
                'n_dip_da_altri',
                'regolamento_personale',
                'riferimento_contratto_collettivo',
                'n_ula_annuali'
            ],
            groups: [
                {
                    name: 'principale',
                    fields: [
                        'anno',
                        'anagrafica_id',
                    ]
                },
                {
                    name: 'organizzazione',
                    title: 'app.groups.org-personale.organizzazione',
                    wrapper: 'accordion',
                    fields: [
                        'direttore',
                        'segretario',
                        'vicedirettore',
                        'perc_tempo_gestione',
                        'perc_tempo_sindacale',
                        'perc_tempo_coordinamento_servizi',
                        'perc_tempo_svolgimento_servizi',
                        'note',
                    ]
                },
                {
                    name: 'personale',
                    title: 'app.groups.org-personale.personale',
                    wrapper: 'accordion',
                    fields: [
                        'n_dip_ti',
                        'n_dip_ti_part_time',
                        'n_dip_td',
                        'n_dip_td_part_time',
                        'n_collaboratori',
                        'n_dip_a_altri',
                        'n_dip_da_altri',
                        'regolamento_personale',
                        'riferimento_contratto_collettivo',
                        'n_ula_annuali'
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
                'direttore': {
                    type: "w-input",
                },
                'segretario': {
                    type: "w-input",
                },
                'vicedirettore': {
                    type: "w-input",
                },
                'perc_tempo_gestione': {
                    type: "w-input",
                    inputType: "number",
                },
                'perc_tempo_sindacale': {
                    type: "w-input",
                    inputType: "number",
                },
                'perc_tempo_coordinamento_servizi': {
                    type: "w-input",
                    inputType: "number",
                },
                'perc_tempo_svolgimento_servizi': {
                    type: "w-input",
                    inputType: "number",
                },
                'note': {
                    type: "w-textarea",
                },
                'n_dip_ti': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_dip_ti_part_time': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_dip_td': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_dip_td_part_time': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_collaboratori': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_dip_a_altri': {
                    type: "w-input",
                    inputType: "number",
                },
                'n_dip_da_altri': {
                    type: "w-input",
                    inputType: "number",
                },
                'regolamento_personale': {
                    type: "w-input",
                },
                'riferimento_contratto_collettivo': {
                    type: "w-input",
                },
                'n_ula_annuali': {
                    type: "w-input",
                    inputType: "number",
                }
            }

        },
    }
}
