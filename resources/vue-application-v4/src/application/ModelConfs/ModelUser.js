export default () => {
    return {
        "modelName": "user",
        "search": {
            modelName: 'user',
            type: "v-search",
            fields: [
                "roles|id",
            ],
            fieldsConfig: {
                'roles|id': {
                    type: "w-select",
                },

            },
            advancedFields: [],
            actionsConfig: {},
            searchWithButton: true,
        },
        "list": {
            "modelName": "user",
            "type": "v-list",
            "actions": [
                "action-insert",
                "action-edit",
                "action-delete",
                // "action-delete-selected",
            ],
            "fields": [
                'id','email','nome','cognome','scuola',
                'email_verified_at',
                // 'fotos',
                'banned',
                'mainrole'
            ],
            "fieldsConfig": {
                scuola : {
                    type: 'w-custom',
                    ready() {
                        var html = "<div>";

                        if (this.modelData.mainrole === 'Scuola') {
                            if (this.modelData.scuola && this.modelData.scuola.codice) {
                                html += this.modelData.scuola.codice + '<br/>'
                                    + this.modelData.scuola.denominazione;
                            } else {
                                html += "Nessuna scuola associata";
                            }
                        }

                        html +="</div>"

                        this.value = html;
                    }
                },
                email_verified_at: {
                    type: 'w-swap',
                    modelName: 'user',
                },
                banned: {
                    type: 'w-swap',
                    modelName: 'user',
                    switchClass: 'form-switch-danger banned',
                    dataSwitched: true,
                    label: 'Attivo',
                },
            },
            "orderFields": {},
        },
        edit: {
            modelName: 'user',
            type: 'v-edit',
            actions: ['action-save', 'action-save-back', 'action-back'],
            fields: [//'info',
                'email',
                // 'name',
                'mainrole',
                'password', 'password_confirmation',
                'nome',
                'cognome',
                'scuola_id',
                // 'empty',
                // 'fotos','attachments'
            ],
            afterDraw() {

            },

            methods: {
                fillData: function (route, json) {
                    var that = this;
                    if (json.metadata.is_auth) {
                        that.fieldsConfig.mainrole = 'w-hidden';
                    }
                    that.$options.methods.fillData.apply(that, [route, json]);
                },
                completed() {
                    // console.log('widget mainrole',this.getWidget('mainrole'))
                    // var widget = this.getWidget('mainrole');
                    // if (widget.type === 'w-hidden') {
                    //     this.getWidget('asl_id').jQe().closest('.asl_id').addClass('d-none');
                    // } else
                    //     widget.showHideUsl();
                }
            },
            fieldsConfig: {
                mainrole: {
                    type: 'w-select',
                    change() {
                        console.log('mainrole value', this.getValue())
                        var value = this.getValue();
                        if (value === 5) {
                            this.view.showWidget('scuola_id');
                        } else {
                            this.view.hideWidget('scuola_id');
                        }
                    }

                },
                banned: 'w-radio',
                password: {
                    type: 'w-input',
                    inputType: 'password',
                },
                password_confirmation: {
                    type: 'w-input',
                    inputType: 'password',
                },
                //roles : 'w-select',

                'scuola_id': {
                    type: "w-autocomplete",
                    foormName: 'user',
                    viewType: 'edit',
                    labelFields: [
                        'id',
                        'denominazione',
                        'denominazione_istituto_riferimento',
                        'codice',
                        'comunesns|nome',
                        'provincia|sigla',
                    ],
                    clearButton: true,
                    extraBind: {
                        'placeholder': "Digita le iniziali di una scuola...",
                        'dropdown': true,
                        'option-label': function (obj) {
                            if (!obj.denominazione) {
                                return null;
                            }
                            return obj.denominazione + ' - Cod: ' + obj.codice + ' - ' + obj["comunesns|nome"] + ' (' + obj["provincia|sigla"] + ') ';
                        },
                        'option-value': 'id',
                    },
                    label: 'Scuola',
                    divider: 'before',
                    dividerClass: 'text-primary-700 my-5',
                    dividerContentClass: 'font-bold border-1 p-2',
                    dividerContent: 'Scuola associata',
                },
            },
            actionsConfig: {}
        },

    }
}
