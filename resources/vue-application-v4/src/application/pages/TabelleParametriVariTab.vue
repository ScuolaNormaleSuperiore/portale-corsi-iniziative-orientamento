<script>
import cs from "cupparis-primevue";
import TabbedManagePanel from "../components/TabbedManagePanel.vue";

export default {
  name: "TabelleParametriVariTab",
  components: { TabbedManagePanel },
  mounted() {
    this.loaded = true;
  },
  data() {
    let models = {
      confTipologieIndirizzi: cs.CrudVars.modelConfs.ModelUnicoTipologiaIndirizzo(),
      confTipiPossesso: cs.CrudVars.modelConfs.ModelUnicoTipoPossesso(),
      confTipiAllegati: cs.CrudVars.modelConfs.ModelUnicoTipoAllegato(),
      confSettori: cs.CrudVars.modelConfs.ModelUnicoSettore(),
    };

    for (var m in models) {
      var conf = models[m];
      conf.autoUpdateHash = false;
      conf.edit.actionsConfig["action-save-back"] = {
        afterExecute() {
          var that = this;
          if (that.manageInstance && that.manageInstance.autoUpdateHash) {
            this.$router.back();
          } else {
            that.manageInstance.mode = "list";
            that.manageInstance.getViewList().reload();
          }
        },
      };
    }

    const tabs = [
      { label: "Tipologie indirizzi", icon: "fas fa-map-marker-alt", manages: [models.confTipologieIndirizzi] },
      { label: "Tipi di possesso", icon: "fas fa-file-certificate", manages: [models.confTipiPossesso] },
      { label: "Tipi di allegati", icon: "fas fa-folder", manages: [models.confTipiAllegati] },
      { label: "Settori", icon: "fas fa-tag", manages: [models.confSettori] },
    ];

    return {
      loaded: false,
      tabs,
    };
  },
};
</script>

<template>
  <div class="grid grid-cols-2 gap-2" v-if="loaded">
    <TabbedManagePanel title="Parametri vari" :tabs="tabs" />
  </div>
</template>

<style scoped></style>
