import cs from 'cupparis-primevue';
import moment from "moment";
import Server from "@cupparis-lib/lib/Server";
import CrudHelpers from "@cupparis-lib/lib/CrudHelpers";
import CrudVars from "@cupparis-lib/lib/CrudVars";

export default () => {
    return {
        modelName: 'unico_anagrafica',
        switchSearchAi: true,
        viewInModal : true,
        //autoUpdateHash: false,
        search: {
            modelName: 'unico_anagrafica',
            type: "v-search",
            basicSearchPlaceholder: 'Chiedi quali anagrafiche vuoi trovare alla nostra IA...',
            actions: ['action-search'],
            fields: [
                'qualifiche|id',
                'qualifiche_type',
                'categoria_id',
                'forma_pagamento_id',
                'note',
                'sesso',
                'natura_giuridica_id',
                'comune_residenza|provincia_id',
                'nazione_id',
                'comune_residenza_id',
                'banche|banca_id',
                'blocco_amministrativo',
                // 'tipologia_indirizzo',
                // 'ordinamento',
            ],
            fieldsConfig: {

                'tipologia_indirizzo': {

                    type: 'w-select',
                    divider: 'before',
                    dividerContent: 'Filtri per stampe e csv',
                    dividerClass: 'col-span-12',
                },
                'ordinamento': {
                    type: 'w-select',
                },
                'qualifiche|id': {
                    type: 'w-multi-select',
                    label: 'Qualifiche',
                    layout: {
                        colClass: 'col-span-12 md:col-span-9',
                    }
                },
                'qualifiche_type': {
                    type: 'w-select',
                    layout: {
                        colClass: 'col-span-12 md:col-span-3',
                    }
                },
                'categoria_id': {
                    type: 'w-select',
                },
                'forma_pagamento_id': {
                    type: 'w-select',
                },
                'sesso': {
                    type: 'w-select',
                },
                'natura_giuridica_id': {
                    type: 'w-select',
                },
                'comune_residenza|provincia_id': {
                    type: 'w-select',
                },
                'nazione_id': {
                    type: 'w-select',
                },
                'comune_residenza_id': {
                    type: 'w-select',
                },
                'banche|banca_id': {
                    type: 'w-select',
                },
                'blocco_amministrativo': {
                    type: 'w-select',
                },


            },
            advancedFields: [
                'categoria_id',
                'forma_pagamento_id',
                'note',
                'sesso',
                'natura_giuridica_id',
                'comune_residenza|provincia_id',
                'nazione_id',
                'comune_residenza_id',
                'banche|banca_id',
                'blocco_amministrativo',
                'divider-stampe',
                'tipologia_indirizzo',
                'ordinamento',
            ],
            actionsConfig: {},
            searchWithButton: true,

            // hasAdvancedSearch() {
            //     return true;
            // }
        },

        exportSearch: {
            type: 'v-search',
            modelName: 'unico_anagrafica',
            foormName: 'search',
            searchLabel: 'Verranno esportate le anagrafiche selezionate precedentemente in vari formati. &Egrave; ' +
                'possibile scegliere quale indirizzo dell\'anagrafica utilizzare e degli ordinamenti predefiniti. ' +
                'Se una anagrafica non ha quel tipo di indirizzo verr&agrave; scartata. Queste aggiunte non si applicano ' +
                'all\'esportazione delle banche di appoggio.',
            actions: [
                'action-export-csv',
                'action-export-csv-banche',
                'action-export-pdf-list',
                'action-export-pdf-etichette',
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
                        r.setParams(that.viewInstance.getParams());
                        r.setParam('csvType', that.csvType)
                        r.setParam('s_ordinamento', that.viewInstance.getWidget('ordinamento').getValue())
                        r.setParam('s_tipologia_indirizzo', that.viewInstance.getWidget('tipologia_indirizzo').getValue())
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
                            if (that.blob) {
                                let filename = json.result[that.nameField] ? json.result[that.nameField] : 'file.pdf';
                                CrudHelpers.createRuntimeDownload(json.result[that.contentField], json.result[that.mimeField], filename);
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

                'action-export-csv-banche': {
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
                            'foorm': that.viewInstance.modelName,
                            'foormtype': 'list'
                        })
                        r.setParams(that.viewInstance.getParams());
                        r.setParam('csvType', that.csvType)
                        r.setParam('s_ordinamento', that.viewInstance.getWidget('ordinamento').getValue())
                        r.setParam('s_tipologia_indirizzo', that.viewInstance.getWidget('tipologia_indirizzo').getValue())
                        that.viewInstance.waitStart(that.startMessage)
                        Server.route(r, function (json) {
                            that.viewInstance.waitEnd()
                            if (json.error) {
                                that.viewInstance.errorDialog(json.msg)
                                callback(false)
                                return
                            }
                            //let prefix = CrudVars.useApi?'/api':'';
                            //document.location.href = prefix + json.result.link
                            if (that.blob) {
                                let filename = json.result[that.nameField] ? json.result[that.nameField] : 'file.pdf';
                                CrudHelpers.createRuntimeDownload(json.result[that.contentField], json.result[that.mimeField], filename);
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
                    text: 'Banche',
                    css: 'p-button-sm p-button-text p-button-secondary',
                    csvType: 'banche',
                    routeName: 'csv-exporta',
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
                        console.log('export pdf here', that.routeName, that.modelData)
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
                        r.setParams(that.viewInstance.getParams());
                        r.setParam('pdfType', that.pdfType)
                        r.setParam('s_ordinamento', that.viewInstance.getWidget('ordinamento').getValue())
                        r.setParam('s_tipologia_indirizzo', that.viewInstance.getWidget('tipologia_indirizzo').getValue())
                        that.viewInstance.waitStart(that.startMessage)
                        Server.route(r, function (json) {
                            that.viewInstance.waitEnd()
                            if (json.error) {
                                that.viewInstance.errorDialog(json.msg)
                                callback(false);
                                return
                            }
                            if (that.blob) {
                                let filename = json.result[that.nameField] ? json.result[that.nameField] : 'file.pdf';
                                CrudHelpers.createRuntimeDownload(json.result[that.contentField], json.result[that.mimeField], filename);
                            } else {
                                let prefix = CrudVars.useApi ? '/api' : '';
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
                        console.log('export pdf here', that.routeName, that.modelData)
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
                        r.setParams(that.viewInstance.getParams());
                        r.setParam('pdfType', that.pdfType)
                        r.setParam('s_ordinamento', that.viewInstance.getWidget('ordinamento').getValue())
                        r.setParam('s_tipologia_indirizzo', that.viewInstance.getWidget('tipologia_indirizzo').getValue())
                        that.viewInstance.waitStart(that.startMessage)
                        Server.route(r, function (json) {
                            that.viewInstance.waitEnd()
                            if (json.error) {
                                that.viewInstance.errorDialog(json.msg)
                                callback(false);
                                return
                            }
                            if (that.blob) {
                                let filename = json.result[that.nameField] ? json.result[that.nameField] : 'file.pdf';
                                CrudHelpers.createRuntimeDownload(json.result[that.contentField], json.result[that.mimeField], filename);
                            } else {
                                let prefix = CrudVars.useApi ? '/api' : '';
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
            },

            fields: [
                'tipologia_indirizzo',
                'ordinamento',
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
            afterLoadData() {
                if (this.metadata.ai && this.metadata.ai.failed) {
                    this.alertError('L\'IA non è riuscita a generare una query valida. Prova a riscrivere la query aumentando la precisone');
                    //this.alertError(this.metadata.ai.msg);
                }
            },
            modelName: 'unico_anagrafica',
            type: "v-list",
            // datatableClass: 'container',
            actions: [
                'action-insert',
                'action-edit',
                'action-delete',
                'action-delete-selected',
                'action-relazioni',
                'action-scheda',
                //'action-invia-comunicazione',
                // 'action-invia-comunicazione-list',
                // 'action-export-pdf',
                'action-view',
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
                        let conf = cs.CrudVars.modelConfs.ModelUnicoAnagrafica().exportSearch;
                        // conf.actionsConfig['action-save'] = {
                        //     afterExecute() {
                        //         let thatA = this;
                        //         console.debug('component json', this.json, thatA);
                        //         cs.CrudCore.waitStart();
                        //         thatA.viewInstance.dialogInstance.hide();
                        //         setTimeout(function () {
                        //             document.location.href = '/#/manage/edit/ModelCupparisEntity/' + thatA.json.result.id;
                        //             cs.CrudCore.waitEnd();
                        //         }, 100)
                        //     }
                        // }
                        console.log("VIEWINSTANCE POPUP::::", conf.viewInstance);
                        cs.CrudCore.componentDialog('v-search', conf, 'Export anagrafiche');
                    },

                    disabled() {

                        return this.modelData.length <= 0;
                    }
                },
                'action-view': {
                    beforeExecute( ) {
                        this.manageInstance.modalViewStyle = {
                            width: '80vw',
                        }
                        this.manageInstance.modalViewHeaderCss = "font-bold";
                        this.manageInstance.viewTitle = "Anagrafica " + this.modelData.denominazione + ' (' + this.modelData.id + ')';
                        return true;
                    },/*
                    execute () {
                        let ta = this;
                        if (ta.manageInstance) {
                            let pk = ta.modelData[ta.viewInstance.primaryKey];
                            ta.manageInstance.showView(pk);
                        } else {
                            let dialogConf = Object.assign({
                                hide() {
                                    resolve();
                                }
                            },ta.dialogConf);
                            let defaultConf = ta.getDefaultViewConf(ta.viewInstance.modelName,ta.viewType);
                            defaultConf.pk = ta.modelData.id;
                            return new Promise((resolve) => {
                                CrudCore.componentDialog('v-view',defaultConf,this.dialogTitle,dialogConf);
                            })
                        }
                        
                    }*/
                },
                'action-relazioni': {
                    title: 'Relazioni',
                    type: 'link',
                    actionType: 'record',
                    href() {
                        return '/relazioni-anagrafiche/' + this.modelData.id;
                    },
                    icon: 'fal fa-users',
                    // target : '_blank',

                },
                'action-scheda': {
                    title: 'Scheda organizzativa',
                    // text: 'Scheda',
                    type: 'link',
                    actionType: 'record',
                    href() {
                        return '/scheda-organizzativa/' + this.modelData.id;
                    },
                    icon: 'fal fa-clipboard-list fa-lg',
                    // target : '_blank',

                    visible() {
                        return parseInt(this.modelData.cpg) > 0;
                    }
                },
            },
            fields: [
                'id',
                'attachments',
                'blocco_amministrativo',
                'privacy',
                'privacy_info',
                'denominazione',
                'alias',
                'codice_fiscale',
                'partita_iva',
                'rapp_legale',
                'cel1',
                'tel1',
                'email',
                'indirizzo',
                'numero_civico',
                'localita',
                'comune_residenza',
                'cap',
                // 'fotos'
            ],
            fieldsConfig: {

                id: {
                    type: 'w-hidden',
                },
                comune_residenza: {
                    type: 'w-custom',
                    ready() {
                        this.value = this.value ?
                            this.value.descrizione + ' (' + this.value.provincia_sigla + ')' :
                            '';
                    },
                },
                rapp_legale: {
                    type: 'w-custom',
                    ready() {
                        this.value = this.value ?
                            this.value.denominazione :
                            '';
                    },
                },
                blocco_amministrativo: {
                    type: 'w-custom',
                    ready() {
                        var icon = (Boolean(this.value) === true ?
                                'fal fa-times-circle text-danger' :
                                'fal fa-check-circle text-success'
                        );
                        this.value = '<div class="flex justify-center w-full"><i class="fa-lg ' + icon + '"></i></div>';
                    }
                },
                privacy: {
                    type: 'w-swap',
                    modelName: 'unico_anagrafica',
                    change() {
                        this.viewInstance.reload();
                    },
                    label: 'Delega CAA',
                },
                privacy_info: {
                    type: 'w-privacy',
                    label: 'Info x Hubfarm',
                },
                'fotos': {
                    type: "w-images",
                },
                'attachments': {
                    type: 'w-attachments',
                    label: 'Documenti',
                }
            },
            orderFields: {
                'denominazione': 'denominazione',

            }

        },

        edit: {
            formToJson: false,
            modelName: 'unico_anagrafica',
            type: "v-edit",
            titleMsg(modelData) {
                if (modelData.id) {
                    return "Modifica anagrafica " + modelData.denominazione + ' (' + modelData.id + ')';
                } else {
                    return "Inserimento nuova anagrafica";
                }
            },
            afterDraw() {

                var that = this;

                console.log("AFTER DRAW ON FG::: ", that.$refs);
                // cs.CrudCore.event().on('fg', function (data) {
                //     if (that.getWidget('fisica_giuridica')) {
                //         console.log("AFTER DRAW ON FG EVENT::: ", that.$refs, that.getWidget('fisica_giuridica'), data);
                //         that.getWidget('fisica_giuridica').change();
                //     }
                // });
                // cs.CrudCore.event().on('ag', function (data) {
                //     if (that.getWidget('area_geografica_riferimento')) {
                //         console.log("AFTER DRAW ON AG EVENT::: ", that.$refs, that.getWidget('area_geografica_riferimento'), data);
                //         that.getWidget('area_geografica_riferimento').change();
                //     }
                // });
            },
            methods: {
                gmap() {
                    var that = this;
                    var indirizzo = that.getValue('indirizzo');
                    var numero_civico = that.getValue('numero_civico');
                    var comune_residenza_id = that.getValue('comune_residenza_id');

                    // if (indirizzo.length > 0 || numero_civico.length > 0) {
                    //     href = 'http://maps.google.com/?q=' + indirizzo + ' ' + numero_civico + ' ' + comune;
                    //     // e.originalEvent.currentTarget.href = href;
                    //     $(this).attr('href', href);
                    // }
                }
            },
            actions: ['action-save', 'action-save-back', 'action-back', 'action-calcolacf'],
            actionsWhitelist: ['action-save', 'action-save-back', 'action-back'],
            actionsConfig: {
                'action-calcolacf': {
                    text: 'Calcola CF',
                    actionType: 'record',
                    execute() {
                        var that = this;

                        console.log("CACLOLACF");
                        // console.log(that.view);
                        //window.LISTAPAZIENTE = this;
                        //return ;
                        var p = {
                            'comune_nascita_id': that.viewInstance.getWidget('comune_nascita_id').getValue(),
                            'sesso': that.viewInstance.getWidget('sesso').getValue(),
                            'cognome': that.viewInstance.getWidget('cognome').getValue(),
                            'nome': that.viewInstance.getWidget('nome').getValue(),
                            'data_nascita': that.viewInstance.getWidget('data_nascita').getValue(),
                        };
                        if (!p.sesso || !p.data_nascita || !p.nome || !p.cognome || parseInt(p.comune_nascita_id) <= 0) {
                            that.errorDialog("Per calcolare il codice fiscale sono necessari la data e il luogo di nascita, oltre a cognome, nome e sesso.");
                            return;
                        }


                        // p.data_nascita = p.data_nascita.toDateString();
                        console.log("CFP2::", p);
                        p.data_nascita = moment(p.data_nascita).format("yyyy-MM-DD");
                        var r = that.createRoute('foormaction_record');
                        r.setValues({
                            modelName: that.viewInstance.modelName,
                            actionName: 'calcolacf',
                            foormType: 'edit'
                        });

                        if (that.modelData.id) {
                            r.setValues({
                                'foorm': that.viewInstance.modelName,
                                'foormtype': that.viewInstance.getType(),
                                "foormpk": that.modelData.id
                            });
                        } else {
                            r.setValues({
                                'foorm': that.viewInstance.modelName,
                                'foormtype': that.viewInstance.getType(),
                            });
                        }

                        r.mergeParams(p);
                        that.waitStart(that.startMessage);
                        that.Server.route(r, function (json) {
                            that.waitEnd();
                            if (json.error) {
                                that.errorDialog(json.msg);
                                return;
                            }

                            that.viewInstance.getWidget('codice_fiscale').setValue(json.result);

                            console.log(json);
                        })

                        console.log('r', r);

                    }
                }
                // 'action-export-csv': {
                //     text: 'Csv',
                // }
            },
            fields: [
                'id',
                'codice_univoco_nazionale',
                'cognome',
                'nome',
                'denominazione',
                'alias',
                'fisica_giuridica',
                'tipologia_cliente',
                'categoria_id',
                'area_geografica_riferimento',
                'ag_regione_id',
                'ag_province',
                'ag_provincia_id',

                'codice_fiscale',
                'calcola-cf',
                'partita_iva',
                'data_nascita',
                'comune_nascita_id',
                'natura_giuridica_id',
                'gal',
                'sesso',
                'stato_civile_id',
                'professione_id',
                'indirizzo',
                'cap',
                'comune_residenza_id',
                'localita',
                'numero_civico',
                'nazione_id',
                'residente',
                'forma_pagamento_id',
                'tel1',
                'tel2',
                'cel1',
                'cel2',
                'fax1',
                'fax2',
                'note',
                'email',
                'sito_web',
                'pec',
                'rapplegale_id',
                // 'azi',
                // 'org',
                // 'var',
                'blocco_amministrativo',
                'codice_fatt_el',
                'pec_fatt_el',
                'regime_fatt_el',
                'pa',
                'split_payment',
                'piva_esonerata',
                // 'privacy',
                // 'privacy_ok',
                // 'privacy_info',
                'fotos',
                'attachments',
                'gmap',

                'qualifiche',

                'banche',
                'sedi_operative',
                'contatti',
                'attivita',
                'indirizzi',
                'deleghe',
            ],
            groups: [
                {
                    name: 'tipo-soggetto',
                    fields: [
                        'codice_univoco_nazionale',
                        'fisica_giuridica',
                        'tipologia_cliente',
                        'categoria_id',
                        'area_geografica_riferimento',
                        'ag_regione_id',
                        'ag_provincia_id',
                        'ag_province',
                    ]
                },
                {
                    name: 'dati-principali',
                    title: 'app.groups.dati_principali',
                    wrapper: 'accordion',
                    fields: [
                        'cognome',
                        'nome',
                        'sesso',
                        'denominazione',
                        'alias',
                        'data_nascita',
                        'comune_nascita_id',
                        'nazione_id',
                        'codice_fiscale',
                        'calcola-cf',
                        'partita_iva',
                        'natura_giuridica_id',
                        'gal',
                        'rapplegale_id',
                        'professione_id',
                        'stato_civile_id',
                    ],
                    //cssClass: 'col-span-12 xl:col-span-6'
                },

                {
                    name: 'dati-contabili',
                    title: 'app.groups.dati_contabili',
                    wrapper: 'accordion',
                    fields: [
                        'forma_pagamento_id',
                        'piva_esonerata',
                        'pec_fatt_el',
                        'codice_fatt_el',
                        'regime_fatt_el',
                        'pa',
                        'split_payment',
                    ],
                    closed: true,
                    // actions: ['action-calcolacf'],
                    //cssClass: 'col-span-12 xl:col-span-6'
                },

                {
                    name: 'indirizzo-principale',
                    title: 'app.groups.indirizzo_principale',
                    wrapper: 'accordion',
                    fields: [
                        'indirizzo',
                        'numero_civico',
                        'gmap',
                        'residente',
                        'localita',
                        'comune_residenza_id',
                        'cap',
                    ],
                    closed: true,
                    // actions: ['action-calcolacf'],
                    //cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'altri-indirizzi',
                    title: 'app.groups.altri_indirizzi',
                    wrapper: 'accordion',
                    fields: [
                        'indirizzi',
                        // 'sesso',
                    ],
                    closed: true,
                    // cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'sedi-operative',
                    title: 'app.groups.sedi_operative',
                    wrapper: 'accordion',
                    fields: [
                        'sedi_operative',
                        // 'sesso',
                    ],
                    closed: true,
                    // cssClass: 'col-span-12 xl:col-span-6'
                },

                {
                    name: 'contatti-principali',
                    title: 'app.groups.contatti_principali',
                    wrapper: 'accordion',
                    fields: [
                        'cel1',
                        'tel1',
                        'email',
                        'pec',
                        'fax1',
                        'sito_web',
                    ],
                    closed: true,
                    // actions: ['action-calcolacf'],
                    //cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'altri-contatti',
                    title: 'app.groups.altri_contatti',
                    wrapper: 'accordion',
                    fields: [
                        'contatti',
                        // 'sesso',
                    ],
                    closed: true,
                    // cssClass: 'col-span-12 xl:col-span-6'
                },

                {
                    name: 'attivita',
                    title: 'app.groups.attivita',
                    wrapper: 'accordion',
                    fields: [
                        'attivita',
                        // 'sesso',
                    ],
                    closed: true,
                    // cssClass: 'col-span-12 xl:col-span-6'
                },
                // {
                //     name: 'contatti-principali',
                //     title: 'app.groups.contatti_principali',
                //     wrapper: 'fieldset',
                //     fields: [
                //         'email',
                //         'pec',
                //         'cellulare',
                //         'telefono',
                //         // 'sesso',
                //     ],
                //     //cssClass: 'col-span-12 xl:col-span-6'
                // },
                {
                    name: 'banche',
                    title: 'app.groups.banche',
                    wrapper: 'accordion',
                    fields: [
                        'banche',
                        // 'sesso',
                    ],
                    closed: true,
                    // cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'qualifiche',
                    title: 'app.groups.qualifiche',
                    wrapper: 'fieldset',
                    fields: [
                        'qualifiche',
                        // 'sesso',
                    ],
                    // cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'deleghe',
                    title: 'app.groups.deleghe',
                    wrapper: 'fieldset',
                    severity: 'danger',
                    fields: [
                        'deleghe',
                        // 'sesso',
                    ],
                    cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'logo',
                    title: 'app.groups.logo',
                    wrapper: 'fieldset',
                    fields: [
                        'fotos',
                        // 'sesso',
                    ],
                    cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'attachments',
                    title: 'app.groups.attachments',
                    wrapper: 'fieldset',
                    fields: [
                        'attachments',
                        // 'sesso',
                    ],
                    // cssClass: 'col-span-12 xl:col-span-6'
                },

            ],

            fieldsConfig: {
                codice_univoco_nazionale: {
                    type: 'w-custom',
                    ready() {
                        this.value = this.value ?
                            'Cod. Naz. <strong>' + this.value + '</strong>' :
                            '--';
                    },
                    layout: {
                        colClass: 'col-span-12',
                        // lastInRow: true,
                    },
                    label: '',
                },
                id: {
                    type: 'w-hidden',
                },
                'cognome': {
                    type: "w-input",
                    layout: {
                        colClass: 'col-span-12 md:col-span-5',
                        // lastInRow: true,
                    },
                },
                'nome': {
                    type: "w-input",
                    layout: {
                        colClass: 'col-span-12 md:col-span-5',
                        // lastInRow: true,
                    },
                },
                'denominazione': {
                    type: "w-input",
                },
                'alias': {
                    type: "w-input",
                },
                'fisica_giuridica': {
                    type: "w-radio",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                    change(e) {
                        var that = this;

                        var v = that.value || -1;
                        var view = that.viewInstance;
                        var qualifiche = view.metadata.relations.qualifiche;
                        console.log("QUALIFICHE::: ", e, v);
                        if (v === -1) {
                            view.getWidget('qualifiche').setDomainValues(qualifiche.options, qualifiche.options_order);
                        } else {
                            view.getWidget('qualifiche').setDomainValues(qualifiche[v].options, qualifiche[v].options_order);
                        }


                        if (that.value === 'F') {
                            view.showWidget('cognome');
                            view.showWidget('nome');
                            view.showWidget('sesso');
                            view.showWidget('stato_civile_id');
                            view.showWidget('professione_id');
                            view.hideWidget('natura_giuridica_id');
                            view.hideWidget('gal');
                            view.hideWidget('rapplegale_id');
                            view.widgetsConfig['data_nascita'].label = 'Data nascita';
                            view.widgetsConfig['comune_nascita_id'].label = 'Comune di nascita';
                            //view.groups[2].actions = ['action-calcolacf'];
                        } else {
                            view.hideWidget('cognome');
                            view.hideWidget('nome');
                            view.hideWidget('sesso');
                            view.hideWidget('stato_civile_id');
                            view.hideWidget('professione_id');
                            view.showWidget('natura_giuridica_id');
                            view.showWidget('gal');
                            view.showWidget('rapplegale_id');
                            view.widgetsConfig['data_nascita'].label = 'Data costituzione';
                            view.widgetsConfig['comune_nascita_id'].label = 'Comune di costituzione';
                            //that.viewInstance.groups[2].actions = [];
                        }
                    },
                    ready() {
                        var that = this;
                        that.change();
                        // console.log("EMIT FG::: ", that, that.viewInstance, that.viewInstance.getWidget('fisica_giuridica'));
                        // cs.CrudCore.event().emit('fg', {'value': that.value});
                    }
                },

                'codice_fiscale': {
                    type: "w-input",
                    layout: {
                        colClass: 'col-span-12 md:col-span-5',
                        // lastInRow: true,
                    },
                },
                'calcola-cf': {
                    type: "w-actions",
                    actions: ['action-calcolacf'],
                    layout: {
                        colClass: 'col-span-12 md:col-span-1',
                        // lastInRow: true,
                    },
                    label: '',
                },
                'partita_iva': {
                    type: "w-input",
                },
                'data_nascita': {
                    type: "w-input",
                    inputType: "date",
                    layout: {
                        colClass: 'col-span-12 md:col-span-3',
                        // lastInRow: true,
                    },

                },
                'comune_nascita_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'unico_anagrafica',
                    viewType: 'edit',
                    labelFields: [
                        'descrizione',
                        'provincia_sigla',
                        'codice'
                    ],
                    // extraBind: {
                    //     'placeholder': "Digita le iniziali di un comune...",
                    //     'dropdown': true,
                    // },
                    placeholder: "Digita le iniziali di un comune...",
                    layout: {
                        colClass: 'col-span-12 md:col-span-5',
                        // lastInRow: true,
                    },
                },


                //domainValues : [],
                //domainValuesOrder : [],
                'natura_giuridica_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                    layout: {
                        colClass: 'col-span-12 md:col-span-5',
                        // lastInRow: true,
                    },
                },
                'gal': {
                    type: "w-radio",
                    //domainValues : [],
                    //domainValuesOrder : [],
                    layout: {
                        colClass: 'col-span-12 md:col-span-2',
                        // lastInRow: true,
                    },
                },
                'sesso': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-12 md:col-span-2',
                        // lastInRow: true,
                    },
                },
                'stato_civile_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'professione_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'indirizzo': {
                    type: "w-input",
                },
                'cap': {
                    type: "w-input",
                    layout: {
                        colClass: 'col-span-12 md:col-span-3',
                        // lastInRow: true,
                    },
                },
                'comune_residenza_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'unico_anagrafica',
                    viewType: 'edit',
                    labelFields: [
                        'descrizione',
                        'provincia_sigla',
                        'codice'
                    ],
                    // extraBind: {
                    //     'placeholder': "Digita le iniziali di un comune...",
                    //     'dropdown': true,
                    // },
                    placeholder: "Digita le iniziali di un comune...",
                    layout: {
                        colClass: 'col-span-12 md:col-span-5',
                        // lastInRow: true,
                    },
                },
                'localita': {
                    type: "w-input",
                    layout: {
                        colClass: 'col-span-12 md:col-span-4',
                        // lastInRow: true,
                    },
                },
                'numero_civico': {
                    type: "w-input",
                    layout: {
                        colClass: 'col-span-12 md:col-span-2',
                        // lastInRow: true,
                    },
                },
                'gmap': {
                    type: 'w-button',
                    cssClass: "",
                    icon: 'fal fa-globe-europe',
                    label: ' ',
                    buttonLabel: 'Google Maps',
                    layout: {
                        colClass: 'col-span-12 md:col-span-2',
                        // lastInRow: true,
                    },
                    variant: 'outlined',
                    severity: 'success',
                    size: 'small',
                    _click() {
                        var indirizzo = this.viewInstance.getWidget('indirizzo').getValue() + " " + this.viewInstance.getWidget('numero_civico').getValue();
                        var comune = this.viewInstance.getWidget('comune_residenza_id');
                        if (comune.autocompleteValue && comune.autocompleteValue.descrizione && comune.autocompleteValue.provincia_sigla) {
                            indirizzo += comune.autocompleteValue.descrizione + " " + comune.autocompleteValue.provincia_sigla;
                        }
                        console.log("COMUNE", this.viewInstance.getWidget('comune_residenza_id'));
                        cs.CrudHelpers.createRuntimeLink("https://www.google.com/maps?q=" + indirizzo, '_blank');
                        return;
                    }
                },
                'nazione_id': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-12 md:col-span-4',
                        // lastInRow: true,
                    },

                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'residente': {
                    type: "w-radio",
                    layout: {
                        colClass: 'col-span-12 md:col-span-2',
                    }
                },
                'categoria_id': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'forma_pagamento_id': {
                    type: "w-select",
                },
                'tel1': {
                    type: "w-input",
                },
                'tel2': {
                    type: "w-input",
                },
                'cel1': {
                    type: "w-input",
                },
                'cel2': {
                    type: "w-input",
                },
                'fax1': {
                    type: "w-input",
                },
                'fax2': {
                    type: "w-input",
                },
                'note': {
                    type: "w-textarea",
                },
                'email': {
                    type: "w-input",
                },
                'sito_web': {
                    type: "w-input",
                },
                'pec': {
                    type: "w-input",
                },
                'rapplegale_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'unico_anagrafica',
                    viewType: 'edit',
                    labelFields: [
                        'denominazione',
                        'id',
                        'codice_fiscale',
                        'partita_iva',
                    ],
                    placeholder: "Digita alcune lettere di una anagrafica...",
                    layout: {
                        colClass: 'col-span-12 md:col-span-5',
                        // lastInRow: true,
                    },

                },
                // 'azi': {
                //     type: "w-input",
                // },
                // 'org': {
                //     type: "w-input",
                // },
                // 'var': {
                //     type: "w-input",
                // },
                'blocco_amministrativo': {
                    type: "w-select",
                },
                'codice_fatt_el': {
                    type: "w-input",
                },
                'pec_fatt_el': {
                    type: "w-input",
                },
                'regime_fatt_el': {
                    type: "w-select",
                },
                'pa': {
                    type: "w-radio",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                },
                'split_payment': {
                    type: "w-radio",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                },
                'piva_esonerata': {
                    type: "w-radio",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },

                },
                // 'privacy': {
                //     type: "w-input",
                // },
                // 'privacy_ok': {
                //     type: "w-input",
                // },
                // 'privacy_info': {
                //     type: "w-textarea",
                // },
                'area_geografica_riferimento': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                    change() {
                        var v = this.value;
                        var view = this.viewInstance;
                        switch (v) {
                            case 'regionale':
                                view.showWidget('ag_regione_id');
                                view.hideWidget('ag_province');
                                view.hideWidget('ag_provincia_id');
                                break;
                            case 'interprovinciale':
                                view.showWidget('ag_regione_id');
                                view.showWidget('ag_province');
                                view.hideWidget('ag_provincia_id');
                                break;
                            case 'provinciale':
                                view.showWidget('ag_regione_id');
                                view.hideWidget('ag_province');
                                view.showWidget('ag_provincia_id');
                                break;
                            default:
                                view.hideWidget('ag_regione_id');
                                view.hideWidget('ag_province');
                                view.hideWidget('ag_provincia_id');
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
                'ag_regione_id': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                    change(e) {
                        var that = this;

                        var v = that.value || -1;
                        var view = that.viewInstance;
                        var province_regioni = view.metadata.province_regioni;
                        if (v === -1) {
                            view.getWidget('ag_provincia_id').setValue(-1);
                            view.getWidget('ag_province').setValue([]);
                            view.getWidget('ag_provincia_id').setDomainValues(province_regioni.options, province_regioni.options_order);
                            view.getWidget('ag_province').setDomainValues(province_regioni.options, province_regioni.options_order);
                        } else {
                            view.getWidget('ag_provincia_id').setValue(-1);
                            view.getWidget('ag_province').setValue([]);
                            view.getWidget('ag_provincia_id').setDomainValues(province_regioni[v].options, province_regioni[v].options_order);
                            view.getWidget('ag_province').setDomainValues(province_regioni[v].options, province_regioni[v].options_order);
                        }
                    }
                },
                'ag_provincia_id': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                },
                'ag_province': {
                    type: 'w-multi-select',
                    // checkboxLayout: 'chips',
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                    // label: '',
                },
                'tipologia_cliente': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'qualifiche': {
                    type: 'w-multi-select',
                    has_filter: true,
                    layout: {
                        colClass: 'col-span-12',
                    },
                    label: '',
                },
                // 'qualifiche': {
                //     type: 'w-checkbox',
                //     checkboxLayout: 'chips',
                //     layout: {
                //         colClass: 'col-span-12',
                //     },
                //     label: '',
                // },

                'fotos': {
                    type: 'w-hasmany',
                    layout: {
                        'colClass': 'col-span-12',
                        labelPosition: 'none',
                    },
                    label: 'Foto',

                    displayTitle: true,
                    limit: 1,
                    hasmanyConf: {
                        langContext: 'unico_anagrafica.fields.fotos',
                        fields: [
                            'id',
                            // 'nome',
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
                                modelName: 'unico_anagrafica',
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
                    label: 'Documenti',

                    displayTitle: true,
                    hasmanyConf: {
                        langContext: 'unico_anagrafica.fields.attachments',
                        fields: [
                            'id',
                            'nome',
                            'resource',
                            'status',
                            'tipo_id',
                            'descrizione',
                            'data_inizio_validita',
                            'data_fine_validita',
                            'rilasciato_da',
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
                                modelName: 'unico_anagrafica',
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
                            data_inizio_validita: {
                                type: 'w-input',
                                inputType: 'date',
                                layout: {
                                    colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                                }
                            },
                            data_fine_validita: {
                                type: 'w-input',
                                inputType: 'date',
                                layout: {
                                    colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                                }
                            },
                            tipo_id: {
                                type: 'w-select',
                                layout: {
                                    colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                                },
                                // ready() {
                                //     var that = this;
                                //     if (!that.value) {
                                //         //FINCHE' NON VANNO I DEFAULTS
                                //         that.setValue(5);
                                //     }
                                // }
                            },
                            rilasciato_da: {
                                type: 'w-input',
                                layout: {
                                    colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                                }
                            },
                            descrizione: {
                                type: 'w-input',
                                layout: {
                                    colClass: 'col-span-12 md:col-span-6 lg:col-span-8',
                                }
                            },

                        }
                    }
                },
                'deleghe': {
                    type: 'w-hasmany',
                    layout: {
                        'colClass': 'col-span-12',
                        labelPosition: 'none',
                    },
                    label: 'Delega privacy',

                    displayTitle: true,
                    limit: 1,
                    addButtonSeverity: 'danger',
                    addButtonVariant: 'no',
                    severity: 'danger',
                    hasmanyConf: {
                        langContext: 'unico_anagrafica.fields.deleghe',
                        fields: [
                            'id',
                            // 'nome',
                            'resource',
                            'status',
                            'tipo_id',
                            // 'data_inizio_validita',
                            // 'data_fine_validita',
                        ],
                        fieldsConfig: {
                            resource: {
                                type: 'w-upload-ajax',
                                //extensions : ['csv','xls'],
                                maxFileSize: '2M',
                                ajaxFields: {
                                    field: 'deleghe|resource',
                                    //resource_type : 'attachment'
                                },
                                modelName: 'unico_anagrafica',
                                previewConf: {
                                    iconSize: 'fa-3x'
                                },
                                label: '',
                                severity: 'danger',
                                variant: 'no'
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
                            data_fine_validita: {
                                type: 'w-input',
                                inputType: 'date',
                            },
                            tipo_id: {
                                type: 'w-hidden',
                            }
                        }
                    }
                },
                'banche': {
                    type: 'w-hasmany',
                    layout: {
                        'colClass': 'col-span-12',
                        labelPosition: 'none',
                    },
                    label: '',

                    displayTitle: false,
                    hasmanyConf: {
                        langContext: 'unico_anagrafica.fields.banche',
                        fields: [
                            'id',
                            'ordine',
                            'status',
                            'banca_id',
                            'progressivo',
                            'agenzia',
                            'abi',
                            'cab',
                            'cin',
                            'cc',
                            'mav',
                            'rid',
                            'iban',
                            'calcola-iban',
                            'altro_servizio_id',
                        ],
                        fieldsConfig: {
                            'calcola-iban': {
                                type: "w-button",
                                buttonLabel: 'Calcola IBAN',
                                severity: 'success',
                                variant: 'outlined',
                                size: 'small',
                                click: function () {
                                    var that = this;

                                    console.log("CACLOLAIBAN");
                                    var p = {
                                        'cab': that.viewInstance.getWidget('cab').getValue(),
                                        'abi': that.viewInstance.getWidget('abi').getValue(),
                                        'cin': that.viewInstance.getWidget('cin').getValue(),
                                        'cc': that.viewInstance.getWidget('cc').getValue(),
                                    };
                                    if (!p.cab || !p.abi || !p.cin || !p.cc) {
                                        that.errorDialog("Per calcolare il codice IBAN sono necessari ABI, CAB, CIn e numero di C/C.");
                                        return;
                                    }


                                    // p.data_nascita = p.data_nascita.toDateString();
                                    console.log("CFP2::", p);
                                    var r = that.createRoute('foormaction_record');
                                    r.setValues({
                                        modelName: 'unico_banca_appoggio',
                                        actionName: 'calcoloiban',
                                        foormType: 'edit'
                                    });

                                    r.mergeParams(p);
                                    that.waitStart(that.startMessage);
                                    that.Server.route(r, function (json) {
                                        that.waitEnd();
                                        if (json.error) {
                                            that.errorDialog(json.msg);
                                            return;
                                        }

                                        that.viewInstance.getWidget('iban').setValue(json.result);

                                        console.log(json);
                                    })

                                    console.log('r', r);

                                },
                                layout: {
                                    colClass: 'col-span-12 md:col-span-2',
                                    // lastInRow: true,
                                },
                                // label: 'ciccio',
                            },
                            id: {
                                type: 'w-hidden',
                            },
                            status: {
                                type: 'w-hidden',
                            },
                            'anagrafica_id': {
                                type: "w-input",
                            },
                            'banca_id': {
                                type: "w-select",
                                //domainValues : [],
                                //domainValuesOrder : [],
                                layout: {
                                    colClass: 'col-span-6 md:col-span-5'
                                }
                            },
                            'progressivo': {
                                type: "w-input",
                                inputType: "number",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-1'
                                }
                            },
                            'ordine': {
                                type: "w-hidden",
                            },
                            'agenzia': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-6'
                                }
                            },
                            'cab': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'abi': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'cin': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-1'
                                }
                            },
                            'cc': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-3'
                                }
                            },
                            'mav': {
                                type: "w-radio",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'rid': {
                                type: "w-radio",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'iban': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-7'
                                }
                            },
                            'altro_servizio_id': {
                                type: "w-select",
                                //domainValues : [],
                                //domainValuesOrder : [],
                                layout: {
                                    colClass: 'col-span-6 md:col-span-5'
                                }
                            }
                        }
                    }
                },
                'sedi_operative': {
                    type: 'w-hasmany',
                    layout: {
                        'colClass': 'col-span-12',
                        labelPosition: 'none',
                    },
                    label: '',

                    displayTitle: false,
                    hasmanyConf: {
                        langContext: 'unico_anagrafica.fields.sedi_operative',
                        fields: [
                            'status',
                            'id',
                            'anagrafica_id',
                            'codice',
                            'descrizione',
                            'sezionale_iva',
                            'centro_costo_ricavo',
                            'tipo_conduzione_id',
                            'recapito',
                            'ordine'
                        ],
                        fieldsConfig: {
                            ordine: {
                                type: 'w-hidden',
                            },
                            id: {
                                type: 'w-hidden',
                            },
                            status: {
                                type: 'w-hidden',
                            },
                            'anagrafica_id': {
                                type: "w-hidden",
                            },
                            'codice': {
                                type: "w-input",
                            },
                            'descrizione': {
                                type: "w-input",
                            },
                            'recapito': {
                                type: 'w-select',
                                layout: {
                                    colClass: 'col-span-6 md:col-span-3'
                                },
                                defaultValue: 0,
                            },
                            'sezionale_iva': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-3'
                                }
                            },
                            'centro_costo_ricavo': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-3'
                                }
                            },
                            'tipo_conduzione_id': {
                                type: "w-select",
                                //domainValues : [],
                                //domainValuesOrder : [],
                                layout: {
                                    colClass: 'col-span-6 md:col-span-3'
                                }
                            },

                        }
                    }
                },
                'contatti': {
                    type: 'w-hasmany',
                    layout: {
                        'colClass': 'col-span-12',
                        labelPosition: 'none',
                    },
                    label: '',

                    displayTitle: false,
                    hasmanyConf: {
                        langContext: 'unico_anagrafica.fields.contatti',
                        fields: [
                            'status',
                            'id',
                            'anagrafica_id',
                            'tipo',
                            'valore',
                            'descrizione',
                            'ordine'
                        ],
                        fieldsConfig: {
                            ordine: {
                                type: 'w-hidden',
                            },
                            id: {
                                type: 'w-hidden',
                            },
                            status: {
                                type: 'w-hidden',
                            },
                            'anagrafica_id': {
                                type: "w-hidden",
                            },
                            'codice': {
                                type: "w-input",
                            },
                            'descrizione': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-4'
                                }
                            },
                            'valore': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-4'
                                }
                            },
                            'tipo': {
                                type: "w-select",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-4'
                                }
                                //domainValues : [],
                                //domainValuesOrder : [],
                                // layout: {
                                //     colClass: 'col-span-6 md:col-span-5'
                                // }
                            },

                        }
                    }
                },
                'attivita': {
                    type: 'w-hasmany',
                    layout: {
                        'colClass': 'col-span-12',
                        labelPosition: 'none',
                    },
                    label: '',

                    displayTitle: false,
                    hasmanyConf: {
                        langContext: 'unico_anagrafica.fields.attivita',
                        fields: [
                            'status',
                            'id',
                            'anagrafica_id',
                            'attivita_id',
                            'attivita',
                            'principale',
                            'data_inizio_attivita',
                            'data_fine_attivita',

                            'numero_iscrizione_cciaa',
                            'data_iscrizione_cciaa',
                            'data_variazione_cciaa',
                            'data_cancellazione_cciaa',
                            'numero_iscrizione_tribunale',
                            'data_iscrizione_tribunale',
                            'natura_giuridica_id',
                            'capitale_sociale',
                            'id_com_cc',
                            'rea',
                            'ordine'
                        ],
                        fieldsConfig: {
                            ordine: {
                                type: 'w-hidden',
                            },
                            id: {
                                type: 'w-hidden',
                            },
                            status: {
                                type: 'w-hidden',
                            },
                            'anagrafica_id': {
                                type: "w-hidden",
                            },
                            attivita_id: {
                                type: 'w-autocomplete',
                                autocompleteField: 'attivita|attivita_id',
                                defaultValue: {
                                    id: -1,
                                    text: 'Seleziona...'
                                },
                                clearButton: true,
                                foormName: 'unico_anagrafica',
                                viewType: 'edit',
                                labelFields: [
                                    'codice',
                                    'descrizione',
                                ],
                                // extraBind: {
                                //     'placeholder': "Digita le iniziali di un attivita...",
                                //     'dropdown': true,
                                // },
                                placeholder: "Digita le iniziali di un codice ATECO...",
                                ready() {
                                    var that = this;
                                    //console.log('BBB ready attivita_id', that.modelData);
                                    that.autocompleteValue = that.modelData.attivita;
                                },
                                change() {
                                    var that = this;
                                    //console.log('BBB change attivita_id', that.viewInstance,that);
                                    window.INDIRIZZI = that.viewInstance;
                                    let w = that.viewInstance.getWidget(that.index, 'attivita');
                                    if (w) {
                                        w.setValue(that.autocompleteValue);
                                    } else {
                                        console.warn('widget attivita not found', that.index);
                                    }
                                    //that.viewInstance.value[that.index].attivita = that.autocompleteValue;
                                    //that.viewInstance.getWidget('attivita').setValue(that.autocompleteValue);
                                },
                                // layout: {
                                //     colClass: 'col-span-12 md:col-span-5',
                                //     // lastInRow: true,
                                // },

                            },
                            attivita: {
                                type: 'w-hidden',
                            },
                            'data_inizio_attivita': {
                                type: "w-input",
                                inputType: "date",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'data_fine_attivita': {
                                type: "w-input",
                                inputType: "date",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'principale': {
                                type: "w-radio",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                },
                                defaultValue: 0,
                            },
                            'natura_giuridica_id': {
                                type: "w-select",
                                //domainValues : [],
                                //domainValuesOrder : [],
                            },
                            'capitale_sociale': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'numero_iscrizione_cciaa': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'data_iscrizione_cciaa': {
                                type: "w-input",
                                inputType: "date",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'data_variazione_cciaa': {
                                type: "w-input",
                                inputType: "date",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'data_cancellazione_cciaa': {
                                type: "w-input",
                                inputType: "date",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'numero_iscrizione_tribunale': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'data_iscrizione_tribunale': {
                                type: "w-input",
                                inputType: "date",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'id_com_cc': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },
                            'rea': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-6 md:col-span-2'
                                }
                            },

                        }
                    }
                },
                'indirizzi': {
                    type: 'w-hasmany',
                    layout: {
                        'colClass': 'col-span-12',
                        labelPosition: 'none',
                    },
                    label: '',

                    displayTitle: false,
                    hasmanyConf: {
                        langContext: 'unico_anagrafica.fields.indirizzi',
                        fields: [
                            'status',
                            'id',
                            'anagrafica_id',
                            'indirizzo',
                            'numero_civico',
                            'localita',
                            'comune_id',
                            'comune',
                            'cap',
                            // 'tel',
                            // 'fax',
                            'contatto',
                            'note',
                            'ordine',
                            'qualifiche',
                            'qualifichestring',
                            'ordine',
                        ],
                        fieldsConfig: {
                            ordine: {
                                type: 'w-hidden',
                            },
                            id: {
                                type: 'w-hidden',
                            },
                            status: {
                                type: 'w-hidden',
                            },
                            'anagrafica_id': {
                                type: "w-hidden",
                            },
                            'indirizzo': {
                                type: "w-input",
                            },
                            'numero_civico': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-12 md:col-span-2',
                                    // lastInRow: true,
                                },
                            },
                            'localita': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-12 md:col-span-4',
                                    // lastInRow: true,
                                },
                            },
                            'cap': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-12 md:col-span-2',
                                    // lastInRow: true,
                                },
                            },
                            comune_id: {
                                type: 'w-autocomplete',
                                autocompleteField: 'comune_residenza_id',
                                defaultValue: {
                                    id: -1,
                                    text: 'Seleziona...'
                                },
                                clearButton: true,
                                foormName: 'unico_anagrafica',
                                viewType: 'edit',
                                labelFields: [
                                    'descrizione',
                                    'provincia_sigla',
                                    'codice'
                                ],
                                // extraBind: {
                                //     'placeholder': "Digita le iniziali di un comune...",
                                //     'dropdown': true,
                                // },
                                placeholder: "Digita le iniziali di un comune...",
                                ready() {
                                    var that = this;
                                    //console.log('BBB ready comune_id', that.modelData);
                                    that.autocompleteValue = that.modelData.comune;
                                },
                                change() {
                                    var that = this;
                                    //console.log('BBB change comune_id', that.viewInstance,that);
                                    window.INDIRIZZI = that.viewInstance;
                                    let w = that.viewInstance.getWidget(that.index, 'comune');
                                    if (w) {
                                        w.setValue(that.autocompleteValue);
                                    } else {
                                        console.warn('widget comune not found', that.index);
                                    }
                                    //that.viewInstance.value[that.index].comune = that.autocompleteValue;
                                    //that.viewInstance.getWidget('comune').setValue(that.autocompleteValue);
                                },
                                layout: {
                                    colClass: 'col-span-12 md:col-span-5',
                                    // lastInRow: true,
                                },

                            },
                            comune: {
                                type: 'w-hidden',
                            },

                            'tel': {
                                type: "w-input",
                            },
                            'fax': {
                                type: "w-input",
                            },
                            'contatto': {
                                type: "w-input",
                                layout: {
                                    colClass: 'col-span-12 md:col-span-5',
                                    // lastInRow: true,
                                },
                            },
                            'note': {
                                type: "w-input",
                            },
                            'qualifiche': {
                                type: 'w-checkbox',
                                change(e) {
                                    let v = this.viewInstance.getWidget('qualifiche').getValue();

                                    console.log("QUALIFICHE STRING", e, v, this.viewInstance.getWidget('qualifichestring'));
                                    if (this.viewInstance.getWidget('qualifichestring')) {
                                        this.viewInstance.getWidget('qualifichestring').setValue(v.join(','));
                                    }

                                },
                            },
                            'qualifichestring': {
                                type: 'w-hidden',
                                ready() {
                                    var that = this;
                                    setTimeout(function () {
                                        console.log("IND QUAL:::", that)
                                        if (that.viewInstance.getWidget('qualifiche')) {
                                            that.viewInstance.getWidget('qualifiche').setValue(that.getValue()?.split(','));

                                        }

                                    }, 100);
                                }
                            }

                        }
                    }
                },
            }

        },
        viewComponentName: 'v-view-anagrafica',
        viewInModal: false,
        view: {
            formToJson: false,
            modelName: 'unico_anagrafica',
            type: "v-view",

            afterDraw() {

            },
            methods: {
                gmap() {
                    var that = this;
                    var indirizzo = that.getValue('indirizzo');
                    var numero_civico = that.getValue('numero_civico');
                    var comune_residenza_id = that.getValue('comune_residenza_id');
                }
            },
            actions: [
                'action-export-pdf',
            ],
            actionsWhitelist: [
                //'action-export-pdf',
            ],
            actionsConfig: {},
            fields: [
                'id',
                'pdf',
                'codice_univoco_nazionale',
                'denominazione',
                'alias',
                'fisica_giuridica',
                'tipologia_cliente',
                'categoria_id',
                'categoria',
                'area_geografica_riferimento_string',

                'codice_fiscale',
                'partita_iva',
                'data_nascita',
                'comune_nascita',
                'natura_giuridica_id',
                'gal',
                'sesso',
                'stato_civile_id',
                'professione_id',
                'indirizzo',
                'cap',
                'comune_residenza',
                'localita',
                'numero_civico',
                'nazione_id',
                'residente',
                'forma_pagamento_id',
                'tel1',
                'tel2',
                'cel1',
                'cel2',
                'fax1',
                'fax2',
                'note',
                'email',
                'sito_web',
                'pec',
                'rapplegale_id',
                // 'azi',
                // 'org',
                // 'var',
                'blocco_amministrativo',
                'codice_fatt_el',
                'pec_fatt_el',
                'regime_fatt_el',
                'pa',
                'split_payment',
                'piva_esonerata',
                // 'privacy',
                // 'privacy_ok',
                // 'privacy_info',
                'fotos',
                'attachments',
                'gmap',

                'qualifiche',

                'banche',
                'sedi_operative',
                'contatti',
                'attivita',
                'indirizzi',
                'deleghe',

                'adesioni_out',
                'servizi_out',
                'cariche_out',
                'cariche_in',
                'partecipazioni_in',
                'partecipazioni_servizi_out',
                'partecipazioni_altro_out',
            ],
            groups: [
                {
                    name: 'tipo-soggetto',
                    fields: [
                        'pdf',
                        'codice_univoco_nazionale',
                        'fisica_giuridica',
                        'tipologia_cliente',
                        'categoria_id',
                        'area_geografica_riferimento_string',
                    ]
                },
                {
                    name: 'dati-principali',
                    title: 'app.groups.dati_principali',
                    wrapper: 'accordion',
                    fields: [
                        'sesso',
                        'denominazione',
                        'alias',
                        'data_nascita',
                        'comune_nascita',
                        'nazione_id',
                        'codice_fiscale',
                        'partita_iva',
                        'natura_giuridica_id',
                        'gal',
                        'rapplegale_id',
                        'professione_id',
                        'stato_civile_id',
                    ],
                    //cssClass: 'col-span-12 xl:col-span-6'
                },

                {
                    name: 'dati-contabili',
                    title: 'app.groups.dati_contabili',
                    wrapper: 'accordion',
                    fields: [
                        'forma_pagamento_id',
                        'piva_esonerata',
                        'pec_fatt_el',
                        'codice_fatt_el',
                        'regime_fatt_el',
                        'pa',
                        'split_payment',
                    ],
                    closed: true,
                    // actions: ['action-calcolacf'],
                    //cssClass: 'col-span-12 xl:col-span-6'
                },

                {
                    name: 'indirizzo-principale',
                    title: 'app.groups.indirizzo_principale',
                    wrapper: 'accordion',
                    fields: [
                        'indirizzo',
                        'numero_civico',
                        'gmap',
                        'residente',
                        'localita',
                        'comune_residenza',
                        'cap',
                    ],
                    closed: true,
                    // actions: ['action-calcolacf'],
                    //cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'altri-indirizzi',
                    title: 'app.groups.altri_indirizzi',
                    wrapper: 'accordion',
                    fields: [
                        'indirizzi',
                        // 'sesso',
                    ],
                    closed: true,
                    // cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'sedi-operative',
                    title: 'app.groups.sedi_operative',
                    wrapper: 'accordion',
                    fields: [
                        'sedi_operative',
                        // 'sesso',
                    ],
                    closed: true,
                    // cssClass: 'col-span-12 xl:col-span-6'
                },

                {
                    name: 'contatti-principali',
                    title: 'app.groups.contatti_principali',
                    wrapper: 'accordion',
                    fields: [
                        'cel1',
                        'tel1',
                        'email',
                        'pec',
                        'fax1',
                        'sito_web',
                    ],
                    closed: true,
                    // actions: ['action-calcolacf'],
                    //cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'altri-contatti',
                    title: 'app.groups.altri_contatti',
                    wrapper: 'accordion',
                    fields: [
                        'contatti',
                        // 'sesso',
                    ],
                    closed: true,
                    // cssClass: 'col-span-12 xl:col-span-6'
                },

                {
                    name: 'attivita',
                    title: 'app.groups.attivita',
                    wrapper: 'accordion',
                    fields: [
                        'attivita',
                        // 'sesso',
                    ],
                    closed: true,
                    // cssClass: 'col-span-12 xl:col-span-6'
                },
                // {
                //     name: 'contatti-principali',
                //     title: 'app.groups.contatti_principali',
                //     wrapper: 'fieldset',
                //     fields: [
                //         'email',
                //         'pec',
                //         'cellulare',
                //         'telefono',
                //         // 'sesso',
                //     ],
                //     //cssClass: 'col-span-12 xl:col-span-6'
                // },
                {
                    name: 'banche',
                    title: 'app.groups.banche',
                    wrapper: 'accordion',
                    fields: [
                        'banche',
                        // 'sesso',
                    ],
                    closed: true,
                    // cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'qualifiche',
                    title: 'app.groups.qualifiche',
                    wrapper: 'fieldset',
                    fields: [
                        'qualifiche',
                        // 'sesso',
                    ],
                    // cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'deleghe',
                    title: 'app.groups.deleghe',
                    wrapper: 'fieldset',
                    severity: 'danger',
                    fields: [
                        'deleghe',
                        // 'sesso',
                    ],
                    cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'logo',
                    title: 'app.groups.logo',
                    wrapper: 'fieldset',
                    fields: [
                        'fotos',
                        // 'sesso',
                    ],
                    cssClass: 'col-span-12 xl:col-span-6'
                },
                {
                    name: 'attachments',
                    title: 'app.groups.attachments',
                    wrapper: 'fieldset',
                    fields: [
                        'attachments',
                        // 'sesso',
                    ],
                    // cssClass: 'col-span-12 xl:col-span-6'
                },

            ],

            fieldsConfig: {
                pdf: {
                    type: "w-actions",
                    actions: ['action-export-pdf'],
                    layout: {
                        colClass: 'col-span-3',
                        lastInRow: true,
                    },
                    label: '',
                },
                codice_univoco_nazionale: {},
                id: {
                    type: 'w-hidden',
                },
                'denominazione': {
                    type: "w-text",
                },
                'alias': {
                    type: "w-text",
                },
                'fisica_giuridica': {
                    type: "w-text",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                },

                'codice_fiscale': {
                    type: "w-text",
                    layout: {
                        colClass: 'col-span-12 md:col-span-5',
                        // lastInRow: true,
                    },
                },
                'partita_iva': {
                    type: "w-text",
                },
                'data_nascita': {
                    type: "w-date-text",
                    layout: {
                        colClass: 'col-span-12 md:col-span-3',
                        // lastInRow: true,
                    },

                },
                'comune_nascita': {
                    type: "w-custom",
                    ready() {
                        if (!this.value) {
                            this.value = 'N.D.';
                            return;
                        }
                        this.value = this.value.descrizione + ' (' + this.value.provincia_sigla + ')';
                    },
                    layout: {
                        colClass: 'col-span-12 md:col-span-5',
                        // lastInRow: true,
                    },
                },


                //domainValues : [],
                //domainValuesOrder : [],
                'natura_giuridica_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                    layout: {
                        colClass: 'col-span-12 md:col-span-5',
                        // lastInRow: true,
                    },
                },
                'gal': {
                    type: "w-radio",
                    //domainValues : [],
                    //domainValuesOrder : [],
                    layout: {
                        colClass: 'col-span-12 md:col-span-2',
                        // lastInRow: true,
                    },
                },
                'sesso': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-12 md:col-span-2',
                        // lastInRow: true,
                    },
                },
                'stato_civile_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'professione_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'indirizzo': {
                    type: "w-input",
                },
                'cap': {
                    type: "w-input",
                    layout: {
                        colClass: 'col-span-12 md:col-span-3',
                        // lastInRow: true,
                    },
                },
                'comune_residenza': {
                    type: "w-custom",
                    ready() {
                        if (!this.value) {
                            this.value = 'N.D.';
                            return;
                        }
                        this.value = this.value.descrizione + ' (' + this.value.provincia_sigla + ')';
                    },
                    layout: {
                        colClass: 'col-span-12 md:col-span-5',
                        // lastInRow: true,
                    },
                },

                'localita': {
                    type: "w-input",
                    layout: {
                        colClass: 'col-span-12 md:col-span-4',
                        // lastInRow: true,
                    },
                },
                'numero_civico': {
                    type: "w-input",
                    layout: {
                        colClass: 'col-span-12 md:col-span-2',
                        // lastInRow: true,
                    },
                },
                'gmap': {
                    type: 'w-button',
                    cssClass: "",
                    icon: 'fal fa-globe-europe',
                    label: ' ',
                    buttonLabel: 'Google Maps',
                    layout: {
                        colClass: 'col-span-12 md:col-span-2',
                        // lastInRow: true,
                    },
                    variant: 'outlined',
                    severity: 'success',
                    size: 'small',
                    _click() {
                        var indirizzo = this.viewInstance.getWidget('indirizzo').getValue() + " " + this.viewInstance.getWidget('numero_civico').getValue();
                        var comune = this.viewInstance.getWidget('comune_residenza_id');
                        if (comune.autocompleteValue && comune.autocompleteValue.descrizione && comune.autocompleteValue.provincia_sigla) {
                            indirizzo += comune.autocompleteValue.descrizione + " " + comune.autocompleteValue.provincia_sigla;
                        }
                        console.log("COMUNE", this.viewInstance.getWidget('comune_residenza_id'));
                        cs.CrudHelpers.createRuntimeLink("https://www.google.com/maps?q=" + indirizzo, '_blank');
                        return;
                    }
                },
                'nazione_id': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-12 md:col-span-4',
                        // lastInRow: true,
                    },

                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'residente': {
                    type: "w-radio",
                    layout: {
                        colClass: 'col-span-12 md:col-span-2',
                    }
                },
                'categoria_id': {
                    type: "w-select",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'forma_pagamento_id': {
                    type: "w-select",
                },
                'tel1': {
                    type: "w-input",
                },
                'tel2': {
                    type: "w-input",
                },
                'cel1': {
                    type: "w-input",
                },
                'cel2': {
                    type: "w-input",
                },
                'fax1': {
                    type: "w-input",
                },
                'fax2': {
                    type: "w-input",
                },
                'note': {
                    type: "w-textarea",
                },
                'email': {
                    type: "w-input",
                },
                'sito_web': {
                    type: "w-input",
                },
                'pec': {
                    type: "w-input",
                },
                'rapplegale_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'unico_anagrafica',
                    viewType: 'edit',
                    labelFields: [
                        'denominazione',
                        'id',
                        'codice_fiscale',
                        'partita_iva',
                    ],
                    placeholder: "Digita alcune lettere di una anagrafica...",
                    layout: {
                        colClass: 'col-span-12 md:col-span-5',
                        // lastInRow: true,
                    },

                },
                // 'azi': {
                //     type: "w-input",
                // },
                // 'org': {
                //     type: "w-input",
                // },
                // 'var': {
                //     type: "w-input",
                // },
                'blocco_amministrativo': {
                    type: "w-select",
                },
                'codice_fatt_el': {
                    type: "w-input",
                },
                'pec_fatt_el': {
                    type: "w-input",
                },
                'regime_fatt_el': {
                    type: "w-select",
                },
                'pa': {
                    type: "w-radio",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                },
                'split_payment': {
                    type: "w-radio",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },
                },
                'piva_esonerata': {
                    type: "w-radio",
                    layout: {
                        colClass: 'col-span-12 md:col-span-6 lg:col-span-4',
                        // lastInRow: true,
                    },

                },

                'qualifiche': {
                    type: 'w-multi-select',
                    has_filter: true,
                    layout: {
                        colClass: 'col-span-12',
                    },
                    label: '',
                },
                // 'qualifiche': {
                //     type: 'w-checkbox',
                //     checkboxLayout: 'chips',
                //     layout: {
                //         colClass: 'col-span-12',
                //     },
                //     label: '',
                // },

                'fotos': {
                    type: 'w-images',
                    label: '',
                },
                'attachments': {
                    type: 'w-attachments',
                    label: '',
                },
                'deleghe': {
                    type: 'w-attachments',
                    label: '',
                },
            }

        },
    }
}
