import cs from "@cupparis-lib";
import Server from "@cupparis-lib/lib/Server";
import CrudCore from "@cupparis-lib/lib/CrudCore";

export default () => {
    return {
        hideSearch : true,
        title: 'Partecipazioni a società di servizi e altri enti inclusi nel perimetro territoriale',
        modelName: 'unico_partecipazione_servizio',
        search: {
            modelName: 'unico_partecipazione_servizio',
            type: "v-search",
            fields: [

            ],
            fieldsConfig: {
                'quota': {
                    type: "w-input",
                },
                'gal': {
                    type: "w-input",
                }
            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,
            basicSearch : false,

        },

        list: {
            modelName: 'unico_partecipazione_servizio',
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
                'aderito',
                'natura_relazione',
                'quotap',
                // 'annotazioni',

            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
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
                natura_relazione: {
                    type: 'w-belongsto',
                    labelFields: [
                        'descrizione'
                    ],
                },
                quotap : {
                    type: 'w-text',
                    numberFormat: {
                        options: {
                            style: 'percent',
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        }
                    }
                }
            },
            orderFields: {}

        },

        edit: {
            modelName: 'unico_partecipazione_servizio',
            type: "v-edit",
            actions: ['action-save-back', 'action-back'],
            actionsConfig: {},
            fields: [
                'id',
                'aderito_id',
                'aderente_id',
                'natura_relazione_id',
                'quota',
                'partecipata',
                'annotazioni',
                // 'gal',
            ],
            fieldsConfig: {
                id: {
                    type: 'w-hidden',
                },
                partecipata : {
                  type: 'w-custom',
                  label: 'info partecipata',
                    ready() {
                        var that = this;
                        console.log("PARVALLL",this.value);
                        var html = '<div class="grid grid-cols-2">';
                        html += '<div class="col col-span-1">Nat. giuridica</div>';
                        html += '<div class="col col-span-1">'+(this.value.natura_giuridica || 'N.D.') +'</div>';
                        html += '<div class="col col-span-1">Attività</div>';
                        html += '<div class="col col-span-1">'+(this.value.attivita || 'N.D.')+'</div>';
                        html += '<div class="col col-span-1">Area geogr. rif.</div>';
                        html += '<div class="col col-span-1">'+(this.value.area_geografica_riferimento|| 'N.D.')+'</div>';
                        html += '<div class="col col-span-1">GAL</div>';
                        html += '<div class="col col-span-1">'+(this.value.gal === 'undefined' ? 'N.D.' : (this.value.gal ? 'SI' : 'NO'))+'</div>';
                        html += '<div class="col col-span-1">Bil. obbligatorio</div>';
                        html += '<div class="col col-span-1">'+(this.value.bilancio_obbligatorio=== 'undefined' ? 'N.D.' : (this.value.bilancio_obbligatorio ? 'SI' : 'NO'))+'</div>';
                        html += '</div>';
                        this.value = html;
                    }

                },
                'aderito_id': {
                    type: "w-autocomplete",
                    defaultValue: {
                        id: -1,
                        text: 'Seleziona...'
                    },
                    clearButton: true,
                    foormName: 'unico_partecipazione_servizio',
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
                    change(v) {
                        var that = this;
                        var r = that.createRoute('foormaction_record');
                        r.setValues({
                            modelName: 'unico_anagrafica',
                            actionName: 'partecipata-data',
                            foormType: 'edit',
                        });

                        r.setParams({anagrafica_id : v});
                        cs.CrudCore.waitStart();
                        Server.route(r, function (json) {
                            that.waitEnd();
                            that.json = json;
                            console.log("AVVVJ",json);
                            if (json.error) {
                                that.errorDialog(json.msg);
                                return;
                            }
                            that.viewInstance.getWidget('partecipata').setValue(json.result);
                            that.viewInstance.getWidget('partecipata').ready();
                        })
                    }
                },
                'aderente_id': {
                    type: "w-select",
                },
                'natura_relazione_id': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
                'quota': {
                    type: "w-input",
                    inputType: "number",
                },
                'gal': {
                    type: "w-select",
                    //domainValues : [],
                    //domainValuesOrder : [],
                },
            }

        },
    }
}
