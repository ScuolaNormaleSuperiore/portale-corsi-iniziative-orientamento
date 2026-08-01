import CrudCore from "@cupparis-lib/lib/CrudCore";
import cs from "@cupparis-lib";

export default () => {


    return {
        //editComponentName: 'v-send-account-edit',
        modelName: 'send_account',
        search: {
            modelName: 'send_account',
            type: "v-search",
            fields: [
                // 'type',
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
            modelName: 'send_account',
            type: "v-list",
            actions: [
                'action-insert',
                'action-edit',
                'action-delete',
                'action-delete-selected',
            ],
            actionsConfig: {

                'action-insert': {

                    execute() {
                        let that = this;
                        let options = this.viewInstance.metadata.fields?.type?.options;
                        let options_order = this.viewInstance.metadata.fields?.type?.options_order;
                        options = options || {'mail': 'mail'};
                        options_order = options_order || ['mail'];
                        let widgetConf = {
                            type: 'w-select',
                            domainValues: options,
                            domainValuesOrder: options_order,
                        };
                        cs.CrudCore.inputDialog("Scegli il tipo di account da configurare", 'mail', widgetConf, 'Scelta del tipo di account')
                            .then((risposta) => {
                                let modelName = 'model_send_account_' + risposta;
                                let url = '/manage/insert/' + CrudCore.pascalCase(modelName);
                                this.viewInstance.$router.push(url);
                            });
                    }
                },

                'action-edit': {
                    execute() {
                        let modelName = 'model_send_account_' + this.modelData.type;
                        let url = '/manage/edit/' + CrudCore.pascalCase(modelName) + '/' + this.modelData[this.viewInstance.primaryKey];
                        this.viewInstance.$router.push(url);
                    }
                }

            },
            fields: [
                'id',
                'type_string',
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
            modelName: 'send_account',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'type',
                'sender',
                'displayed_name',
                'connection_info'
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
                }
            }

        },
        editMailSmtp: {
            modelName: 'send_account_mail_smtp',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'type',
                'sender',
                'displayed_name',
                'host',
                'port',
                'username',
                'password',
                'pec',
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
                'port': {
                    type: "w-select",
                },
                'pec': {
                    type: "w-select",
                }
            }

        },
    }
}
