<script>
import cs from "cupparis-primevue";

// const vList = cs.vList;
// const vRecord = cs.vRecord;
// const WUploadAjax = cs.WUploadAjax;

export default {
  name: "ImportUniemens",
  mounted() {
  },
  data() {
    var mainThat = this;

    let uploadConf = {
      "type": "v-record",
      "langContext": null,
      "routeName": null,
      "fields": [
        "resource"
      ],
      "value": {},
      actions: ['action-save', 'action-back'], // 'action-cancel'],
      actionsConfig: {
        'action-back': {
          disabled() {
            return mainThat.step === 'upload';
          },
          buttonClass: 'p-button-outlined p-button-success',
          execute() {
            mainThat.reset();
            return true;
          }
        },
        'action-save': {
          text: 'app.import-button',
          disabled() {
            return mainThat.step !== 'uploaded';
          },
          execute() {
            var that = this;

            var r = that.createRoute('foormaction_record');
            r.setValues({
              modelName: 'duniemens',
              actionName: 'load-uniemens',
              foormType: 'list'
            });
            let w = that.viewInstance.getWidget('resource');
            if (!w || !w.getValue()) {
              that.alertError('Inserire il file da importare');
              return;
            }
            let value = JSON.parse(w.getValue());

            r.setParam('fileName', value.id);
            r.setParam('resource', value);
            mainThat.step = 'loading';

            cs.CrudCore.waitStart('Caricamento file....')
            cs.Server.route(r, function (json) {
              cs.CrudCore.waitEnd();
              console.log('json', json);
              if (json.error) {
                mainThat.step = 'upload'
                that.alertError(json.msg);
                return;
              }

              mainThat.$refs.viewList.value = json.result.data;
              mainThat.$refs.viewList.errors = json.result.errors;
              mainThat.$refs.viewList.fileName = json.result.fileName;
              mainThat.$refs.viewList.reload();

              mainThat.step = 'load'
              console.log('job end', mainThat.step)
              console.log('job end 2', mainThat.$refs.viewList)

              return;

            })


            return true;//that.importForm();
          },

        }
      },
      "fieldsConfig": {
        "resource": {
          name: 'resource',
          type: 'w-upload-ajax',
          layout: {
            labelPosition: 'none',
          },
          maxFileSize: '2M',
          routeName: 'uploadfile',
          modelName: 'duniemens',
          extensions: [
            'csv'
          ],
          ajaxFields: {
            field: 'resource',
            resource_type: 'attachment'
          },


          onError() {
            var that = this;

          },
          onSuccess() {

            mainThat.step = 'uploaded';
          },
        }
      },
      "layout": {
        "cols": 2,
        "labelPosition": "top"
      },
      "widgetsConfig": {},
      "recordActionsConf": {}
    }

    let listConf = {
      fileName: false,
      "type": "v-datafile-list",
      autoload: false,
      "langContext": "duniemens.fields",
      "orderFields": {},
      "metadata": {
        "order": {
          "direction": "ASC",
          "field": "id"
        }
      },
      "pagination": {
        "per_page": 1000
      },
      titleMsg() {
        return "Dati file UNIEMENS</div>"
      },
      headerParagraph() {
        return "<div class='text-base'>I dati sono aggregati per azienda/anno." +
            "<br/>Selezionare le righe da salvare, tra parentesi sono visualizzati i dati attualmente disponibili sul sistema per azienda/anno." +
            "<br/>Le righe con errori (azienda non trovata o altro...) non verranno salvate.</div>";
      },
      "selected": null,
      "primaryKey": "row",
      "recordActionsConf": [],
      "collectionActions": {},
      "widgetsConfig": [],
      "selectedRow": null,
      "menuModel": [],
      "routeName": null,
      "fields": [
        "row",
        "id",
        'anno',
        'ccua',
        'denominazione',
        'oti_full_time',
        'oti_part_time',
        'otd_full_time',
        'otd_part_time',
        // 'oti_full_time_correnti',
        // 'oti_part_time_correnti',
        // 'otd_full_time_correnti',
        // 'otd_part_time_correnti',
      ],
      fieldsConfig: {
        'row': {
          type: 'w-text',
          label: 'Progr.'
        },
        'id': {
          type: 'w-hidden',
        },
        'oti_full_time': {
          type: 'w-custom',
          ready() {
            this.value = this.value + ' (' + this.modelData.oti_full_time_correnti + ')';
          }
        },
        'oti_part_time': {
          type: 'w-custom',
          ready() {
            this.value = this.value + ' (' + this.modelData.oti_part_time_correnti + ')';
          }
        },
        'otd_full_time': {
          type: 'w-custom',
          ready() {
            this.value = this.value + ' (' + this.modelData.otd_full_time_correnti + ')';
          }
        },
        'otd_part_time': {
          type: 'w-custom',
          ready() {
            this.value = this.value + ' (' + this.modelData.otd_part_time_correnti + ')';
          }
        },
      },
      "value": [],
      actions: ['action-save'], // 'action-cancel'],
      actionsConfig: {
        'action-save': {
          text: 'app.salva',
          needSelection: true,
          execute() {
            var that = this;

            let ids = that.viewInstance.selectedRows();

            if (ids.length == 0) {
              that.alertError('Selezionare almeno una riga da salvare.');
              return;
            }

            var r = that.createRoute('foormaction_record');
            r.setValues({
              modelName: 'duniemens',
              actionName: 'save-uniemens',
              foormType: 'list'
            });

            r.setParam('ids', ids);
            r.setParam('fileName', that.viewInstance.fileName);
            // mainThat.step = 'saving';

            cs.CrudCore.waitStart('Salvataggio dei dati....')
            cs.Server.route(r, function (json) {
              cs.CrudCore.waitEnd();
              console.log('json', json);
              if (json.error) {
                that.alertError(json.msg);
                return;
              }
              console.log('job end', mainThat.step)
              that.alertSuccess("Dati salvati con successo");
              mainThat.reset();

              return;

            })


            return true;//that.importForm();
          },

        }
      },
    }

    return {
      'uploadConf': uploadConf,
      'listConf': listConf,
      'step': 'upload',
    };
  },
  methods: {
    reset() {
      this.step = 'upload';
      this.$refs.viewUpload.getWidget('resource').reset();
    }
  }
}
</script>

