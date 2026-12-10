<script>
import cs from "cupparis-primevue";
import TabbedManagePanel from "../components/TabbedManagePanel.vue";

export default {
  name: "TabelleGenericheTab",
  components: { TabbedManagePanel },
  mounted() {
    this.loaded = true;
  },
  data() {

    let models = {
      confAttivita : cs.CrudVars.modelConfs.ModelUnicoAttivita(),
      confProfessioni : cs.CrudVars.modelConfs.ModelUnicoProfessione(),
      confStatiCivili: cs.CrudVars.modelConfs.ModelUnicoStatoCivile(),
      confNatureGiuridiche: cs.CrudVars.modelConfs.ModelUnicoNaturaGiuridica(),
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
      { label: "Attività", icon: "fas fa-briefcase", manages: [models.confAttivita] },
      { label: "Professioni", icon: "fas fa-user-hard-hat", manages: [models.confProfessioni] },
      { label: "Nature giuridiche", icon: "fas fa-file-signature", manages: [models.confNatureGiuridiche] },
      { label: "Stati civili", icon: "fas fa-stamp", manages: [models.confStatiCivili] },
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
    <TabbedManagePanel title="Tabelle generiche" :tabs="tabs" />
  </div>
</template>

<style scoped>

</style>
