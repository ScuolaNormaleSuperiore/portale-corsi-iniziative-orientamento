import cs from "cupparis-primevue";
import CrudHelpers from "cupparis-primevue/src/lib/CrudHelpers";

function humanizeEventoTipo(value) {
    if (!value) {
        return '';
    }
    return String(value)
        .replace(/_/g, ' ')
        .replace(/^./, (char) => char.toUpperCase());
}

function updateEventoLuogoLinkVisibility(viewInstance, tipo) {
    const value = tipo || 'in_presenza';
    const showLuogo = value === 'in_presenza' || value === 'ibrido';
    const showLink = value === 'online' || value === 'ibrido';

    if (showLuogo) {
        viewInstance.showWidget('luogo');
    } else {
        viewInstance.hideWidget('luogo');
    }

    if (showLink) {
        viewInstance.showWidget('link');
    } else {
        viewInstance.hideWidget('link');
    }
}

export default () => {
    return {
    modelName : 'evento',
    search: {
        type: 'v-search',
        modelName : 'evento',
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
        modelName : 'evento',
        actions : [
            'action-insert',
            'action-edit',
            'action-delete',
            // 'action-delete-selected',
        ],
        fields: [
            'picture',
			'data',
			'orario',
			'titolo_it',
			'sottotitolo_it',
			'luogo',
			'tipo',
			'attivo',
			'evidenza',

        ],
        fieldsConfig: {
            'picture' : {
                type : "w-custom",
                ready() {
                    var that = this;
                    var urlPrefix = import.meta.env.VITE_APP_TARGET || '';
                    var url = urlPrefix + '' + CrudHelpers.addBearerTokenToUrl(that.modelData.picture);

                    var style = "background-image: url(\"" + url + "\") !important;";
                    //+ "background-color: red;";

                    //[style]="'background-image:url('+getImage(element.id)+')'"
                    that.value = "<div class='w-[5rem] h-[4rem] m-auto bg-contain bg-no-repeat' " +
                        // ":style=\"{ 'background-image': url('" + url + "') }\" " +
                        //":style=\"{ 'background-image': url('" + url + "') }\" " +
                        "style='" + style + "' >&nbsp;" +
                        // "<img class='w-full' src='/api" + CrudHelpers.addBearerTokenToUrl(url) + "'/>" +
                        "</div>";
                },
            },
			'data' : {
                type : "w-date-text",
			},
			'orario' : {
                type : "w-text",
			},
			'titolo_it' : {
                type : "w-text",
			},
			evidenza: {
				type: 'w-select',
				modelName: 'evento',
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
                        modelName: 'evento'
                    })
					r.setParams({
						field: 'evidenza',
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
			'sottotitolo_it' : {
                type : "w-text",
			},
			'slug_it' : {
                type : "w-text",
			},
			'data_fine' : {
                type : "w-text",
			},
			'luogo' : {
                type : "w-text",
			},
			'tipo' : {
                type : "w-text",
                ready() {
                    this.value = humanizeEventoTipo(this.value);
                },
			},
			'attivo' : {
                type : "w-swap",
                modelName : 'evento',
                //switchClass: 'form-switch-danger banned',
                //dataSwitched : true,
			},


        },
        orderFields : {
			'data' : 'data',
			'orario' : 'orario',
			'titolo_it' : 'titolo_it',
			'sottotitolo_it' : 'sottotitolo_it',
			'slug_it' : 'slug_it',
			'data_fine' : 'data_fine',
			'luogo' : 'luogo',
			'tipo' : 'tipo',
			'attivo' : 'attivo',
			'evidenza' : 'evidenza',

        }

    },
    edit: {
        type: 'v-edit',
        modelName : 'evento',
        actions : ['action-save','action-save-back','action-back'],
        fields: [
			'titolo_it',
			'sottotitolo_it',
			'data',
			'orario',
			'data_fine',
			'attivo',
			'evidenza',
			'tipo',
			'luogo',
			'link',
			'sezioni',
			'fotos',
			'attachments',

        ],
        fieldsConfig: {
			'data' : {
                type : "w-input",
				inputType : 'date',
                layout : {
                    colClass: 'col-span-12 lg:col-span-4',
                }
			},
			'orario' : {
                type : "w-input",
                layout : {
                    colClass: 'col-span-12 lg:col-span-4',
                }

            },
			'titolo_it' : {
                type : "w-input",
			},
			'sottotitolo_it' : {
                type : "w-input",
			},
			'slug_it' : {
                type : "w-input",
			},
			'data_fine' : {
                type : "w-input",
				inputType : 'date',
                layout : {
                    colClass: 'col-span-12 lg:col-span-4',
                }
			},
			'tipo' : {
                type : "w-select",
                change() {
                    updateEventoLuogoLinkVisibility(this.viewInstance, this.getValue());
                },
                ready() {
                    updateEventoLuogoLinkVisibility(this.viewInstance, this.getValue());
                },
                layout : {
                    colClass: 'col-span-12 lg:col-span-3',
                }
			},
			'luogo' : {
                type : "w-input",
                layout : {
                    colClass: 'col-span-12 lg:col-span-4',
                }
			},
			'link' : {
                type : "w-input",
                hiddenWidget: true,
                layout : {
                    colClass: 'col-span-12 lg:col-span-5',
                }
			},
			'attivo' : {
                type : "w-radio",
                //domainValues : [],
                //domainValuesOrder : [],
			},
			'evidenza' : {
                type : "w-select",
                //domainValues : [],
                //domainValuesOrder : [],
			},


            attachments : {
                type :'w-hasmany',

                hasmanyConf : {
                    langContext : 'evento.fields.attachments',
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
                            modelName : 'evento',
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
                            modelName : 'evento',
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
                }
            },
            sezioni : {
                label: '',
                type :'w-hasmany',
                divider: 'before',
                dividerClass: 'text-primary-700 my-5',
                dividerContentClass: 'font-bold border-1 p-2',
                dividerContent: 'Le sezioni dell\'evento',
                sortable: true,
                orderKey: 'ordine',
                hasmanyConf : {
                    // name : 'sezioni',
                    // modelName: 'sezione_contenuto',
                    langContext : 'sezione_contenuto.fields',
                    fields : [
                        'id','nome_it','contenuto_it','status'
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
