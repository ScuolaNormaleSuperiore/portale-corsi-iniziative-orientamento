<script>
import cs from "cupparis-primevue"
import Server from "@cupparis-lib/lib/Server";
import CrudCore from "@cupparis-lib/lib/CrudCore";
import {ref} from "vue";

export default {
  name: "RelazioniAnagraficheGenerali",
  components: {},
  mounted() {

    var that = this;



      that.loaded = true;

      if (that.$refs.listRef) {
        const activeTab = that.$refs.that.$refs.listRef.children[that.active];

        if (activeTab) {
          that.prevRect = activeTab.getBoundingClientRect();
        }
      }
  },
  data() {

    let confAde = cs.CrudVars.modelConfs.ModelUnicoAdesione();
    let confServ = cs.CrudVars.modelConfs.ModelUnicoServizio();
    let confCar = cs.CrudVars.modelConfs.ModelUnicoCarica();
    let confPar = cs.CrudVars.modelConfs.ModelUnicoPartecipazione();

    let models = {
      'confAde': confAde,
      'confServ': confServ,
      'confCar': confCar,
      'confPar': confPar,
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
      loaded: false,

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
        Relazioni anagrafiche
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

            <div class="col col-span-2">
              <c-manage :conf="confs.confAde"></c-manage>
            </div>

          </div>

        </div>
        <div v-else-if="active === 1">
          <div class="grid grid-cols-2 gap-2">

            <div class="col col-span-2">
              <c-manage :conf="confs.confServ"></c-manage>
            </div>

          </div>
        </div>
        <div v-else-if="active === 2">

          <div class="grid grid-cols-2 gap-2">

            <div class="col col-span-2">
              <c-manage :conf="confs.confCar"></c-manage>
            </div>

          </div>

        </div>

        <div v-else-if="active === 3">

          <div class="grid grid-cols-2 gap-2">

            <div class="col col-span-2">
              <c-manage :conf="confs.confPar"></c-manage>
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
