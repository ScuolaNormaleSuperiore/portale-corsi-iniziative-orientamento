export default () => {
    return {
        modelName: 'comunicazione',
        search: {
            modelName: 'comunicazione',
            type: "v-search",
            fields: [
                'tipo',
                'destinatari',
                'oggetto',
                'corpo',
                'send_account_id',
                'da_inviare',
                'template'
            ],
            fieldsConfig: {
                'tipo': {
                    type: "w-input",
                },
                'destinatari': {
                    type: "w-input",
                },
                'oggetto': {
                    type: "w-input",
                },
                'corpo': {
                    type: "w-input",
                },
                'send_account_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'da_inviare': {
                    type: "w-input",
                },
                'template': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'comunicazione',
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

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'comunicazione',
            type: "v-edit",
            actions: ['action-save'],
            actionsConfig: {},
            fields: [
                'id',
                'tipo',
                'destinatari',
                'oggetto',
                'send_account_id',
                'corpo',
                'messaggio_preimpostato',
                // 'da_inviare',
                // 'template',
                // 'info',
                'attachments'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'tipo': {
                    type: "w-hidden",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'destinatari': {
                    type: "w-textarea",
                    layout: {
                        colClass: 'col-span-12'
                    }
                },
                'oggetto': {
                    type: "w-input",
                },
                'send_account_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'corpo': {
                    type: "w-textarea",
                    layout: {
                        colClass: 'col-span-12 lg:col-span-8'
                    }
                },
                'messaggio_preimpostato': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-12 lg:col-span-4'
                    },
                    change(e) {
                        var v = e ? e.value : this.getValue();
                        let that = this;
                        let messaggi  = that.viewInstance.metadata.messaggi;
                        let messaggio = messaggi[v];
                        console.log("E MSG",e,messaggio);
                        that.viewInstance.getWidget('corpo').setValue(messaggio);

                    }
                },
                'template': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'attachments': {
                    type: 'w-hasmany',
                    layout: {
                        'colClass': 'col-span-12',
                        labelPosition: 'none',
                    },
                    label: 'Allegati',

                    displayTitle: true,
                    hasmanyConf: {
                        fields: [
                            'id',
                            'nome',
                            'resource',
                            'status'
                        ],
                        fieldsConfig: {
                            resource: {
                                type: 'w-upload-ajax',
                                //extensions : ['csv','xls'],
                                maxFileSize: '2M',
                                ajaxFields: {
                                    field: 'attachments|resource',
                                    //resource_type : 'attachment'
                                },
                                modelName: 'comunicazione',
                                previewConf: {
                                    iconSize: 'fa-3x'
                                },
                                label: ''
                            },
                            status: {
                                type: 'w-hidden',
                            },
                            id: {
                                type: 'w-hidden',
                            },
                            nome: {
                                type: 'w-input',
                                inputType: 'text',
                            },
                        }
                    }
                }
            }

        },
    }
}
