<script>
import cs from "cupparis-primevue"

export default {
  name: "TabelleBancarie",
  components: {},
  mounted() {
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

    return models;
  }
}
</script>

<template>
  <div class="grid grid-cols-2 gap-2">

    <div class="col col-span-2">
      <c-manage :conf="confFormePagamento"></c-manage>
    </div>

    <div class="col col-span-2 block">
      <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>
    </div>

    <div class="col col-span-2 xl:col-span-1">
      <c-manage :conf="confBanche"></c-manage>
    </div>

    <div class="col col-span-2 block xl:hidden">
      <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>
    </div>

    <div class="col col-span-2 xl:col-span-1">
      <c-manage :conf="confServiziBancari"></c-manage>
    </div>

    <div class="col col-span-2">
      <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>
    </div>


<!--    <div class="col col-span-2 xl:col-span-1">-->
<!--      <c-manage :conf="confNatureGiuridiche"></c-manage>-->
<!--    </div>-->

<!--    <div class="col col-span-2">-->
<!--      <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>-->
<!--    </div>-->

  </div>
</template>

<style scoped>

</style>
