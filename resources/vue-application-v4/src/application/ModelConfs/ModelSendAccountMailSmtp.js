export default () => {
    return {
        //editComponentName: 'v-send-account-edit',
        modelName: 'send_account_mail_smtp',
        search: {
            modelName: 'send_account_mail_smtp',
            type: "v-search",
            fields: [
                'type',
            ],
            fieldsConfig: {
                'type': {
                    type: "w-select",
                },
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'send_account_mail_smtp',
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
                'type',
                'sender',
                'displayed_name',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'send_account_mail_smtp',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                //'type',
                'sender',
                'displayed_name',
                'host',
                'port',
                'username',
                'password',
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'type': {
                    type: "w-select",
                },
                'sender': {
                    type: "w-input",
                },
                'displayed_name': {
                    type: "w-input",
                },
                'connection_info': {
                    type: "w-textarea",
                },
                'port' : {
                    type: "w-select",
                },
                'password': {
                    type: "w-input",
                    inputType: 'password',
                }
            }

        },
    }
}