<template>

  <Card ref="el">
    <template #title>
      <slot name="title">
        Importazione file UNIEMENS
      </slot>
    </template>
    <template #content>
      <slot name="description">
        <div class="mb-0">
          Importazione dati del personale
        </div>
      </slot>

      <div
          class="panel panel-default">
        <!--          v-if="step == 'upload'" -->
        <h5>Importazione dati da file XML</h5>
        <!--        <div class="flex gap-2" v-if="conf.importLinkExample">-->
        <!--          <div class="pt-1">{{ conf.importLinkDesc?translate(conf.importLinkDesc):translate('app.import-link-desc') }}</div>-->
        <!--          <a href="conf.importLinkExample" target="_blank">-->
        <!--            <i class="fa-2x fa fa-download"></i>-->
        <!--          </a>-->
        <!--        </div>-->
        <div class="col-12">
          <div>Seleziona il file .xml da importare</div>
          <v-insert :conf="uploadConf" ref="viewUpload"></v-insert>
        </div>

        <div v-show="['load'].indexOf(step) >= 0">
          <!-- <v-datafile-list :conf="_listConf()"></v-datafile-list> -->
          <v-datafile-list :conf="listConf" ref="viewList"></v-datafile-list>
        </div>

      </div>
      <!--      <div v-if="['saving','loading'].indexOf(step) >= 0">-->
      <!--        <ProgressBar mode="indeterminate">-->
      <!--          <div v-if="step==='loading'">-->
      <!--            {{ conf.importLoading?translate(conf.importLoading):translate('app.import-loading') }}-->
      <!--          </div>-->
      <!--          <div v-if="step==='saving'">-->
      <!--            {{ conf.importSaving?translate(conf.importSaving):translate('app.import-saving') }}-->
      <!--          </div>-->
      <!--        </ProgressBar>-->
      <!--      </div>-->
      <!--      <div v-if="['tosave','load'].indexOf(step) >= 0" >-->
      <!--        <div>{{ conf.importLoadingSuccess?translate(conf.importLoadingSuccess):translate('app.import-loading-success') }}</div>-->
      <!--        <hr/>-->
      <!--        <v-record v-if="step=='tosave'" :conf="_saveConf()" ref="viewSave"></v-record>-->
      <!--        &lt;!&ndash; <v-datafile-list :conf="_listConf()"></v-datafile-list> &ndash;&gt;-->
      <!--        <v-datafile-list :conf="_listConf()" ref="viewList"></v-datafile-list>-->
      <!--      </div>-->
    </template>
  </Card>

</template>

<style scoped>

</style>
