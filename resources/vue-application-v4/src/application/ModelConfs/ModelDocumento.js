import Server from "@cupparis-lib/lib/Server";
import CrudHelpers from "@cupparis-lib/lib/CrudHelpers";

export default () => {
    return {
        modelName: 'documento',
        search: {
            modelName: 'documento',
            type: "v-search",
            fields: [],
            fieldsConfig: {
                'titolo': {
                    type: "w-input",
                },
                'testo': {
                    type: "w-input",
                },
                'ai_tags': {
                    type: "w-input",
                },
                'sentiment': {
                    type: "w-input",
                },
                'summary': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'documento',
            type: "v-list",
            actions: [
                'action-insert',
                'action-edit',
                'action-delete',
                'action-delete-selected',
                'action-ai-call',
            ],
            actionsConfig: {
                'action-ai-call': {
                    execute(event) {
                        let tA = this;
                        return new Promise(function (resolve, reject) {
                            tA._exportCsv(function (esito) {
                                console.log('AI Event', event, esito);
                                if (esito) {
                                    resolve();
                                } else {
                                    reject();
                                }

                            })
                        })
                        //this._save(callback)
                    },
                    _exportCsv(callback) {
                        var that = this
                        var r = that.viewInstance.createRoute(that.routeName);
                        let pk = this.modelData[this.viewInstance.primaryKey];
                        r.setValues({
                            'actionName': 'ai-call',
                            'modelName': that.viewInstance.modelName,
                            'foormType': 'list',
                            'foormPk': pk
                        })
                        r.setParams(that.viewInstance.getParams());
                        r.setParam('aiCallType', that.aiCallType)
                        that.viewInstance.waitStart(that.startMessage)
                        Server.route(r, function (json) {
                            that.viewInstance.waitEnd()
                            if (json.error) {
                                that.viewInstance.errorDialog(json.msg)
                                callback(false)
                                return
                            }

                            //CON CODE
                            // cs.CrudCore.messageDialog('Esportazione CSV inserita nei lavori in background');
                            // callback(true);

                            //SENZA CODE
                            //let prefix = CrudVars.useApi?'/api':'';
                            //document.location.href = prefix + json.result.link
                            that.viewInstance.reload();
                            callback(true)
                            //console.log(json)
                        })

                        //console.log('r', r)
                    },
                    actionType: 'record',
                    icon: 'fas fa-robot',
                    text: 'Chiamata AI',
                    css: 'p-button-sm p-button-text p-button-secondary',
                    csvType: 'default',
                    routeName: 'foormaction_record',
                    // routeName: 'foormaction_queue_record',
                    startMessage: 'Chiamata AI in corso...',
                    aiCallType: 'summary',

                }
            },
            fields: [
                'id',
                'attachments',
                'fotos',
                'titolo',
                // 'testo',
                'ai_tags',
                'sentiment',
                'summary'

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'fotos': {
                    type: "w-images",
                },
                'attachments': {
                    type: "w-attachments",
                }
            },
            orderFields: {
                'fotos': 'fotos'
            }

        },

        edit: {
            modelName: 'documento',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'titolo',
                'testo',
                // 'ai_tags',
                // 'sentiment',
                // 'summary',
                'fotos',
                'attachments'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'titolo': {
                    type: "w-input",
                },
                'testo': {
                    type: "w-textarea",
                    layout: {
                        colClass: 'col-span-12'
                    }
                },
                'ai_tags': {
                    type: "w-input",
                },
                'sentiment': {
                    type: "w-input",
                },
                'summary': {
                    type: "w-input",
                },
                'fotos': {
                    type: 'w-hasmany',
                    layout: {
                        'colClass': 'col-span-12',
                        labelPosition: 'none',
                    },
                    label: 'Foto',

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
                                    field: 'fotos|resource',
                                    //resource_type : 'attachment'
                                },
                                modelName: 'documento',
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
                                modelName: 'documento',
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
