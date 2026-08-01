import cs from "@cupparis-lib";

export default () => {
    return {
        title: 'Servizi ricevuti',
        modelName: 'unico_servizio',
        search: {
            modelName: 'unico_servizio',
            type: "v-search",
            fields: [
                'aderito_id',
                'natura_relazione_id'
            ],
            fieldsConfig: {
                'aderito_id': {
                    type: "w-select",
                },
                'natura_relazione_id': {
                    type: "w-select",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,
            basicSearch: false,

        },

        list: {
            modelName: 'unico_servizio',
            type: "v-list",
            actions: [
                'action-insert',
                'action-edit',
                'action-delete',
                'action-delete-selected',
            ],
            actionsConfig: {},
            headerClass: 'lg:flex-col!',
            fields: [
                'id',
                'attachments',
                'natura_relazione',
                'aderito',
                'sede_operativa',
                // 'aderente',
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                attachments: {
                    type: 'w-attachments',
                },
                natura_relazione: {
                    type: 'w-belongsto',
                    labelFields: [
                        'descrizione'
                    ],
                },
                aderito: {
                    type: 'w-custom',
                    ready() {
                        this.value = this.modelData.aderito.denominazione;
                    }
                },
                aderente: {
                    type: 'w-custom',
                    ready() {
                        this.value = this.modelData.aderente.denominazione;
                    }
                },
                sede_operativa: {
                    type: 'w-custom',
                    ready() {
                        this.value = this.modelData.sede_operativa.descrizione;
                    }
                }



            },
            orderFields: {}

        },

        edit: {
            modelName: 'unico_servizio',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            afterDraw() {

                var that = this;

                setTimeout(function () {
                    console.log("TIMEOUTTTTT", that.getWidget('aderito_id').getValue());
                    if (that.getWidget('aderito_id')) {
                        that.getWidget('aderito_id').change();
                    }
                },100)

            },
            fields: [
                'id',
                'aderito_id',
                'sede_operativa_id',
                'aderente_id',
                'natura_relazione_id',
                'matricola',
                'data_iscrizione',
                'data_variazione',
                'data_dimissioni',
                'status',
                'data_status',
                'blocco_amministrativo',
                'annotazioni',
                'attachments'
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                'aderito_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    },
                    change(e) {
                        console.log("CHANGE1", e);
                        var v = e ? e.value : this.getValue();
                        var view = this.viewInstance;
                        var sedi = view.metadata.sedi;
                        var sediOrg = sedi[v] || {};
                        console.log("CHANGE", sedi, sediOrg);
                        view.getWidget('sede_operativa_id').setDomainValues(sediOrg.options, sediOrg.options_order);
                    }
                },
                'aderente_id': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    },
                },
                'natura_relazione_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'sede_operativa_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    }
                },
                'data_iscrizione': {
                    type: "w-input",
                    inputType: "date",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    }
                },
                'data_variazione': {
                    type: "w-input",
                    inputType: "date",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    }
                },
                'data_dimissioni': {
                    type: "w-input",
                    inputType: "date",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    }
                },
                'matricola': {
                    type: "w-input",
                },
                'annotazioni': {
                    type: "w-input",
                    layout: {
                        colClass: 'col-span-12',
                    }
                },
                'status': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    }
                },
                'data_status': {
                    type: "w-input",
                    inputType: "date",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    }
                },
                'blocco_amministrativo': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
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
                    limit: 1,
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
                                modelName: 'unico_servizio',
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
