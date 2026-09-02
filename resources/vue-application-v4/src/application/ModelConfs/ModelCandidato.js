import cs from 'cupparis-primevue';
import Server from "cupparis-primevue/src/lib/Server";
import CrudHelpers from "cupparis-primevue/src/lib/CrudHelpers";
import CrudVars from "cupparis-primevue/src/lib/CrudVars";
import CrudCore from "@cupparis-lib/lib/CrudCore";

export default () => {
    return {
        modelName: 'candidato',
        search: {
            // searchType: 'advanced',
            searchLabel: false,
            basicSearchPlaceholder: 'Cognome, nome, codice fiscale...',

            searchWithButton: true,
            type: 'v-search',
            modelName: 'candidato',
            fields: [
                'iniziativa_id',
                // 'codice_fiscale',
                // 'nome',
                // 'cognome',
                'status',
                'tipo',
                'provincia_id',
                'regione_id',
                // 'scuola_id',
                // 'tipo',

            ],
            fieldsConfig: {
                'status': {
                    type: "w-multi-select",
                },
                'iniziativa_id': {
                    type: "w-select",
                },
                'tipo': {
                    type: "w-select",
                },
                'nome': {
                    type: "w-input",
                },
                'cognome': {
                    type: "w-input",
                },
                'codice_fiscale': {
                    type: "w-input",
                },
                'scuola_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'provincia_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'regione_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },


            },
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
            modelName: 'candidato',
            actions: [
                'action-insert',
                'action-edit',
                'action-delete',
                'action-export-xls',
                'action-export-media',
                'action-view2',
                'action-approva-bulk',
            ],
            actionsConfig: {

                'action-approva-bulk': {
                    actionType: 'collection',
                    title: 'app.approva-bulk',
                    severity: 'success',
                    //buttonClass: 'p-button-outlined p-button-success',
                    icon: 'fa fa-thumbs-up',
                    text: 'Approva',
                    needSelection: true,
                    setRouteValues: function (route) {
                        var that = this;
                        route.setValues({
                            modelName: that.viewInstance.modelName,
                        });
                        return route;
                    },
                    execute(event) {
                        let tA = this;
                        return new Promise(function (resolve, reject) {
                            tA._approvaBulk(function (esito) {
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
                    _approvaBulk: function (callback) {
                        var that = this;
                        var checkedData = that.viewInstance.selectedRowsData();
                        var num = checkedData.length;
                        if (num === 0) {
                            callback(true);
                            return;
                        }
                        let iniziative = checkedData.map(a => a.iniziativa_id);
                        iniziative = iniziative.filter(function (el, index, array) {
                            return array.indexOf(el) === index;
                        });
//                        console.log('approva bulk', num, iniziative);
                        if (iniziative.length > 1) {
                            that.viewInstance.messageDialog("L'approvazione multipla deve essere effettuata per una singola iniziativa");
                            callback(true);
                            return;
                        }
                        var checked = that.viewInstance.selectedRows();
                        let msg = that.viewInstance.translate('app.conferma-approva-bulk', null, false, [num]);
                        that.viewInstance.confirmDialog(msg, {}, {
                            ok: function () {
                                var r = that.viewInstance.createRoute('foormaction_list');
                                r.setValues({
                                    'actionName': 'approva-bulk',
                                    'modelName': that.viewInstance.modelName,
                                    'foormType': 'list'
                                })
                                r.setParam('ids', checked);
                                that.viewInstance.waitStart();
                                Server.route(r, function (json) {
                                    that.viewInstance.waitEnd();
                                    if (json.error) {
                                        that.viewInstance.errorDialog(json.msg);
                                        callback(false);
                                        return;
                                    }
                                    that.viewInstance.reload();
                                    callback(true);
                                })
                            }
                        });
                        //console.log('selected',that.viewInstance.selectedRows())
                    }
                },


                'action-view2': {
                    actionType: 'record',
                    title: 'app.vista',
                    //css: 'btn-outline-secondary',
                    icon: 'fa fa-eye',
                    text: '',

                    controlType: 'link-download',
                    href: function () {

                        // var urlPrefix = import.meta.env.VITE_APP_TARGET || '';
                        // //
                        // return urlPrefix + CrudHelpers.addBearerTokenToUrl("#/front/studente/" + that.modelData.id);
                    },
                    execute() {
                        var that = this;
                        document.location.href = "#/candidato/" + that.modelData.id;
                        return;
                        let ta = this;
                        if (ta.manageInstance) {
                            let pk = ta.modelData[ta.viewInstance.primaryKey];
                            ta.manageInstance.showView(pk);
                        } else {
                            let dialogConf = Object.assign({
                                hide() {
                                    resolve();
                                }
                            }, ta.dialogConf);
                            let defaultConf = ta.getDefaultViewConf(ta.viewInstance.modelName, ta.viewType);
                            defaultConf.pk = ta.modelData.id;
                            return new Promise((resolve) => {
                                CrudCore.componentDialog('v-view', defaultConf, this.dialogTitle, dialogConf);
                            })
                        }

                    },
                    target: '',
                },
                'action-export-xls': {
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
                    icon: 'fa fa-file-excel',
                    text: 'Esporta',
                    css: 'p-button-sm p-button-text p-button-secondary',
                    csvType: 'default',
                    routeName: 'xls-exporta',
                    startMessage: 'Generazione csv in corso...',
                    blob: true,
                    contentField: 'content',
                    mimeField: 'mime',
                    nameField: 'name',
                },


                'action-export-media': {
                    visible() {

                        return this.modelData.attachments.length > 0;
                    },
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
                        //this._save(callback)
                    },
                    _exportPdf(callback) {
                        var that = this
                        var r = that.viewInstance.createRoute(that.routeName)
                        let foormPk = that.modelData[that.viewInstance.primaryKey];
                        r.setValues({
                            'foorm': that.viewInstance.modelName,
                            'foormtype': 'list',
                            'foormpk': foormPk
                        })
                        // r.setParams(that.viewInstance.getParams());
                        // r.setParam('relation', that.pdfType)
                        that.viewInstance.waitStart(that.startMessage)
                        Server.route(r, function (json) {
                            that.viewInstance.waitEnd()
                            if (json.error) {
                                that.viewInstance.errorDialog(json.msg)
                                callback(false);
                                return
                            }
                            if (that.blob) {
                                let filename = json.result[that.nameField] ? json.result[that.nameField] : 'file.zip';
                                CrudHelpers.createRuntimeDownload(json.result[that.contentField], json.result[that.mimeField], filename);
                            } else {
                                let prefix = CrudVars.useApi ? '/api' : '';
                                document.location.href = prefix + json.result.link
                            }
                            callback(true);
                            //console.log(json)
                        })

                        //console.log('r', r)
                    },
                    actionType: 'record',
                    icon: 'fa fa-download',
                    text: '',
                    title: 'Esportazione di tutti gli allegati',
                    css: 'p-button-sm p-button-text p-button-secondary',
                    pdfType: 'record',
                    routeName: 'media-export',
                    startMessage: 'Generazione file zip in corso...',
                    blob: true,
                    contentField: 'content',
                    mimeField: 'mime',
                    nameField: 'name',
                },

                'action-delete': {
                    visible: function () {
                        return this.modelData.status === 'bozza';
                    }
                }
            },
            fields: [
                'color',
                'status',
                'iniziativa',
                'nome',
                'cognome',
                'tipo_text',
                'media',
                // 'tipo',
                'scuola',
                'data_candidatura',
                'luogo',

            ],
            fieldsConfig: {
                'luogo': {
                    type: "w-custom",
                    ready() {
                        this.value = (this.modelData.provincia && this.modelData.provincia.sigla)
                            ? this.modelData.provincia.sigla + ' - ' + this.modelData.regione.nome
                            : 'N.D.';
                    },
                    label: 'Area geografica',
                },
                'color': {
                    type: "w-custom",
                    ready() {
                        this.value = "<i class='fa fa-circle' style='color:" + this.modelData.color + "'></i>";
                    },
                    label: '',
                },
                'data_candidatura': {
                    type: 'w-date-text',
                    invalidDateString: "N.D.",
                },
                'iniziativa': {
                    type: "w-custom",
                    ready() {
                        this.value = this.modelData.iniziativa.titolo;
                    }
                },
                'status': {
                    type: "w-swap-select",
                    modelName: 'candidato',
                },
                'nome': {
                    type: "w-text",
                },
                'cognome': {
                    type: "w-text",
                },
                'media': {
                    type: "w-text",
                },
                'tipo': {
                    type: "w-text",
                },
                'scuola': {
                    type: "w-custom",
                    ready() {
                        if (this.modelData.scuola && this.modelData.scuola.denominazione) {

                            this.value = this.value.denominazione + ' - Cod: ' + this.value.codice
                                + '<br/>' + this.value.comune + ' (' + this.value.provincia_sigla + ')';
                            return;
                        }
                        this.value = this.modelData.scuola_estera ? this.modelData.scuola_estera : "Nessuna scuola selezionata";
                    }


                },

            },
            orderFields: {
                'anno': 'anno',
                'nome': 'nome',
                'cognome': 'cognome',
                'media': 'media',
                'tipo': 'tipo',

            }

        },
        edit: {
            type: 'v-edit',
            modelName: 'candidato',
            afterDraw() {
                var that = this;

                setTimeout(function () {
                    console.log("TIMEOUTTTTT", that.getWidget('iniziativa_id').getValue());
                    if (that.getWidget('iniziativa_id')) {
                        that.getWidget('iniziativa_id').change();
                    }
                    if (that.getWidget('nazione_id')) {
                        that.getWidget('nazione_id').change();
                    }
                }, 100)
            },
            actions: ['action-save', 'action-save-back', 'action-back'],
            fields: [
                'iniziativa_id',

                'corsi',

                'nome',
                'cognome',
                'sesso',
                'data_nascita',
                'luogo_nascita',
                'codice_fiscale',

                'nazione_id',

                'comune_id',
                'comune_estero',
                // 'provincia_id',
                'indirizzo',
                'cap',
                'emails',
                'telefono',

                'scuola_id',
                'scuola_estera',
                'classe',
                'sezione',


                'gen1_titolo_studio_id',
                'gen2_titolo_studio_id',
                'frat1_titolo_studio_id',
                'frat2_titolo_studio_id',
                'frat3_titolo_studio_id',
                'gen1_professione_id',
                'gen2_professione_id',
                'gen1_professione_altro',
                'gen2_professione_altro',

                'inglese_livello_linguistico_id',
                'francese_livello_linguistico_id',
                'tedesco_livello_linguistico_id',
                'spagnolo_livello_linguistico_id',
                'cinese_livello_linguistico_id',
                'altre_competenze_linguistiche',

                'profilo',

                'olimpiadi_matematica',
                'olimpiadi_matematica_squadre',
                'olimpiadi_matematica_squadre_femminili',
                'olimpiadi_fisica',
                'olimpiadi_fisica_squadre_miste',
                'olimpiadi_scienze_naturali',
                'giochi_chimica',
                'olimpiadi_informatica',
                'stages',
                'gare_internazionali',
                'gare_umanistiche',


                'partecipazione_concorsi',
                'esperienze_estere',
                'settore_professionale',
                'motivazioni',

                'modalita_conoscenza_sns_id',
                'informativa',
                'note',
                'media',
                'tipo',
                'user_id',

                'attachments',
                'voti',


            ],
            // groups: [
            //     {
            //         name: 'iniziativa',
            //         wrapper: 'fieldset',
            //         fields: [
            //             'iniziativa_id',
            //             'corsi',
            //         ]
            //     },
            //     // {
            //     //     name: 'dati-principali',
            //     //     title: 'app.groups.dati_principali',
            //     //     wrapper: 'accordion',
            //     //     fields: [
            //     //         'cognome',
            //     //         'nome',
            //     //         'sesso',
            //     //         'denominazione',
            //     //         'alias',
            //     //         'data_nascita',
            //     //         'comune_nascita_id',
            //     //         'nazione_id',
            //     //         'codice_fiscale',
            //     //         'calcola-cf',
            //     //         'partita_iva',
            //     //         'natura_giuridica_id',
            //     //         'gal',
            //     //         'rapplegale_id',
            //     //         'professione_id',
            //     //         'stato_civile_id',
            //     //     ],
            //     //     //cssClass: 'col-span-12 xl:col-span-6'
            //     // },
            // ],
            fieldsConfig:
                {
                    'comune_id':
                        {
                            type: "w-autocomplete",
                            foormName:
                                'candidato',
                            viewType:
                                'edit',
                            labelFields:
                                [
                                    'id',
                                    'nome',
                                    'sigla_provincia',
                                    'codice_catastale',
                                ],
                            clearButton:
                                true,
                            extraBind:
                                {
                                    'placeholder':
                                        "Digita le iniziali di un comune...",
                                    'dropdown':
                                        true,
                                    'option-label':

                                        function (obj) {
                                            if (!obj.nome) {
                                                return null;
                                            }
                                            return obj.nome + ' (' + obj.sigla_provincia + ')';
                                        }

                                    ,
                                    'option-value':
                                        'id',
                                }
                            ,
                            label: 'Comune',
                        }
                    ,
                    'codice_fiscale':
                        {
                            type: 'w-input',
                            layout:
                                {
                                    lastInRow: true,
                                }
                        }
                    ,
                    'nazione_id':
                        {
                            type: 'w-select',
                            layout:
                                {
                                    // lastInRow: true,
                                }
                            ,
                            change() {
                                var that = this;
                                if (this.getValue() === 1) {
                                    that.viewInstance.hideWidget('comune_estero');
                                    that.viewInstance.showWidget('comune_id');
                                } else {
                                    that.viewInstance.showWidget('comune_estero');
                                    that.viewInstance.hideWidget('comune_id');
                                }
                                return;
                            }
                        }
                    ,
                    'olimpiadi_matematica':
                        {
                            type: 'w-select',
                        }
                    ,
                    'olimpiadi_matematica_squadre':
                        {
                            type: 'w-select',
                        }
                    ,
                    'olimpiadi_matematica_squadre_femminili':
                        {
                            type: 'w-select',
                        }
                    ,
                    'olimpiadi_fisica':
                        {
                            type: 'w-select',
                        }
                    ,
                    'olimpiadi_fisica_squadre_miste':
                        {
                            type: 'w-select',
                        }
                    ,
                    'olimpiadi_scienze_naturali':
                        {
                            type: 'w-select',
                        }
                    ,
                    'giochi_chimica':
                        {
                            type: 'w-select',
                        }
                    ,
                    'olimpiadi_informatica':
                        {
                            type: 'w-select',
                        }
                    ,
                    'stages':
                        {
                            type: 'w-checkbox',
                            layout:
                                {
                                    colClass: 'col-span-12',
                                }
                            ,
                        }
                    ,
                    'gare_internazionali':
                        {
                            type: 'w-checkbox',
                            layout:
                                {
                                    colClass: 'col-span-12',
                                }
                            ,
                        }
                    ,
                    'gare_umanistiche':
                        {
                            type: 'w-checkbox',
                            layout:
                                {
                                    colClass: 'col-span-12',
                                }
                            ,
                        }
                    ,


                    'iniziativa_id':
                        {
                            type: 'w-select',
                            divider: 'before',
                            dividerClass: 'text-primary-700 my-5',
                            dividerContentClass: 'font-bold border-1 p-2',
                            dividerContent: 'Scegli l\'iniziativa e i corsi',
                            //dividerDescription : 'In caso di stato estero, la provincia è automaticamente EE',
                            rules: 'required',
                            hidden:
                                true,
                            label:
                                'Iniziativa',
                            change() {
                                var that = this;
                                if (this.getValue() === -1) {
                                    that.viewInstance.hideWidget('corsi');
                                    that.viewInstance.metadata.corsi.domainValues = {};
                                    that.viewInstance.metadata.corsi.domainValuesOrder = [];

                                    return;
                                }
                                cs.Server.get('/api/iniziativa-corsi/' + that.getValue(), {
                                    //id: id,
                                }, function (json) {
                                    //let tt = this;
                                    if (json.error) {
                                        cs.CrudCore.alertError(json.msg);
                                        return;
                                    }


                                    var dv = json.result.options;
                                    var dvo = json.result.options_order
                                    console.log("CHANGE CROSI", dv, dvo);
                                    console.log("CORSIII ", that.viewInstance.getWidget('corsi').getValue());
                                    that.viewInstance.metadata.corsi.domainValues = dv;
                                    that.viewInstance.metadata.corsi.domainValuesOrder = dvo;

                                    let corsi = that.viewInstance.getWidget('corsi');
                                    corsi.domainValues = dv;
                                    corsi.domainValuesOrder = dvo;
                                    corsi.options = [];
                                    for (var i in dvo) {
                                        corsi.options.push({
                                            code: "" + dvo[i],
                                            name: dv[dvo[i]],
                                        })
                                    }
                                    that.viewInstance.showWidget('corsi');
                                    // that.viewInstance.config.fieldsConfig.corsi.type = 'w-select';
                                    // that.viewInstance.getWidget('corsi').setValue(that.viewInstance.getWidget('corsi').getValue())
// /                        that.viewInstance.getWidget('corsi').value = that.viewInstance.getWidget('corsi').getValue();
                                    // that.viewInstance.getWidget('corsi').setValue(that.viewInstance.modelData.corsi);

                                })
                                return;
                            }
                        }
                    ,
                    'corsi':
                        {
                            type: 'w-checkbox',
                            layout:
                                {
                                    colClass: 'col-span-12',
                                }
                            ,
                            label: '',
                            ready() {
                                for (var i in this.value) {
                                    this.value[i] = '' + this.value[i];
                                }
                            }
                        }
                    ,
                    'nome':
                        {
                            divider: 'before',
                            dividerClass:
                                'text-primary-700 my-5',
                            dividerContentClass:
                                'font-bold border-1 p-2',
                            dividerContent:
                                'Dati anagrafici e di contatto',
                            type:
                                "w-input",
                        }
                    ,
                    'cognome':
                        {
                            type: "w-input",
                        }
                    ,
                    'emails':
                        {
                            type: "w-input",
                        }
                    ,
                    'sesso':
                        {
                            type: "w-select",
                            layout:
                                {
                                    colClass: 'col-span-6 md:col-span-3',
                                }
                            ,
                        }
                    ,
                    'luogo_nascita':
                        {
                            type: "w-input",
                        }
                    ,
                    'data_nascita':
                        {
                            type: "w-input",
                            inputType:
                                "date",
                            layout:
                                {
                                    colClass: 'col-span-6 md:col-span-3',
                                }
                            ,
                        }
                    ,
                    'indirizzo':
                        {
                            type: "w-input",
                        }
                    ,
                    'comune':
                        {
                            type: "w-input",
                        }
                    ,
                    'cap':
                        {
                            type: "w-input",
                        }
                    ,
                    'provincia_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'telefono':
                        {
                            type: "w-input",
                        }
                    ,
                    'scuola_id':
                        {
                            type: "w-autocomplete",
                            foormName:
                                'candidato',
                            viewType:
                                'edit',
                            labelFields:
                                [
                                    'id',
                                    'denominazione',
                                    'denominazione_istituto_riferimento',
                                    'codice',
                                    'comune',
                                    'provincia|sigla',
                                ],
                            clearButton:
                                true,
                            extraBind:
                                {
                                    'placeholder':
                                        "Digita le iniziali di una scuola...",
                                    'dropdown':
                                        true,
                                    'option-label':

                                        function (obj) {
                                            if (!obj.denominazione) {
                                                return null;
                                            }
                                            return obj.denominazione + ' - Cod: ' + obj.codice + ' - ' + obj["comunesns|nome"] + ' (' + obj["provincia|sigla"] + ') ';
                                        }

                                    ,
                                    'option-value':
                                        'id',
                                }
                            ,
                            label: 'Scuola',
                            divider:
                                'before',
                            dividerClass:
                                'text-primary-700 my-5',
                            dividerContentClass:
                                'font-bold border-1 p-2',
                            dividerContent:
                                'Scuola di provenienza',
                        }
                    ,
                    'scuola_estera':
                        {
                            type: 'w-input',
                        }
                    ,
                    'classe':
                        {
                            type: "w-select",
                            layout:
                                {
                                    colClass: 'col-span-6 md:col-span-3',
                                }
                        }
                    ,
                    'sezione':
                        {
                            type: "w-input",
                            layout:
                                {
                                    colClass: 'col-span-6 md:col-span-3',
                                }
                        }
                    ,
                    'gen1_titolo_studio_id':
                        {
                            type: "w-select",
                            divider:
                                'before',
                            dividerClass:
                                'text-primary-700 my-5',
                            dividerContentClass:
                                'font-bold border-1 p-2',
                            dividerContent:
                                'Dati aggiuntivi della famiglia',
                            //type : "w-input",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'gen2_titolo_studio_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'frat1_titolo_studio_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'frat2_titolo_studio_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'frat3_titolo_studio_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'gen1_professione_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'gen2_professione_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'gen1_professione_altro':
                        {
                            type: "w-input",
                        }
                    ,
                    'gen2_professione_altro':
                        {
                            type: "w-input",
                        }
                    ,
                    'note':
                        {
                            type: "w-textarea",
                        }
                    ,
                    'profilo':
                        {
                            type: "w-textarea",
                            divider:
                                'before',
                            dividerClass:
                                'text-primary-700 my-5',
                            dividerContentClass:
                                'font-bold border-1 p-2',
                            dividerContent:
                                'Profilo, esperienze, motivazioni',
                            layout:
                                {
                                    lastInRow: true,
                                }
                        }
                    ,
                    'partecipazione_concorsi':
                        {
                            type: "w-textarea",
                        }
                    ,
                    'inglese_livello_linguistico_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                            divider:
                                'before',
                            dividerClass:
                                'text-primary-700 my-5',
                            dividerContentClass:
                                'font-bold border-1 p-2',
                            dividerContent:
                                'Competenze linguistiche',
                        }
                    ,
                    'francese_livello_linguistico_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'tedesco_livello_linguistico_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'spagnolo_livello_linguistico_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'cinese_livello_linguistico_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'altre_competenze_linguistiche':
                        {
                            type: "w-input",
                        }
                    ,
                    'esperienze_estere':
                        {
                            type: "w-textarea",
                        }
                    ,
                    'settore_professionale':
                        {
                            type: "w-textarea",
                        }
                    ,
                    'motivazioni':
                        {
                            type: "w-textarea",
                        }
                    ,
                    'modalita_conoscenza_sns_id':
                        {
                            type: "w-select",
                            //domainValues : [],
                            //domainValuesOrder : [],
                            divider:
                                'before',
                            dividerClass:
                                'text-primary-700 my-5',
                            dividerContentClass:
                                'font-bold border-1 p-2',
                            dividerContent:
                                'Altre info',

                        }
                    ,
                    'informativa':
                        {
                            type: "w-select",
                            'label':
                                'Informativa privacy',
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'media':
                        {
                            type: "w-hidden",
                        }
                    ,
                    'tipo':
                        {
                            type: "w-hidden",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,
                    'user_id':
                        {
                            type: "w-hidden",
                            //domainValues : [],
                            //domainValuesOrder : [],
                        }
                    ,

                    'voti':
                        {
                            type: 'w-hasmany',
                            layout:
                                {
                                    'colClass':
                                        'col-span-12',
                                }
                            ,
                            label: '',
                            divider:
                                'before',
                            dividerClass:
                                'text-blue-700 my-5',
                            dividerContentClass:
                                'font-bold border-1 p-2',
                            dividerContent:
                                'Voti',


                            // template: {
                            //     name: "tpl-record",
                            //     layoutType: "full",
                            //     labelType: "none"
                            // },
                            hasmanyType:
                                'list',
                            hasmanyConf:
                                {
                                    getFieldName(name) {
                                        return 'voti-' + name + '[]';

                                    }
                                    ,
                                    actions: ['action-insert', 'action-delete', 'action-delete-selected'],
                                    modelName:
                                        'candidato_voti',
                                    fields:
                                        [
                                            'id',
                                            // 'nome_it',
                                            'materia_id',
                                            'voto_anno_1',
                                            'voto_anno_2',
                                            'voto_primo_quadrimestre',
                                        ],
                                    fieldsConfig:
                                        {
                                            id: {
                                                type: 'w-hidden',
                                            }
                                            ,
                                            materia_id: {
                                                type: 'w-select',
                                            }
                                            ,
                                            voto_anno_1: {
                                                type: 'w-input',
                                                inputType:
                                                    'number',
                                            }
                                            ,
                                            voto_anno_2: {
                                                type: 'w-input',
                                                inputType:
                                                    'number',
                                            }
                                            ,
                                            voto_primo_quadrimestre: {
                                                type: 'w-input',
                                                inputType:
                                                    'number',
                                            }
                                            ,
                                        }
                                }
                        }
                    ,
                    attachments: {
                        type: 'w-hasmany',

                        hasmanyConf:
                            {
                                langContext: 'candidato.fields.attachments',
                                fields: [
                                    'id', 'nome', 'resource', 'status'
                                ],
                                fieldsConfig:
                                    {
                                        resource: {
                                            type: 'w-upload-ajax',
                                            extensions:
                                                ['pdf', 'doc', 'docx'],
                                            //extensions : ['csv','xls'],
                                            maxFileSize:
                                                '2M',
                                            ajaxFields:
                                                {
                                                    field: 'attachments|resource',
                                                    resource_type:
                                                        'attachment'
                                                }
                                            ,
                                            modelName: 'candidato',
                                            previewConf:
                                                {
                                                    iconSize: 'fa-3x'
                                                }
                                            ,
                                            label: 'File',
                                        }
                                        ,
                                        status: {
                                            type: 'w-hidden',
                                        }
                                        ,
                                        id: {
                                            type: 'w-hidden',
                                        }
                                        ,
                                        nome: {
                                            type: 'w-hidden',
                                        }
                                        ,
                                    }
                            }

                    }
                    ,

                }

        }
        ,
        view:
            {
                type: 'v-view'
            }
    }
}
