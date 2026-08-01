<script>
import cs from "cupparis-primevue"

export default {
  name: "TabelleParametri",
  components: {},
  mounted() {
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

    return models;
  }
}
</script>

<template>
  <div class="grid grid-cols-2 gap-2">



    <div class="col col-span-2">
      <c-manage :conf="confTipologieAnagrafiche"></c-manage>
    </div>

    <div class="col col-span-2">
      <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>
    </div>

    <div class="col col-span-2 xl:col-span-1">
      <c-manage :conf="confCategorie"></c-manage>
    </div>

    <div class="col col-span-2 block xl:hidden">
      <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>
    </div>

    <div class="col col-span-2 xl:col-span-1">
      <c-manage :conf="confTipologieIndirizzi"></c-manage>
    </div>

    <div class="col col-span-2 block">
      <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>
    </div>

    <div class="col col-span-2 xl:col-span-1">
        <c-manage :conf="confTipiPossesso"></c-manage>
    </div>

    <div class="col col-span-2 block xl:hidden">
      <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>
    </div>

    <div class="col col-span-2 xl:col-span-1">
      <c-manage :conf="confTipiAllegati"></c-manage>
    </div>

    <div class="col col-span-2 block">
      <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>
    </div>

    <div class="col col-span-2 xl:col-span-1">
      <c-manage :conf="confNatureRelazioniAnagrafiche"></c-manage>
    </div>

  </div>
</template>

<style scoped>

</style>
