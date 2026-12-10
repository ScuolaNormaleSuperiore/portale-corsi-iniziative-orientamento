<script>
import cs from "cupparis-primevue";
import TabbedManagePanel from "../components/TabbedManagePanel.vue";

export default {
  name: "TabelleOrganizzativoTab",
  components: { TabbedManagePanel },
  mounted() {
    this.loaded = true;
  },
  data() {

    let models = {
      confAttivitaFormazione : cs.CrudVars.modelConfs.ModelOrganizzativoAttivitaFormazione(),
      confEntiFormazione : cs.CrudVars.modelConfs.ModelOrganizzativoEnteFormazione(),
      confAttivitaAssicurativa : cs.CrudVars.modelConfs.ModelOrganizzativoAttivitaAssicurativa(),
      confTipologiaCopertura : cs.CrudVars.modelConfs.ModelOrganizzativoTipologiaCopertura(),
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
      { label: "Attività formazione", icon: "far fa-graduation-cap", manages: [models.confAttivitaFormazione] },
      { label: "Enti formazione", icon: "fal fa-university", manages: [models.confEntiFormazione] },
      { label: "Attività assicurative", icon: "fal fa-shield-check", manages: [models.confAttivitaAssicurativa] },
      { label: "Tipologie coperture", icon: "fal fa-car-crash", manages: [models.confTipologiaCopertura] },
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
    <TabbedManagePanel title="Tabelle scheda organizzativa" :tabs="tabs" />
  </div>
</template>

<style scoped>

</style>
