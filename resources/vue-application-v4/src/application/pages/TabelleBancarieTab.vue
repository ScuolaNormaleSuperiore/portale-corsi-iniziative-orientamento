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
      confFormePagamento : cs.CrudVars.modelConfs.ModelUnicoFormaPagamento(),
      confBanche : cs.CrudVars.modelConfs.ModelUnicoBanca(),
      confServiziBancari : cs.CrudVars.modelConfs.ModelUnicoServizioBancario(),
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
      { label: "Forme di pagamento", icon: "fas fa-credit-card", manages: [models.confFormePagamento] },
      { label: "Banche", icon: "fas fa-university", manages: [models.confBanche] },
      { label: "Servizi bancari", icon: "fas fa-hand-holding-usd", manages: [models.confServiziBancari] },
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
    <TabbedManagePanel title="Tabelle bancarie" :tabs="tabs" />
  </div>
</template>

<style scoped>

</style>
