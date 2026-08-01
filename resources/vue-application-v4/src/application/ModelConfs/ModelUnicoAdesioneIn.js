import cs from "@cupparis-lib";
//import WBelongsto from "@templates/widgets/wBelongsto.vue";

export default () => {
    return {
        title: 'Adesioni ricevute',
        modelName: 'unico_adesione',
        search: {
            modelName: 'unico_adesione',
            type: "v-search",
            fields: [
                'aderente_id',
                'natura_relazione_id'
            ],
            fieldsConfig: {
                'aderente_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'unico_adesione',
                    viewType: 'edit',
                    labelFields: [
                        'denominazione',
                        'id',
                        'codice_fiscale',
                        'partita_iva',
                    ],
                    placeholder: "Digita alcune lettere di una anagrafica...",
                    // layout: {
                    //     colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    // }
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
            modelName: 'unico_adesione',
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
                //'aderito',
                'aderente',
                'natura_relazione',
                'sede_operativa',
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
            modelName: 'unico_adesione',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            afterDraw() {

                var that = this;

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
                },
                'aderente_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'unico_adesione',
                    viewType: 'edit',
                    labelFields: [
                        'denominazione',
                        'id',
                        'codice_fiscale',
                        'partita_iva',
                    ],
                    // extraBind: {
                    //     'placeholder': "Digita le iniziali di un comune...",
                    //     'dropdown': true,
                    // },
                    placeholder: "Digita alcune lettere di una anagrafica...",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                    }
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
                                modelName: 'unico_adesione',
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
