export default () => {
    return {
        modelName: 'ai_run',
        search: {
            modelName: 'ai_run',
            type: "v-search",
            fields: [
                // 'user_id',
                // 'feature_key',
                // 'feature_data',
                // 'status',
                // 'provider',
                // 'model',
                // 'input_hash',
                // 'error_message',
                // 'prompt_tokens',
                // 'completion_tokens',
                // 'total_tokens',
                // 'cost'
            ],
            fieldsConfig: {
                'user_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'feature_key': {
                    type: "w-input",
                },
                'feature_data': {
                    type: "w-input",
                    inputType: "date",
                },
                'status': {
                    type: "w-input",
                },
                'provider': {
                    type: "w-input",
                },
                'model': {
                    type: "w-input",
                },
                'input_hash': {
                    type: "w-input",
                },
                'error_message': {
                    type: "w-input",
                },
                'prompt_tokens': {
                    type: "w-input",
                },
                'completion_tokens': {
                    type: "w-input",
                },
                'total_tokens': {
                    type: "w-input",
                },
                'cost': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'ai_run',
            type: "v-list",
            actions: [
                // 'action-insert',
                // 'action-edit',
                // 'action-delete',
                // 'action-delete-selected',
            ],
            actionsConfig: {},
            fields: [
                'id',
                'user_id',
                'feature_key',
                'status',
                'provider',
                'model',
                'prompt_tokens',
                'completion_tokens',
                'total_tokens',
                'cost',
                'feature_data',
                'input_hash',
                'error_message',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'ai_run',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'user_id',
                'feature_key',
                'feature_data',
                'status',
                'provider',
                'model',
                'input_hash',
                'error_message',
                'prompt_tokens',
                'completion_tokens',
                'total_tokens',
                'cost'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'user_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'feature_key': {
                    type: "w-input",
                },
                'feature_data': {
                    type: "w-input",
                    inputType: "date",
                },
                'status': {
                    type: "w-input",
                },
                'provider': {
                    type: "w-input",
                },
                'model': {
                    type: "w-input",
                },
                'input_hash': {
                    type: "w-input",
                },
                'error_message': {
                    type: "w-input",
                },
                'prompt_tokens': {
                    type: "w-input",
                },
                'completion_tokens': {
                    type: "w-input",
                },
                'total_tokens': {
                    type: "w-input",
                },
                'cost': {
                    type: "w-input",
                }
            }

        },
    }
}
