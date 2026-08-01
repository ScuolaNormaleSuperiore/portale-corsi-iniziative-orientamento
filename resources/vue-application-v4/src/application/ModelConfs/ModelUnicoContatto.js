
export default () => {
    return {
        modelName : 'unico_contatto',
        search: {
            modelName : 'unico_contatto',
            type : "v-search",
            fields: [
                			'tipo',
			'valore'
            ],
            fieldsConfig: {
                			'tipo' : { 
                type : "w-input",
			}, 
			'valore' : { 
                type : "w-input",
			}
            },
            advancedFields: [

            ],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName : 'unico_contatto',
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
            modelName : 'unico_contatto',
            type: "v-edit",
            actions : ['action-save-back','action-back'],
            actionsConfig: {},
            fields: [
                'id',
                			'anagrafica_id',
			'tipo',
			'valore',
			'descrizione',
			'ordine'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                			'anagrafica_id' : { 
                type : "w-hidden",
			}, 
			'tipo' : { 
                type : "w-select",
                //domainValues : [],
                //domainValuesOrder : [],
			}, 
			'valore' : { 
                type : "w-input",
			}, 
			'descrizione' : { 
                type : "w-input",
			}, 
			'ordine' : { 
                type : "w-input",
			}
            }

        },
    }
}
