<script>
import cs from "cupparis-primevue";
import TabbedManagePanel from "../components/TabbedManagePanel.vue";

export default {
  name: "RelazioniAnagraficheGeneraliT",
  components: { TabbedManagePanel },
  mounted() {
    this.loaded = true;
  },
  data() {
    let confAde = cs.CrudVars.modelConfs.ModelUnicoAdesione();
    let confServ = cs.CrudVars.modelConfs.ModelUnicoServizio();
    let confCar = cs.CrudVars.modelConfs.ModelUnicoCarica();
    let confPar = cs.CrudVars.modelConfs.ModelUnicoPartecipazione();

    let models = {
      confAde,
      confServ,
      confCar,
      confPar,
    };

    for (var m in models) {
      var conf = models[m];
      conf.autoUpdateHash = false;
      if (conf.edit && conf.edit.actionsConfig) {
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
    }

    const tabs = [
      { label: "Adesioni", icon: "fas fa-user-check", manages: [models.confAde] },
      { label: "Servizi", icon: "fas fa-user-cog", manages: [models.confServ] },
      { label: "Cariche", icon: "fas fa-sitemap", manages: [models.confCar] },
      {
        label: "Partecipazioni",
        icon: "fas fa-user-chart",
        manages: [models.confPar],
      },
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
    <TabbedManagePanel title="Relazioni anagrafiche" :tabs="tabs" />
  </div>
</template>

<style scoped></style>
