<script>
import cs from "cupparis-primevue";
import TabbedManagePanel from "../components/TabbedManagePanel.vue";

export default {
  name: "TabelleParametriAnagraficheTab",
  components: { TabbedManagePanel },
  mounted() {
    this.loaded = true;
  },
  data() {
    let models = {
      confTipologieAnagrafiche: cs.CrudVars.modelConfs.ModelUnicoTipologiaAnagrafica(),
      confCategorie: cs.CrudVars.modelConfs.ModelUnicoCategoria(),
      confNatureRelazioniAnagrafiche: cs.CrudVars.modelConfs.ModelUnicoNaturaRelazioneAnagrafica(),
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
      { label: "Tipologie anagrafiche", icon: "fas fa-users", manages: [models.confTipologieAnagrafiche] },
      { label: "Categorie", icon: "fas fa-list", manages: [models.confCategorie] },
      { label: "Nature relazioni anagrafiche", icon: "fas fa-handshake", manages: [models.confNatureRelazioniAnagrafiche] },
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
    <TabbedManagePanel title="Parametri anagrafiche" :tabs="tabs" />
  </div>
</template>

<style scoped></style>
