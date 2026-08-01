
export default () => {
    return {
        modelName : 'unico_qualifica_indirizzo',
        search: {
            modelName : 'unico_qualifica_indirizzo',
            type : "v-search",
            fields: [
                
            ],
            fieldsConfig: {
                
            },
            advancedFields: [

            ],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName : 'unico_qualifica_indirizzo',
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
            modelName : 'unico_qualifica_indirizzo',
            type: "v-edit",
            actions : ['action-save-back','action-back'],
            actionsConfig: {},
            fields: [
                'id',
                			'tipologia_id',
			'indirizzo_id'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                			'tipologia_id' : { 
                type : "w-select",
                //domainValues : [],
                //domainValuesOrder : [],
			}, 
			'indirizzo_id' : { 
                type : "w-input",
			}
            }

        },
    }
}
