<script>
import cs from "cupparis-primevue";
import TabbedManagePanel from "../components/TabbedManagePanel.vue";

export default {
  name: "TabelleBancarieTab",
  components: { TabbedManagePanel },
  mounted() {
    this.loaded = true;
  },
  data() {

    let models = {
      confTipologieAnagrafiche : cs.CrudVars.modelConfs.ModelUnicoTipologiaAnagrafica(),
      confCategorie : cs.CrudVars.modelConfs.ModelUnicoCategoria(),
      confTipologieIndirizzi : cs.CrudVars.modelConfs.ModelUnicoTipologiaIndirizzo(),
      confTipiPossesso : cs.CrudVars.modelConfs.ModelUnicoTipoPossesso(),
      confTipiAllegati : cs.CrudVars.modelConfs.ModelUnicoTipoAllegato(),
      confNatureRelazioniAnagrafiche : cs.CrudVars.modelConfs.ModelUnicoNaturaRelazioneAnagrafica(),
    };

    for (var m in models) {
      var conf = models[m];
      conf.autoUpdateHash = false;
      conf.edit.actionsConfig['action-save-back'] = {
        afterExecute() {
          var that =this;
          // console.log('MANAGE',that,that.manageInstance);
          if (that.manageInstance && that.manageInstance.autoUpdateHash) {
            this.$router.back();
          } else {
            that.manageInstance.mode = 'list';
            that.manageInstance.getViewList().reload();
          }
        }
      }

    }

    const tabs = [
      { label: "Tipologie anagrafiche", icon: "fas fa-users", manages: [models.confTipologieAnagrafiche] },
      { label: "Categorie", icon: "fas fa-list", manages: [models.confCategorie] },
      { label: "Tipologie indirizzi", icon: "fas fa-map-marker-alt", manages: [models.confTipologieIndirizzi] },
      { label: "Tipi di possesso", icon: "fas fa-file-certificate", manages: [models.confTipiPossesso] },
      { label: "Tipi di allegati", icon: "fas fa-folder", manages: [models.confTipiAllegati] },
      { label: "Nature relazioni anagrafiche", icon: "fas fa-handshake", manages: [models.confNatureRelazioniAnagrafiche] },
    ];

    return {
      loaded: false,
      tabs,
    };

  }
}
</script>

<template>
  <div class="grid grid-cols-2 gap-2" v-if="loaded">
    <TabbedManagePanel title="Parametri applicativi" :tabs="tabs" />
  </div>
</template>

<style scoped>

</style>
