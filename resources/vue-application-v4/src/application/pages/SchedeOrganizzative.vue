<script>
import cs from "cupparis-primevue"
import Server from "@cupparis-lib/lib/Server";
import CrudCore from "@cupparis-lib/lib/CrudCore";
import {ref} from "vue";

export default {
  name: "SchedeOrganizzative",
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

    let confServ = cs.CrudVars.modelConfs.ModelOrganizzativoServizioDelega();
    let confPers = cs.CrudVars.modelConfs.ModelOrganizzativoPersonale();
    let confAssoc = cs.CrudVars.modelConfs.ModelOrganizzativoAssociati();
    let confAss = cs.CrudVars.modelConfs.ModelOrganizzativoAssicurazione();
    let confForm = cs.CrudVars.modelConfs.ModelOrganizzativoFormazione();

    let models = {
      'confServ': confServ,
      'confAss': confAss,
      'confForm': confForm,
      'confAssoc': confAssoc,
      'confPers': confPers,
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

    //confAssIn.insert.constraintValue = this.$route.params.created_by;
    let data = {
      loaded: false,

      active: 0,
      prevRect: {left: 0, width: 0},

      tabs: [
        {label: 'Servizi e deleghe', icon: 'fal fa-share-alt'},
        {label: 'Personale e consistenza', icon: 'fal fa-user-hard-hat'},
        {label: 'Associati / Clienti', icon: 'fal fa-user-check'},
        {label: 'Quote e indiretto', icon: 'fas fa-hand-holding-usd'},
        {label: 'Bilanci', icon: 'fal fa-chart-line'},
        {label: 'Assicurazioni', icon: 'fal fa-shield-check'},
        {label: 'Formazione', icon: 'fal fa-graduation-cap'},
        // {label: 'Bilancio', icon: 'fal fa-chart-line'},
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
        Schede organizzative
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
              <c-manage :conf="confs.confServ"></c-manage>
            </div>

          </div>

        </div>

        <div v-else-if="active === 1">

          <div class="grid grid-cols-2 gap-2">

            <div class="col col-span-2">
              <c-manage :conf="confs.confPers"></c-manage>
            </div>


          </div>

        </div>

        <div v-else-if="active === 2">
          <div class="grid grid-cols-2 gap-2">

            <div class="col col-span-2">
              <c-manage :conf="confs.confAssoc"></c-manage>
            </div>

          </div>
        </div>
        <div v-else-if="active === 3">

          <div class="grid grid-cols-2 gap-2">

<!--            <div class="col col-span-2">-->
<!--              <c-manage :conf="confs.confAss"></c-manage>-->
<!--            </div>-->

          </div>

        </div>
        <div v-else-if="active === 4">

          <div class="grid grid-cols-2 gap-2">

<!--            <div class="col col-span-2">-->
<!--              <c-manage :conf="confs.confAss"></c-manage>-->
<!--            </div>-->

          </div>

        </div>
        <div v-else-if="active === 5">

          <div class="grid grid-cols-2 gap-2">

            <div class="col col-span-2">
              <c-manage :conf="confs.confAss"></c-manage>
            </div>

          </div>

        </div>

        <div v-else-if="active === 6">

          <div class="grid grid-cols-2 gap-2">

            <div class="col col-span-2">
              <c-manage :conf="confs.confForm"></c-manage>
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
