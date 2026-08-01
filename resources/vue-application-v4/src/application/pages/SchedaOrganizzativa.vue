<script>
import cs from "cupparis-primevue"
import Server from "@cupparis-lib/lib/Server";
import CrudCore from "@cupparis-lib/lib/CrudCore";
import {ref} from "vue";

export default {
  name: "SchedaOrganizzativa",
  components: {},
  mounted() {

    var that = this;
    that.anagraficaId = this.$route.params.pk;

    var r = cs.CrudCore.createRoute('view');
    r.setValues({
      modelName: 'unico_anagrafica',
      pk: that.anagraficaId,
    });

    r.setParams({});

    // console.log("ROUTE MIG",r,that.modelData.cosa_migrare,that.viewInstance.getValue()[that.index].cosa_migrare)//that.viewInstance.getRowDataByKey(that.index))
    cs.CrudCore.waitStart()
    Server.route(r, function (json) {
      cs.CrudCore.waitEnd();
      if (json.error) {
        cs.CrudCore.errorDialog(json.msg);
        return;
      }
      that.anagrafica = json.result;
      that.setActiveConfs();
      that.setListTitles();


      that.loaded = true;

      if (that.$refs.listRef) {
        const activeTab = that.$refs.that.$refs.listRef.children[that.active];

        if (activeTab) {
          that.prevRect = activeTab.getBoundingClientRect();
        }
      }

      // cs.CrudCore.alertSuccess("Import eseguito con successo")
      // that.viewInstance.reload();
    })
  },
  data() {

    let confOrgServIn = cs.CrudVars.modelConfs.ModelOrganizzativoServizioDelegaIn();

    confOrgServIn.constraintValue = this.$route.params.pk;
    confOrgServIn.constraintKey = 'anagrafica_id';

    let confOrgFormIn = cs.CrudVars.modelConfs.ModelOrganizzativoFormazioneIn();

    confOrgFormIn.constraintValue = this.$route.params.pk;
    confOrgFormIn.constraintKey = 'anagrafica_id';

    let confOrgAssIn = cs.CrudVars.modelConfs.ModelOrganizzativoAssicurazioneIn();

    confOrgAssIn.constraintValue = this.$route.params.pk;
    confOrgAssIn.constraintKey = 'anagrafica_id';

    let confOrgAssocIn = cs.CrudVars.modelConfs.ModelOrganizzativoAssociatiIn();

    confOrgAssocIn.constraintValue = this.$route.params.pk;
    confOrgAssocIn.constraintKey = 'anagrafica_id';

    let confOrgPersIn = cs.CrudVars.modelConfs.ModelOrganizzativoPersonaleIn();

    confOrgPersIn.constraintValue = this.$route.params.pk;
    confOrgPersIn.constraintKey = 'anagrafica_id';

    let models = {
      'confOrgServIn': confOrgServIn,
      'confOrgFormIn': confOrgFormIn,
      'confOrgAssIn': confOrgAssIn,
      'confOrgAssocIn': confOrgAssocIn,
      'confOrgPersIn': confOrgPersIn,
    }

    for (var m in models) {
      var conf = models[m];
      conf.autoUpdateHash = false;
      if (conf.edit) {
        conf.edit.actionsConfig['action-save-back'] = {
          afterExecute() {
            var that = this;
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

    }

    //confAdeIn.insert.constraintValue = this.$route.params.created_by;
    let data = {
      anagraficaId: null,
      anagrafica: {},
      loaded: false,

      serviziIn: true,
      formazioneIn: true,
      assicurazioneIn: true,
      associatiIn: true,
      personaleIn: true,

      active: 0,
      prevRect: {left: 0, width: 0},

      tabs: [
        {label: 'Servizi e deleghe', icon: 'fal fa-share-alt'},
        {label: 'Personale e consistenza', icon: 'fal fa-user-hard-hat'},
        {label: 'Associati / Clienti', icon: 'fal fa-user-check'},
        {label: 'Quote e indiretto', icon: 'fas fa-hand-holding-usd'},
        {label: 'Bilancio', icon: 'fal fa-chart-line'},
        {label: 'Assicurazioni', icon: 'fal fa-shield-check'},
        {label: 'Formazione', icon: 'fal fa-graduation-cap'},
      ],

      confs: models,

      // confFormePagamento : cs.CrudVars.modelConfs.ModelUnicoFormaPagamento(),
      // confBanche : cs.CrudVars.modelConfs.ModelUnicoBanca(),
      // confServiziBancari : cs.CrudVars.modelConfs.ModelUnicoServizioBancario(),
    };

    // for (var m in models) {
    //   var conf = models[m];
    //   conf.autoUpdateHash = false;
    //   conf.edit.actionsConfig['action-save-back'] = {
    //     afterExecute() {
    //       var that =this;
    //       // console.log('MANAGE',that,that.manageInstance);
    //       if (that.manageInstance && that.manageInstance.autoUpdateHash) {
    //         this.$router.back();
    //       } else {
    //         that.manageInstance.mode = 'list';
    //         that.manageInstance.getViewList().reload();
    //       }
    //     }
    //   }
    //
    // }

    return data;
  },
  methods: {

    setListTitles() {
      var that = this;
      that.confs.confOrgServIn.list.titleMsg = function () {
        return "Servizi e deleghe offerti da " + that.anagrafica.denominazione;
      }
      that.confs.confOrgFormIn.list.titleMsg = function () {
        return "Formazione fornita da " + that.anagrafica.denominazione;
      }
      that.confs.confOrgAssIn.list.titleMsg = function () {
        return "Assicurazioni di " + that.anagrafica.denominazione;
      }
      that.confs.confOrgAssocIn.list.titleMsg = function () {
        return "Associati/clienti di " + that.anagrafica.denominazione;
      }
      that.confs.confOrgPersIn.list.titleMsg = function () {
        return "Personale e consistenza di " + that.anagrafica.denominazione;
      }
    },
    setActiveConfs() {
      var that = this;
      let anagrafica = that.anagrafica;

      that.serviziIn = true;
      that.formazioneIn = true;
      that.assicurazioneIn = true;
      that.associatiIn = true;
      that.personaleIn = true;
    },
    setActiveTab(event, index) {
      {
        var that = this;
        if (that.active === index) return;

        that.active = index;

        // Indicator Animation
        const tab = event.currentTarget.parentElement;
        const newRect = tab.getBoundingClientRect();

        const dx = that.prevRect.left - newRect.left;
        const dw = that.prevRect.width / newRect.width;

        that.$refs.listRef.style.setProperty('--tab-dx', `${dx}px`);
        that.$refs.listRef.style.setProperty('--tab-dw', dw);

        // Next frame
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            that.$refs.listRef.style.setProperty('--tab-dx', '0px');
            that.$refs.listRef.style.setProperty('--tab-dw', 1);
          });
        });

        tab.scrollIntoView({behavior: 'smooth', block: 'nearest', inline: 'nearest'});

        that.prevRect = newRect;
      }
      ;
    }
  }
}
</script>


