export default () => {
    return {
        modelName: 'unico_forma_pagamento',
        search: {
            modelName: 'unico_forma_pagamento',
            type: "v-search",
            fields: [

            ],
            fieldsConfig: {
                'codice': {
                    type: "w-input",
                },
                'modalita_fatt_el': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'unico_forma_pagamento',
            type: "v-list",
            actions: [
                'action-insert',
                'action-edit',
                'action-delete',
                'action-delete-selected',
                'action-export-csv',
                //'action-export-pdf-list',
            ],
            actionsConfig: {},
            fields: [
                'id',
                'codice',
                'descrizione',
                'modalita_fatt_el',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'unico_forma_pagamento',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'codice',
                'modalita_fatt_el',
                'descrizione',
                // 'modalita_pagamento',
                'percentuale_rata_1',
                'percentuale_rata_2',
                'percentuale_rata_3',
                'percentuale_rata_4',
                'giorni_scadenza_1',
                'giorni_scadenza_2',
                'giorni_scadenza_3',
                'giorni_scadenza_4',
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
                    layout: {
                        colClass: 'col-span-12',
                    }
                },
                'modalita_pagamento': {
                    type: "w-input",
                    inputType: "number",
                },
                'percentuale_rata_1': {
                    type: "w-input",
                    inputType: "number",
                    layout: {
                        colClass: 'col-span-6 xl:col-span-3',
                    }
                },
                'percentuale_rata_2': {
                    type: "w-input",
                    inputType: "number",
                    layout: {
                        colClass: 'col-span-6 xl:col-span-3',
                    }
                },
                'percentuale_rata_3': {
                    type: "w-input",
                    inputType: "number",
                    layout: {
                        colClass: 'col-span-6 xl:col-span-3',
                    }
                },
                'percentuale_rata_4': {
                    type: "w-input",
                    inputType: "number",
                    layout: {
                        colClass: 'col-span-6 xl:col-span-3',
                    }
                },
                'giorni_scadenza_1': {
                    type: "w-input",
                    inputType: "number",
                    layout: {
                        colClass: 'col-span-6 xl:col-span-3',
                    }
                },
                'giorni_scadenza_2': {
                    type: "w-input",
                    inputType: "number",
                    layout: {
                        colClass: 'col-span-6 xl:col-span-3',
                    }
                },
                'giorni_scadenza_3': {
                    type: "w-input",
                    inputType: "number",
                    layout: {
                        colClass: 'col-span-6 xl:col-span-3',
                    }
                },
                'giorni_scadenza_4': {
                    type: "w-input",
                    inputType: "number",
                    layout: {
                        colClass: 'col-span-6 xl:col-span-3',
                    }
                },
                'modalita_fatt_el': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                }
            }

        },
    }
}
