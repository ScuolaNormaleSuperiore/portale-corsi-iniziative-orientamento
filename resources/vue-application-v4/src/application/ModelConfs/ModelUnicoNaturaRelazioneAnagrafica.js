export default () => {
    return {
        modelName: 'unico_natura_relazione_anagrafica',
        search: {
            modelName: 'unico_natura_relazione_anagrafica',
            type: "v-search",
            fields: [
                'categoria'
            ],
            fieldsConfig: {
                'categoria': {
                    type: "w-select",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,

        },

        list: {
            modelName: 'unico_natura_relazione_anagrafica',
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
                'attachments',
                'codice',
                'descrizione',
                'categoria',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                attachments: {
                    type: 'w-attachments',
                },

            },
            orderFields: {}

        },

        edit: {
            modelName: 'unico_natura_relazione_anagrafica',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'codice',
                'descrizione',
                'categoria',
                'tipo_servizio',
                'settore_id',
                'attachments'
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
                'categoria': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-6 md:col-span-4'
                    },
                    change() {
                        var v = this.value;
                        var view = this.viewInstance;
                        switch (v) {
                            case 'servizio':
                                view.showWidget('tipo_servizio');
                                view.showWidget('settore_id');
                                break;
                            default:
                                view.hideWidget('tipo_servizio');
                                view.hideWidget('settore_id');
                                break;
                        }
                    },
                    ready() {
                        var that = this;
                        that.change();
                        // console.log("EMIT AG::: ", that, that.viewInstance, that.viewInstance.getWidget('area_geografica_riferimento'));
                        // cs.CrudCore.event().emit('ag', {'value': that.value});
                    }

                },
                'settore_id': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-6 md:col-span-4'
                    }

                },
                'tipo_servizio': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-6 md:col-span-4'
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
                                modelName: 'unico_natura_relazione_anagrafica',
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