<template>
  <div class="grid grid-cols-2 gap-2" v-if="loaded">


    <div class="bg-surface-0 dark:bg-surface-950 p-9 md:p-12 lg:p-20 col-span-2">
      <div class="text-3xl text-surface-800 mb-8">
        Scheda organizzativa di {{ anagrafica.denominazione }}
      </div>
      <div class="bg-surface-0 dark:bg-surface-950 p-1 py-3">
        <ul class="bg-primary p-2 m-0 list-none flex flex-wrap overflow-x-auto select-none rounded-xl gap-3 w-full md:w-full">
          <template v-for="(item, index) of tabs" :key="index">
            <li class="flex-1">
              <a
                  class="cursor-pointer px-4 py-3 flex items-center justify-start transition-colors duration-150 rounded-xl gap-2"
                  :class="{
                            'bg-surface-0 dark:bg-surface-950 text-surface-900 dark:text-surface-0': active === index,
                            'text-primary-contrast hover:bg-primary-emphasis': active !== index
                        }"
                  @click="setActiveTab($event, index)"
              >
                <i v-if="item.icon" class="mr-0" :class="item.icon"></i>
                <span>{{ item.label }}</span>
              </a>
            </li>
          </template>
        </ul>
      </div>
      <div class="mt-6">

        <div v-if="active === 0">

          <div class="grid grid-cols-2 gap-2">

            <div class="col col-span-2" v-if="serviziIn">
              <c-manage :conf="confs.confOrgServIn"></c-manage>
            </div>

          </div>

        </div>
        <div v-else-if="active === 1">


          <div class="grid grid-cols-2 gap-2">
            <div class="col col-span-2" v-if="personaleIn">
              <c-manage :conf="confs.confOrgPersIn"></c-manage>
            </div>

          </div>
        </div>
        <div v-else-if="active === 2">

          <div class="grid grid-cols-2 gap-2">
            <div class="col col-span-2" v-if="associatiIn">
              <c-manage :conf="confs.confOrgAssocIn"></c-manage>
            </div>

          </div>

        </div>

        <div v-else-if="active === 3">

          <div class="grid grid-cols-2 gap-2">


          </div>

        </div>
        <div v-else-if="active === 4">

          <div class="grid grid-cols-2 gap-2">


          </div>

        </div>
        <div v-else-if="active === 5">

          <div class="grid grid-cols-2 gap-2">
            <div class="col col-span-2" v-if="assicurazioneIn">
              <c-manage :conf="confs.confOrgAssIn"></c-manage>
            </div>


          </div>

        </div>
        <div v-else-if="active === 6">

          <div class="grid grid-cols-2 gap-2">
            <div class="col col-span-2" v-if="formazioneIn">
              <c-manage :conf="confs.confOrgFormIn"></c-manage>
            </div>


          </div>

        </div>
      </div>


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
