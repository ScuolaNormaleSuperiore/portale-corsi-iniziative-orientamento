
export default () => {
    return {
        modelName : 'organizzativo_ente_formazione',
        search: {
            modelName : 'organizzativo_ente_formazione',
            type : "v-search",
            fields: [
                			'codice'
            ],
            fieldsConfig: {
                			'codice' : { 
                type : "w-input",
			}
            },
            advancedFields: [

            ],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName : 'organizzativo_ente_formazione',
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
                'descrizione',
                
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
            modelName : 'organizzativo_ente_formazione',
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
