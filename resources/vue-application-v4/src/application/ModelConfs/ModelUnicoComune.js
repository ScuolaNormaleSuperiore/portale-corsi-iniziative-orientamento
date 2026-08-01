export default () => {
    return {
        modelName: 'unico_comune',
    search: {
        modelName: 'unico_comune',
        type: "v-search",
        fields: [
            'provincia_id',
            'regione_id',
        ],
        fieldsConfig: {
            'codice': {
                type: "w-input",
            },
            'descrizione': {
                type: "w-input",
            },
            'codice_catastale': {
                type: "w-input",
            },
            'cap': {
                type: "w-input",
            },
            'provincia_id': {
                type: "w-select",
                //domainValues : [],
                //domainValuesOrder : [],
            },
            'regione_id': {
                type: "w-select",
                //domainValues : [],
                //domainValuesOrder : [],
            },

        },
        advancedFields: [],

        searchWithButton: true,
    },

    list: {
        modelName: 'unico_comune',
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
            'codice_catastale',
            'cap',
            'prefisso_telefonico',
            'provincia_sigla',
            //'estero',
            'regione',
            'nazione',

        ],
        fieldsConfig: {
            id: {
                type: 'w-hidden',
            },
            'codice': {
                type: "w-text",
            },
            'descrizione': {
                type: "w-text",
            },
            'codice_catastale': {
                type: "w-text",
            },
            'cap': {
                type: "w-text",
            },
            'prefisso_telefonico': {
                type: "w-text",
            },
            'provincia_sigla': {
                type: "w-text",
            },
            'regione': {
                type: "w-belongsto",
                labelFields: [
                    'descrizione',
                ],
            },
            'nazione': {
                type: "w-belongsto",
                labelFields: [
                    'descrizione'
                ],
            },

        },
        orderFields: {
            'codice': 'codice',
            'descrizione': 'descrizione',
            'codice_catastale': 'codice_catastale',
            'cap': 'cap',
            'prefisso_telefonico': 'prefisso_telefonico',
            'provincia_sigla': 'provincia_sigla',
            //'estero': 'estero',

        }

    },

    edit: {
        modelName: 'unico_comune',
        type: "v-edit",
        actions: ['action-save-back', 'action-back'],
        actionsConfig: {},
        fields: [
            'id',
            'codice',
            'descrizione',
            'codice_catastale',
            'cap',
            'prefisso_telefonico',
            'estero',
            'provincia_id',
            //'provincia_sigla',
            //'regione_id',
            'nazione_id',
            //'estero',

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
            },
            'codice_catastale': {
                type: "w-input",
            },
            'cap': {
                type: "w-input",
            },
            'prefisso_telefonico': {
                type: "w-input",
            },
            'provincia_id': {
                type: "w-select",
                //domainValues : [],
                //domainValuesOrder : [],
            },
            'provincia_sigla': {
                type: "w-input",
            },
            'regione_id': {
                type: "w-select",
                //domainValues : [],
                //domainValuesOrder : [],
            },
            'nazione_id': {
                type: "w-select",
                //domainValues : [],
                //domainValuesOrder : [],
            },

            'estero': {
                type: "w-radio",
                //domainValues : [],
                //domainValuesOrder : [],
                change() {
                    let v = this.value;
                    if (parseInt(v) === 1) {
                        this.viewInstance.showWidget('nazione_id');
                        this.viewInstance.hideWidget('provincia_id');
                    } else {
                        this.viewInstance.hideWidget('nazione_id');
                        this.viewInstance.showWidget('provincia_id');
                    }
                },
                ready() {
                    this.change();
                }
            },

        }

    },
}
}
