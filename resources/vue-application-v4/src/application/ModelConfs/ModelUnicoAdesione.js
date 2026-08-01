import cs from "@cupparis-lib";

export default () => {
    return {
        modelName: 'unico_adesione',
        search: {
            modelName: 'unico_adesione',
            type: "v-search",
            afterDraw() {

                var that = this;

                if (that.getWidget('aderito_id') && that.getWidget('sede_operativa_id')) {
                    that.getWidget('aderito_id').change();
                }
            },
            fields: [
                'aderito_id',
                'aderente_id',
                'natura_relazione_id',
                'sede_operativa_id',
                'qualifica',
                'annotazioni',
                'data_iscrizione_da',
                'data_iscrizione_a',
                'cessati',
                'data_dimissioni_da',
                'data_dimissioni_a',
            ],
            advancedFields: [
                // 'data_iscrizione_da',
                // 'data_iscrizione_a',
                // 'cessati',
                // 'data_dimissioni_da',
                // 'data_dimissioni_a',
            ],
            fieldsConfig: {
                'cessati' : {
                  type: 'w-select',
                    // defaultValue: 0,
                },
                'qualifica': {
                    type: 'w-select',
                },
                'aderito_id': {
                    type: "w-select",
                    change(e) {
                        var v = e ? e.value : this.getValue();
                        var view = this.viewInstance;
                        var sedi = view.metadata.sedi;
                        var sediOrg = sedi[v] || {
                            'options': {},
                            'options_order': [],
                        };
                        console.log("CHANGE", sedi, sediOrg);
                        view.getWidget('sede_operativa_id').setDomainValues(sediOrg.options, sediOrg.options_order);
                    }
                },
                'natura_relazione_id': {
                    type: "w-select",
                },
                'aderente_id': {
                    type: "w-autocomplete",
                    defaultValue: -1,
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
                'sede_operativa_id': {
                    type: "w-select",
                },
                'data_iscrizione_da': {
                    type: 'w-input',
                    inputType: 'date',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'data_iscrizione_a': {
                    type: 'w-input',
                    inputType: 'date',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'data_dimissioni_da': {
                    type: 'w-input',
                    inputType: 'date',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                },
                'data_dimissioni_a': {
                    type: 'w-input',
                    inputType: 'date',
                    layout: {
                        colClass: 'col-span-12 lg:col-span-3'
                    }
                }

            },
            actionsConfig: {},
            searchWithButton: true,
            basicSearch: false,

        },

        exportSearch: {
            type: 'v-search',
            modelName: 'unico_adesione',
            foormName: 'search',
            listSearchParams: {},
            searchLabel: 'Verranno esportate le adesioni selezionate precedentemente in vari formati. &Egrave; ' +
                'possibile scegliere quale indirizzo dell\'anagrafica utilizzare. L\'ordinamento è sempre organizzazione, sede operativa, azienda. ' +
                'Se una anagrafica non ha quel tipo di indirizzo verr&agrave; scartata. Queste aggiunte non si applicano ' +
                'all\'esportazione per Hubfarm.',
            actions: [
                'action-export-csv',
                // 'action-export-csv-banche',
                'action-export-pdf-list',
                'action-export-pdf-etichette',
                'action-export-hubfarm',
                'action-export-hubfarm-deleghe',
            ],
            searchLabelClass: 'text-justify!',
            actionsConfig: {
                'action-export-csv': {
                    execute(event) {
                        let tA = this;
                        return new Promise(function (resolve, reject) {
                            tA._exportCsv(function (esito) {
                                console.log('save back Event', event, esito);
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
                        var r = that.viewInstance.createRoute(that.routeName)
                        r.setValues({
                            //ROUTE CODE
                            'actionName': 'csv-export',
                            'modelName': that.viewInstance.modelName,
                            'foormType': 'list',
                            //ROUTE SENZA CODE
                            'foorm': that.viewInstance.modelName,
                            'foormtype': 'list',
                        })
                        r.setParams(that.viewInstance.listSearchParams);
                        r.setParam('csvType', that.csvType)
                        //r.setParam('s_ordinamento', that.viewInstance.getWidget('ordinamento').getValue())
                        r.setParam('s_tipologia_indirizzo', that.viewInstance.getWidget('tipologia_indirizzo').getValue())
                        that.viewInstance.waitStart(that.startMessage)
                        cs.Server.route(r, function (json) {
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
                            //let prefix = cs.CrudVars.useApi?'/api':'';
                            //document.location.href = prefix + json.result.link
                            if (that.blob) {
                                let filename = json.result[that.nameField] ? json.result[that.nameField] : 'file.pdf';
                                cs.CrudHelpers.createRuntimeDownload(json.result[that.contentField], json.result[that.mimeField], filename);
                            } else {
                                var anchor = document.createElement('a');
                                anchor.href = json.result.link;
                                anchor.target = "_blank";
                                anchor.click();
                            }
                            callback(true)
                            //console.log(json)
                        })

                        //console.log('r', r)
                    },
                    actionType: 'collection',
                    icon: 'fa fa-file-csv',
                    text: 'Csv',
                    css: 'p-button-sm p-button-text p-button-secondary',
                    csvType: 'default',
                    routeName: 'csv-exporta',
                    // routeName: 'foormaction_queue_record',
                    startMessage: 'Generazione csv in corso...',
                    blob: true,
                    contentField: 'content',
                    mimeField: 'mime',
                    nameField: 'name',
                },

                'action-export-pdf-list': {
                    execute(event) {
                        let tA = this;
                        return new Promise(function (resolve, reject) {
                            tA._exportPdf(function (esito) {
                                console.log('save back Event', event, esito);
                                if (esito) {
                                    resolve();
                                } else {
                                    reject();
                                }

                            })
                        })
                    },
                    _exportPdf(callback) {
                        var that = this
                        console.log('export pdf adesioni lista', that.routeName, that.modelData, that.viewInstance.listSearchParams)
                        var r = that.viewInstance.createRoute(that.routeName)
                        let foormPk = that.modelData[that.viewInstance.primaryKey];
                        let routeValues = {
                            'foorm': that.viewInstance.modelName,
                            'foormtype': that.foormType,
                        }

                        if (foormPk) {
                            routeValues['foormpk'] = foormPk
                        }
                        r.setValues(routeValues)
                        r.setParams(that.viewInstance.listSearchParams);
                        r.setParam('pdfType', that.pdfType)
                        //r.setParam('s_ordinamento', that.viewInstance.getWidget('ordinamento').getValue())
                        r.setParam('s_tipologia_indirizzo', that.viewInstance.getWidget('tipologia_indirizzo').getValue())
                        that.viewInstance.waitStart(that.startMessage)
                        cs.Server.route(r, function (json) {
                            that.viewInstance.waitEnd()
                            if (json.error) {
                                that.viewInstance.errorDialog(json.msg)
                                callback(false);
                                return
                            }
                            if (that.blob) {
                                let filename = json.result[that.nameField] ? json.result[that.nameField] : 'file.pdf';
                                cs.CrudHelpers.createRuntimeDownload(json.result[that.contentField], json.result[that.mimeField], filename);
                            } else {
                                let prefix = cs.CrudVars.useApi ? '/api' : '';
                                document.location.href = prefix + json.result.link
                            }
                            callback(true);
                            //console.log(json)
                        })
                    },
                    actionType: 'global',
                    icon: 'fa fa-file-pdf',
                    text: 'Pdf',
                    css: 'p-button-sm p-button-text p-button-secondary',
                    pdfType: 'list',
                    routeName: 'pdf-exporta',
                    startMessage: 'Generazione pdf in corso...',
                    blob: true,
                    contentField: 'content',
                    mimeField: 'mime',
                    nameField: 'name',
                    foormType: 'list',
                },
                'action-export-pdf-etichette': {
                    execute(event) {
                        let tA = this;
                        return new Promise(function (resolve, reject) {
                            tA._exportPdf(function (esito) {
                                console.log('save back Event', event, esito);
                                if (esito) {
                                    resolve();
                                } else {
                                    reject();
                                }

                            })
                        })
                    },
                    _exportPdf(callback) {
                        var that = this
                        console.log('export pdf adesioni etichette', that.routeName, that.modelData, that.viewInstance.listSearchParams)
                        var r = that.viewInstance.createRoute(that.routeName)
                        let foormPk = that.modelData[that.viewInstance.primaryKey];
                        let routeValues = {
                            'foorm': that.viewInstance.modelName,
                            'foormtype': that.foormType,
                        }

                        if (foormPk) {
                            routeValues['foormpk'] = foormPk
                        }
                        r.setValues(routeValues)
                        r.setParams(that.viewInstance.listSearchParams);
                        r.setParam('pdfType', that.pdfType)
                        //r.setParam('s_ordinamento', that.viewInstance.getWidget('ordinamento').getValue())
                        r.setParam('s_tipologia_indirizzo', that.viewInstance.getWidget('tipologia_indirizzo').getValue())
                        that.viewInstance.waitStart(that.startMessage)
                        cs.Server.route(r, function (json) {
                            that.viewInstance.waitEnd()
                            if (json.error) {
                                that.viewInstance.errorDialog(json.msg)
                                callback(false);
                                return
                            }
                            if (that.blob) {
                                let filename = json.result[that.nameField] ? json.result[that.nameField] : 'file.pdf';
                                cs.CrudHelpers.createRuntimeDownload(json.result[that.contentField], json.result[that.mimeField], filename);
                            } else {
                                let prefix = cs.CrudVars.useApi ? '/api' : '';
                                document.location.href = prefix + json.result.link
                            }
                            callback(true);
                            //console.log(json)
                        })
                    },
                    actionType: 'global',
                    icon: 'fa fa-file-pdf',
                    text: 'Etichette',
                    css: 'p-button-sm p-button-text p-button-secondary',
                    pdfType: 'etichette',
                    routeName: 'pdf-exporta',
                    startMessage: 'Generazione pdf in corso...',
                    blob: true,
                    contentField: 'content',
                    mimeField: 'mime',
                    nameField: 'name',
                    foormType: 'list',
                },

                'action-export-hubfarm': {
                    execute(event) {
                        let tA = this;
                        return new Promise(function (resolve, reject) {
                            tA._exportCsv(function (esito) {
                                console.log('save back Event', event, esito);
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
                        var r = that.viewInstance.createRoute(that.routeName)
                        r.setValues({
                            //ROUTE CODE
                            'actionName': 'hubfarm-export',
                            'modelName': that.viewInstance.modelName,
                            'foormType': 'list',
                        })
                        r.setParams(that.viewInstance.listSearchParams);
                        r.setParam('deleghe', false)
                        that.viewInstance.waitStart(that.startMessage)
                        cs.Server.route(r, function (json) {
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
                            //let prefix = cs.CrudVars.useApi?'/api':'';
                            //document.location.href = prefix + json.result.link
                            if (that.blob) {
                                let filename = json.result[that.nameField] ? json.result[that.nameField] : 'file.pdf';
                                cs.CrudHelpers.createRuntimeDownload(json.result[that.contentField], json.result[that.mimeField], filename);
                            } else {
                                var anchor = document.createElement('a');
                                anchor.href = json.result.link;
                                anchor.target = "_blank";
                                anchor.click();
                            }
                            callback(true)
                            //console.log(json)
                        })

                        //console.log('r', r)
                    },
                    actionType: 'collection',
                    icon: 'fas fa-file-archive',
                    text: 'Hubfarm',
                    css: 'p-button-sm p-button-text p-button-secondary',
                    csvType: 'default',
                    routeName: 'foormaction_record',
                    startMessage: 'Generazione lista hubfarm in corso...',
                    blob: true,
                    contentField: 'content',
                    mimeField: 'mime',
                    nameField: 'name',
                },
                'action-export-hubfarm-deleghe': {
                    execute(event) {
                        let tA = this;
                        return new Promise(function (resolve, reject) {
                            tA._exportCsv(function (esito) {
                                console.log('save back Event', event, esito);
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
                        var r = that.viewInstance.createRoute(that.routeName)
                        r.setValues({
                            //ROUTE CODE
                            'actionName': 'hubfarm-export',
                            'modelName': that.viewInstance.modelName,
                            'foormType': 'list',
                        })
                        r.setParams(that.viewInstance.listSearchParams);
                        r.setParam('deleghe', true)
                        that.viewInstance.waitStart(that.startMessage)
                        cs.Server.route(r, function (json) {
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
                            //let prefix = cs.CrudVars.useApi?'/api':'';
                            //document.location.href = prefix + json.result.link
                            if (that.blob) {
                                let filename = json.result[that.nameField] ? json.result[that.nameField] : 'file.pdf';
                                cs.CrudHelpers.createRuntimeDownload(json.result[that.contentField], json.result[that.mimeField], filename);
                            } else {
                                var anchor = document.createElement('a');
                                anchor.href = json.result.link;
                                anchor.target = "_blank";
                                anchor.click();
                            }
                            callback(true)
                            //console.log(json)
                        })

                        //console.log('r', r)
                    },
                    actionType: 'collection',
                    icon: 'fas fa-file-archive',
                    text: 'Hubfarm con deleghe',
                    css: 'p-button-sm p-button-text p-button-secondary',
                    csvType: 'default',
                    routeName: 'foormaction_record',
                    startMessage: 'Generazione lista hubfarm in corso...',
                    blob: true,
                    contentField: 'content',
                    mimeField: 'mime',
                    nameField: 'name',
                },



            },

            fields: [
                'tipologia_indirizzo',
                // 'ordinamento',
            ],
            fieldsConfig: {

                'tipologia_indirizzo': {

                    type: 'w-select',
                    // divider: 'before',
                    // dividerContent: 'Filtri per stampe e csv',
                    // dividerClass: 'col-span-12',
                },
                'ordinamento': {
                    type: 'w-select',
                },

            },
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
                'action-export',
            ],
            actionsConfig: {
                'action-export': {
                    actionType: 'collection',
                    title: 'Export',
                    buttonClass: 'p-button-outlined p-button-success',
                    icon: 'fa fa-download',
                    text: 'Export',
                    json: null,
                    autoreloadView: false,

                    execute() {
                        let that = this;
                        let conf = cs.CrudVars.modelConfs.ModelUnicoAdesione().exportSearch;
                        // console.log("VIEWINSTANCE ADESIONE POPUP1::::", that.manageInstance.getViewList(), that.manageInstance.getViewList().route.getParams(true));//, conf.viewInstance.manageInstance, conf.manageInstance);
                        conf.listSearchParams = that.manageInstance.getViewList().route.getParams(true);
                        // console.log("VIEWINSTANCE ADESIONE POPUP::::", that.manageInstance().getViewSearch());//, conf.viewInstance.manageInstance, conf.manageInstance);
                        cs.CrudCore.componentDialog('v-search', conf, 'Export adesioni');
                    },

                    disabled() {

                        return this.modelData.length <= 0;
                    }
                },

            },
            fields: [
                'id',
                'attachments',
                'aderente',
                'natura_relazione',
                'aderito',
                'data_iscrizione',
                'data_dimissioni',
                'sede_operativa',
                // 'aderente',
            ],
            fieldsConfig: {
                data_iscrizione: {
                    type: 'w-date-text'
                },
                data_dimissioni: {
                    type: 'w-date-text'
                },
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

                if (that.getWidget('aderito_id') && that.getWidget('sede_operativa_id')) {
                    that.getWidget('aderito_id').change();
                }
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

                        var v = e ? e.value : this.getValue();
                        var view = this.viewInstance;
                        var sedi = view.metadata.sedi;
                        var sediOrg = sedi[v] || {};
                        console.log("CHANGE", sedi, sediOrg);
                        view.getWidget('sede_operativa_id').setDomainValues(sediOrg.options, sediOrg.options_order);
                    }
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
