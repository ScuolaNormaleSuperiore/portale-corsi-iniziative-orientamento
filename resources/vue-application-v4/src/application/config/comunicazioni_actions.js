import cs from "@cupparis-lib";


const actionConfs = {
    'action-invia-comunicazione'  : () => {
        return  {
            execute (event) {
                return _inviaComunicazione.apply(this, [event]);
            },
            _exportPdf(callback) {
                return _exportPdf.apply(this, [callback]);
            },
            actionType: 'record',
            title: 'Invia comunicazione',
            buttonClass: 'p-button-outlined p-button-success',
            icon: 'fa fa-envelope',
            text: null,
            json: null,
            autoreloadView: false,
            startMessage: 'Invio comunicazione in corso...',
            foormType: 'edit',
            routeName: 'foormaction_record',
        }
    },
    'action-invia-comunicazione-list'  : () => {
        return  {
            execute (event) {
                return _executeInviaComunicazione.apply(this, [event]);
            },
            _inviaComunicazione(callback) {
                return _inviaComunicazione.apply(this, [callback]);
            },
            actionType: 'global',
            title: 'Invia comunicazione',
            buttonClass: 'p-button-outlined p-button-success',
            icon: 'fa fa-envelope',
            text: 'Invia comunicazione',
            json: null,
            autoreloadView: false,
            startMessage: 'Invio comunicazione in corso...',
            foormType: 'list',
            routeName: 'foormaction_list',
        }
    }
}

function _executeInviaComunicazione(callback) {
    let tA = this;
    return new Promise(function (resolve,reject) {
        tA._inviaComunicazione(function (esito) {
            console.log('save back Event',event,esito);
            if (esito) {
                resolve();
            } else {
                reject();
            }

        })
    })
}

function _inviaComunicazione(callback) {
    let that = this;
    let options = this.viewInstance.metadata.fields?.tipo_comunicazione?.options;
    let options_order = this.viewInstance.metadata.fields?.tipo_comunicazione?.options_order;
    options = options || {'mail': 'mail'};
    options_order = options_order || ['mail'];
    let widgetConf = {
        type: 'w-select',
        domainValues: options,
        domainValuesOrder: options_order,
    };
    if (options_order.length <= 1) {
        _buildDestinatariComunicazione.apply(this, [options_order[0], callback]);
    } else {
        cs.CrudCore.inputDialog("Scegli il tipo di comunicazione da inviare", options_order[0], widgetConf, 'Invio comunicazione')
            .then((risposta) => {
                _buildDestinatariComunicazione.apply(this, [risposta, callback]);
            });
    }
}

function _buildDestinatariComunicazione(tipo, callback) {
    var that = this;
    var r = that.createRoute(this.routeName);

        r.setValues({
            modelName: that.viewInstance.modelName,
            actionName: 'get-destinatari-comunicazione',
            foormType: this.foormType,
        });
    if (this.foormType === 'edit') {
        r.setParams({
            id: that.modelData.id,
        });
    } else {
        r.setParams(that.viewInstance.getParams());
    }
    r.setParam('comunicazioneType', tipo)
    // console.log("ROUTE MIG",r,that.modelData.cosa_migrare,that.viewInstance.getValue()[that.index].cosa_migrare)//that.viewInstance.getRowDataByKey(that.index))
    that.waitStart()
    cs.Server.route(r, function (json) {
        that.waitEnd();
        that.json = json;
        if (json.error) {
            that.errorDialog(json.msg);
            return;
        }
        _createComunicazione.apply(this,[json.result.destinatari, tipo, callback]);
        //that.viewInstance.reload();
    })
}

function _createComunicazione(destinatari, tipo, callback) {
    let that = this;
    let conf = cs.CrudVars.modelConfs.ModelComunicazione().edit;
    conf.type = 'v-insert';
    conf.actionsConfig['action-save'] = {
        afterExecute() {
            let thatA = this;
            console.debug('component json', this.json, thatA);
            cs.CrudCore.waitStart();
            thatA.viewInstance.dialogInstance.hide();
            setTimeout(function () {
                cs.CrudCore.waitEnd();
            }, 100)
        }
    }
    if (['sms'].includes(tipo)) {
        conf.fields = conf.fields.filter(item => item !== 'attachments')
    }
    conf.afterDraw = function () {
        var thatB = this;
        setTimeout(function () {
            thatB.getWidget('destinatari').setValue(Object.keys(destinatari).join(','));
            thatB.getWidget('tipo').setValue(tipo);
            var accounts = thatB.metadata.accounts[tipo].options;
            var accounts_order = thatB.metadata.accounts[tipo].options_order;
            var accountValue = accounts_order[0];
            thatB.getWidget('send_account_id').setValue(accountValue);
            console.log("CONF READY", destinatari, accounts, thatB.metadata);
        }, 200)
    },
    cs.CrudCore.componentDialog('v-insert', conf, 'Nuova comunicazione ' + tipo);
}


export default actionConfs
