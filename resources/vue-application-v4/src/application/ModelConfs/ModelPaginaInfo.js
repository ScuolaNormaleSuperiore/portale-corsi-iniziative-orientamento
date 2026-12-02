import cs from "cupparis-primevue";

export default () => {
    return {
    modelName : 'pagina_info',
    search: {
        type: 'v-search',
        modelName : 'pagina_info',
        fields: [
			// 'titolo_it',

        ],
        fieldsConfig: {
			'titolo_it' : {
                type : "w-input",
			},

        },
        searchType: 'basic',
        searchLabel: false,
        // groups: {
        //     'g0': {
        //         fields: [
        //
        //         ],
        //     },
        //     'g1': {
        //         fields: [
        //
        //         ],
        //     }
        // },

    },
    list: {
        type: 'v-list',
        modelName : 'pagina_info',
        actions : [
            'action-insert',
            'action-edit',
            'action-delete',
            // 'action-delete-selected',
        ],
        fields: [
			'titolo_it',
			// 'sottotitolo_it',
			'ordine',
            // 'homepage',
			'attivo',

        ],
        fieldsConfig: {
			'titolo_it' : {
                type : "w-text",
			},
			'sottotitolo_it' : {
                type : "w-text",
			},
            ordine: {
                type: 'w-select',
                modelName: 'pagina_info',
                oldValue: null,
                ready() {
                    this.oldValue = this.value;
                },
                change() {
                    let that = this;
                    let st = that.getValue();
                    if (st === that.oldValue) {
                        return;
                    }

                    let r = that.createRoute('set');
                    r.setValues({
                        modelName: 'pagina_info'
                    })
                    r.setParams({
                        field: 'ordine',
                        value: st,
                        id: that.modelData.id,
                    })
                    cs.Server.route(r, function (json) {
                        console.debug('json', json)
                        if (json.error) {
                            cs.CrudCore.alertError(json.msg);
                            return;
                        }
                        that.viewInstance.reload();
                    })

                }
            },

            'attivo' : {
                type : "w-swap",
                modelName : 'pagina_info',
                //switchClass: 'form-switch-danger banned',
                //dataSwitched : true,
			},
            'homepage' : {
                type : "w-swap",
                modelName : 'pagina_info',
                //switchClass: 'form-switch-danger banned',
                //dataSwitched : true,
            },

        },
        orderFields : {
			'titolo_it' : 'titolo_it',
			'sottotitolo_it' : 'sottotitolo_it',
			'ordine' : 'ordine',
			'attivo' : 'attivo',

        }

    },
    edit: {
        type: 'v-edit',
        modelName : 'pagina_info',
        actions : ['action-save','action-save-back','action-back'],
        fields: [
			'titolo_it',
			//'sottotitolo_it',
			'ordine',
            'attivo',
            // 'homepage',
            'sezioni',
            'fotos',
            'attachments',

        ],
        fieldsConfig: {
            'attivo' : {
                type : "w-radio",
                layout : {
                    colClass: 'col-span-12 md:col-span-6',
                }
            },
            'homepage' : {
                type : "w-radio",
                layout : {
                    colClass: 'col-span-12 md:col-span-4',
                }
            },
			'titolo_it' : {
                type : "w-input",
                layout : {
                    colClass: 'col-span-12',
                }
			},
			'sottotitolo_it' : {
                type : "w-input",
			},
			'ordine' : {
                type : "w-select",
                layout : {
                    colClass: 'col-span-12 md:col-span-6',
                }
			},



            attachments : {
                type :'w-hasmany',

                hasmanyConf : {
                    langContext : 'pagina.fields.attachments',
                    fields : [
                        'id','nome','resource','status'
                    ],
                    fieldsConfig : {
                        resource : {
                            type : 'w-upload-ajax',
                            extensions : ['pdf','doc','docx'],
                            //extensions : ['csv','xls'],
                            maxFileSize : '2M',
                            ajaxFields : {
                                field : 'attachments|resource',
                                resource_type : 'attachment'
                            },
                            modelName : 'pagina_info',
                            previewConf:{
                                iconSize:'fa-3x'
                            },
                            label: 'File',
                        },
                        status: {
                            type: 'w-hidden',
                        },
                        id: {
                            type: 'w-hidden',
                        },
                    }
                }

            },
            fotos : {
                type :'w-hasmany',
                divider: 'before',
                dividerClass: 'text-primary-700 my-5',
                dividerContentClass: 'font-bold border-1 p-2',
                dividerContent: 'Foto e allegati',
                hasmanyConf : {
                    langContext : 'fotos.fields',
                    fields : [
                        'id','nome','resource','status'
                    ],
                    fieldsConfig : {
                        resource : {
                            type : 'w-upload-ajax',
                            extensions : ['jpg','png'],
                            //extensions : ['csv','xls'],
                            maxFileSize : '2M',
                            ajaxFields : {
                                field : 'fotos|resource',
                                resource_type : 'foto'
                            },
                            modelName : 'pagina_info',
                            previewConf:{
                                iconSize:'fa-3x'
                            },
                            label: 'File',
                        },
                        status: {
                            type: 'w-hidden',
                        },
                        id: {
                            type: 'w-hidden',
                        },
                        nome : {
                            type: 'w-input',
                            label: 'Alt text'
                        }
                    }
                },
                limit: 1,
            },
            sezioni : {
                label: '',
                type :'w-hasmany',
                divider: 'before',
                dividerClass: 'text-primary-700 my-5',
                dividerContentClass: 'font-bold border-1 p-2',
                dividerContent: 'Le sezioni della pagina',
                sortable: true,
                orderKey: 'ordine',
                hasmanyConf : {
                    // name : 'sezioni',
                    // modelName: 'sezione_contenuto',
                    langContext : 'sezione_contenuto.fields',
                    fields : [
                        'id','nome_it','contenuto_it','status', 'ordine',
                    ],
                    fieldsConfig : {
                        "contenuto_it" : {
                            type : 'w-tiptap',
                            layout : {
                                colClass: 'col-span-12',
                            }
                        },
                        status: {
                            type: 'w-hidden',
                        },
                        id: {
                            type: 'w-hidden',
                        },
                        ordine: {
                            type: 'w-hidden',
                        },
                    }
                },
                layout : {
                    colClass: 'col-span-12',
                }
            },
        }

    },

    }
}
