
export default () => {
    return {
        modelName : 'organizzativo_tipologia_copertura',
        search: {
            modelName : 'organizzativo_tipologia_copertura',
            type : "v-search",
            fields: [
            ],
            fieldsConfig: {
                
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName : 'organizzativo_tipologia_copertura',
            type: "v-list",
            actions : [
                'action-insert',
                'action-edit',
                'action-delete',
                'action-delete-selected',
            ],
            actionsConfig: {},
            fields: [
                'id',
                'codice',
                'descrizione'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                
            },
            orderFields : {
                
            }

        },

        edit: {
            modelName : 'organizzativo_tipologia_copertura',
            type: "v-edit",
            actions : ['action-save-back','action-back'],
            actionsConfig: {},
            fields: [
                'id',
                			'codice',
			'descrizione'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                			'codice' : { 
                type : "w-input",
			}, 
			'descrizione' : { 
                type : "w-input",
			}
            }

        },
    }
}
