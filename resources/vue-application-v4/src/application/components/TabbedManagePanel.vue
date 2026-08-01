<script>
/**
 * Pannello a tab con una o più manage per tab.
 * Props:
 *   - title: titolo della sezione
 *   - tabs: array di { label, icon?, manages: [ conf, ... ] }
 *     ogni conf è l'oggetto passato a c-manage
 */
export default {
  name: "TabbedManagePanel",
  props: {
    title: {
      type: String,
      default: "",
    },
    tabs: {
      type: Array,
      required: true,
      // ogni tab: { label: string, icon?: string, manages: [ conf, ... ] }
      default: () => [],
    },
  },
  data() {
    return {
      active: 0,
      prevRect: { left: 0, width: 0 },
    };
  },
  mounted() {
    if (this.$refs.listRef) {
      const listEl = this.$refs.listRef;
      const activeTab = listEl.children[this.active];
      if (activeTab) {
        this.prevRect = activeTab.getBoundingClientRect();
      }
    }
  },
  methods: {
    setActiveTab(event, index) {
      if (this.active === index) return;
      this.active = index;

      const tab = event.currentTarget.parentElement;
      const newRect = tab.getBoundingClientRect();
      const dx = this.prevRect.left - newRect.left;
      const dw = this.prevRect.width / newRect.width;

      this.$refs.listRef.style.setProperty("--tab-dx", `${dx}px`);
      this.$refs.listRef.style.setProperty("--tab-dw", dw);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          this.$refs.listRef.style.setProperty("--tab-dx", "0px");
          this.$refs.listRef.style.setProperty("--tab-dw", 1);
        });
      });

      tab.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest",
      });
      this.prevRect = newRect;
    },
  },
};
</script>

<template>
  <div class="bg-surface-0 dark:bg-surface-950 p-9 md:p-12 lg:p-20 col-span-2">
    <div v-if="title" class="text-3xl text-surface-800 mb-8">
      {{ title }}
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
                    'text-primary dark:text-primary-400 font-medium':
                      active === index,
                    'text-surface-500 dark:text-surface-400': active !== index,
                  },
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
      <div
        class="absolute bottom-0 left-0 w-full h-0.5 bg-surface-200 dark:bg-surface-700"
      />
    </div>
    <div class="mt-6">
      <template v-for="(tab, tabIndex) in tabs" :key="tabIndex">
        <div v-show="active === tabIndex" class="grid grid-cols-2 gap-2">
          <template v-for="(conf, manageIndex) in tab.manages" :key="manageIndex">
            <div v-if="manageIndex > 0" class="col-span-2 block">
              <hr
                class="h-[1px] mx-auto my-4 mt-8 border border-primary w-1/2"
              />
            </div>
            <div class="col-span-2">
              <c-manage :conf="conf"></c-manage>
            </div>
          </template>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped></style>
