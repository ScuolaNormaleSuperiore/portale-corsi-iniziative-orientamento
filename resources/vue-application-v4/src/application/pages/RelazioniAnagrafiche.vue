<script>
import cs from "cupparis-primevue"
import Server from "@cupparis-lib/lib/Server";
import CrudCore from "@cupparis-lib/lib/CrudCore";
import {ref} from "vue";

export default {
  name: "RelazioniAnagrafiche",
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

    let confAdeIn = cs.CrudVars.modelConfs.ModelUnicoAdesioneIn();
    let confAdeOut = cs.CrudVars.modelConfs.ModelUnicoAdesioneOut();
    let confServIn = cs.CrudVars.modelConfs.ModelUnicoServizioIn();
    let confServOut = cs.CrudVars.modelConfs.ModelUnicoServizioOut();
    let confCarIn = cs.CrudVars.modelConfs.ModelUnicoCaricaIn();
    let confCarOut = cs.CrudVars.modelConfs.ModelUnicoCaricaOut();
    let confParServOut = cs.CrudVars.modelConfs.ModelUnicoPartecipazioneServizioOut();
    let confParAltOut = cs.CrudVars.modelConfs.ModelUnicoPartecipazioneAltroOut();
    let confParIn = cs.CrudVars.modelConfs.ModelUnicoPartecipazioneIn();

    confAdeIn.constraintValue = this.$route.params.pk;
    confAdeIn.constraintKey = 'aderito_id';
    confAdeOut.constraintValue = this.$route.params.pk;
    confAdeOut.constraintKey = 'aderente_id';
    confServIn.constraintValue = this.$route.params.pk;
    confServIn.constraintKey = 'aderito_id';
    confServOut.constraintValue = this.$route.params.pk;
    confServOut.constraintKey = 'aderente_id';
    confCarIn.constraintValue = this.$route.params.pk;
    confCarIn.constraintKey = 'aderito_id';
    confCarOut.constraintValue = this.$route.params.pk;
    confCarOut.constraintKey = 'aderente_id';
    confParServOut.constraintValue = this.$route.params.pk;
    confParServOut.constraintKey = 'aderente_id';
    confParAltOut.constraintValue = this.$route.params.pk;
    confParAltOut.constraintKey = 'aderente_id';
    confParIn.constraintValue = this.$route.params.pk;
    confParIn.constraintKey = 'aderito_id';

    let models = {
      'confAdeIn': confAdeIn,
      'confAdeOut': confAdeOut,
      'confServIn': confServIn,
      'confServOut': confServOut,
      'confCarIn': confCarIn,
      'confCarOut': confCarOut,
      'confParServOut': confParServOut,
      'confParAltOut': confParAltOut,
      'confParIn': confParIn,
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

      adesioniIn: true,
      adesioniOut: true,
      serviziIn: true,
      serviziOut: true,
      caricheIn: true,
      caricheOut: true,
      partecipazioniIn: true,
      partecipazioniServOut: true,
      partecipazioniAltOut: true,

      active: 0,
      prevRect: {left: 0, width: 0},

      tabs: [
        {label: 'Adesioni', icon: 'fas fa-user-check'},
        {label: 'Servizi', icon: 'fas fa-user-cog'},
        {label: 'Cariche', icon: 'fas fa-sitemap'},
        {label: 'Partecipazioni', icon: 'fas fa-user-chart'},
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
      that.confs.confAdeIn.list.titleMsg = function () {
        return "Adesioni a " + that.anagrafica.denominazione;
      }
      that.confs.confAdeOut.list.titleMsg = function () {
        return "Adesioni di " + that.anagrafica.denominazione + ' a terzi';
      }
      that.confs.confServIn.list.titleMsg = function () {
        return "Servizi offerti da " + that.anagrafica.denominazione;
      }
      that.confs.confServOut.list.titleMsg = function () {
        return "Servizi ricevuti " + that.anagrafica.denominazione + ' a terzi';
      }
      that.confs.confCarIn.list.titleMsg = function () {
        return "Cariche interne a " + that.anagrafica.denominazione;
      }
      that.confs.confCarOut.list.titleMsg = function () {
        return "Cariche ricoperte da " + that.anagrafica.denominazione;
      }
      that.confs.confParServOut.list.titleMsg = function () {
        return '<div class="text-xl">Partecipazioni di ' + that.anagrafica.denominazione + '<br/>a società di servizi e altri enti inclusi nel perimetro territoriale</div>';
      }
      that.confs.confParAltOut.list.titleMsg = function () {
        return '<div class="text-xl">Altre partecipazioni di ' + that.anagrafica.denominazione + '</div>';
      }

      that.confs.confParIn.list.titleMsg = function () {
        return '<div class="text-xl">Partecipazioni in ' + that.anagrafica.denominazione + '</div>';
      }
    },
    setActiveConfs() {
      var that = this;
      let anagrafica = that.anagrafica;

      that.adesioniIn = that.anagrafica.org ? true : false;
      //that.adesioniOut = true;
      that.serviziIn = that.anagrafica.org ? true : false;
      //that.serviziOut = true;
      that.caricheIn = that.anagrafica.fisica_giuridica === 'G' ? true : false;
      that.caricheOut = that.anagrafica.fisica_giuridica === 'F' ? true : false;
      that.partecipazioniIn = that.anagrafica.fisica_giuridica === 'G' ? true : false;
      //that.partecipazioniServOut = true;
      //that.partecipazioniAltOut = true;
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
        Relazioni anagrafiche di {{ anagrafica.denominazione }}
      </div>
      <div class="bg-surface-0 dark:bg-surface-950 relative overflow-hidden">
        <div class="overflow-x-auto" style="scrollbar-width: none">
          <ul ref="listRef" class="p-0 m-0 list-none flex select-none relative">
            <template v-for="(item, index) of tabs" :key="index">
              <li class="flex-1 relative">
                <a
                    :class="[
                                    'cursor-pointer py-3 px-2 flex items-center justify-center transition-colors duration-150 hover:text-primary',
                                    {
                                        'text-primary dark:text-primary-400 font-medium': active === index,
                                        'text-surface-500 dark:text-surface-400': active !== index
                                    }
                                ]"
                    @click="setActiveTab($event, index)"
                >
                  <i v-if="item.icon" class="mr-2" :class="item.icon"></i>
                  {{ item.label }}
                </a>
                <span
                    v-if="active === index"
                    class="absolute bottom-0 w-full h-0.5 z-20 bg-primary transition-transform translate-x-[var(--tab-dx)] scale-x-[var(--tab-dw)] duration-300 ease-in-out"
                ></span>
              </li>
            </template>
          </ul>
        </div>
        <div class="absolute bottom-0 left-0 w-full h-0.5 bg-surface-200 dark:bg-surface-700"/>
      </div>
      <div class="mt-6">

        <div v-if="active === 0">

          <div class="grid grid-cols-2 gap-2">

            <div class="col col-span-2" v-if="adesioniIn">
              <c-manage :conf="confs.confAdeIn"></c-manage>
            </div>

            <div class="col col-span-2 block" v-if="adesioniIn && adesioniOut">
              <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>
            </div>

            <div class="col col-span-2" v-if="adesioniOut">
              <c-manage :conf="confs.confAdeOut"></c-manage>
            </div>

          </div>

        </div>
        <div v-else-if="active === 1">
          <div class="grid grid-cols-2 gap-2">

            <div class="col col-span-2" v-if="serviziIn">
              <c-manage :conf="confs.confServIn"></c-manage>
            </div>

            <div class="col col-span-2 block" v-if="serviziIn && serviziOut">
              <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>
            </div>

            <div class="col col-span-2" v-if="serviziOut">
              <c-manage :conf="confs.confServOut"></c-manage>
            </div>

          </div>
        </div>
        <div v-else-if="active === 2">

          <div class="grid grid-cols-2 gap-2">

            <div class="col col-span-2" v-if="caricheIn">
              <c-manage :conf="confs.confCarIn"></c-manage>
            </div>

            <div class="col col-span-2 block" v-if="caricheIn && caricheOut">
              <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>
            </div>

            <div class="col col-span-2" v-if="caricheOut">
              <c-manage :conf="confs.confCarOut"></c-manage>
            </div>

          </div>

        </div>

        <div v-else-if="active === 3">

          <div class="grid grid-cols-2 gap-2">

            <div class="col col-span-2" v-if="partecipazioniServOut">
              <c-manage :conf="confs.confParServOut"></c-manage>
            </div>

            <div class="col col-span-2" v-if="partecipazioniAltOut">
              <c-manage :conf="confs.confParAltOut"></c-manage>
            </div>

            <div class="col col-span-2 block" v-if="partecipazioniServOut && partecipazioniIn">
              <hr class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"/>
            </div>

            <div class="col col-span-2" v-if="partecipazioniIn">
              <c-manage :conf="confs.confParIn"></c-manage>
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
