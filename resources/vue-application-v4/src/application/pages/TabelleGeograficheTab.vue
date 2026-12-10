<script>
import cs from "cupparis-primevue";
import TabbedManagePanel from "../components/TabbedManagePanel.vue";

export default {
  name: "TabelleGeograficheTab",
  components: { TabbedManagePanel },
  mounted() {
    this.loaded = true;
  },
  data() {

    let models = {
      confComuni : cs.CrudVars.modelConfs.ModelUnicoComune(),
      confProvince : cs.CrudVars.modelConfs.ModelUnicoProvincia(),
      confNazioni : cs.CrudVars.modelConfs.ModelUnicoNazione(),
      confRegioni : cs.CrudVars.modelConfs.ModelUnicoRegione(),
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
      { label: "Comuni", icon: "fas fa-city", manages: [models.confComuni] },
      { label: "Province", icon: "fas fa-tree", manages: [models.confProvince] },
      { label: "Regioni", icon: "fas fa-map", manages: [models.confRegioni] },
      { label: "Nazioni", icon: "fas fa-atlas", manages: [models.confNazioni] },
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
    <TabbedManagePanel title="Tabelle geografiche" :tabs="tabs" />
  </div>
</template>

<style scoped>

</style>
