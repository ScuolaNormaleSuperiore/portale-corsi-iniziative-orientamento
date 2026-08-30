<template>

      <div class="flex gap-8 flex-col px-8 w-full">
        <div class="grid grid-cols-1 gap-8 md:grid-cols-1 lg:grid-cols-1 w-full">
          <div class="shadow-sm bg-surface-0 dark:bg-surface-900 rounded-2xl p-8 md:col-span-1 lg:col-span-2">
            <div class="flex items-center justify-between">
              <span class="text-xl font-medium text-surface-900 dark:text-surface-0">Dashboard SNS Backend</span>
            </div>
          </div>
        </div>
      </div>
</template>
<script setup>
import Button from 'primevue/button';
import MeterGroup from 'primevue/metergroup';

import {ref} from 'vue';

const search = ref('');
const selectedNav = ref('Home');
const navs = ref([
  { label: 'Home', icon: 'pi pi-home' },
  { label: 'Bookmark', icon: 'pi pi-bookmark' },
  { label: 'Users', icon: 'pi pi-users' },
  { label: 'Comments', icon: 'pi pi-comments' },
  { label: 'Calendar', icon: 'pi pi-calendar' }
]);
const bottomNavs = ref([
  { label: 'Question', icon: 'pi pi-question-circle' },
  { label: 'Settings', icon: 'pi pi-cog' }
]);
const meterItems = [
  {
    label: 'New Subscriptions',
    value: 20,
    color: 'var(--p-cyan-500)'
  },
  {
    label: 'Renewal Contracts',
    value: 20,
    color: 'var(--p-amber-500)'
  },
  {
    label: 'Upsell Revenue',
    value: 20,
    color: 'var(--p-violet-500)'
  },
  {
    label: 'Add-On Sales',
    value: 20,
    color: 'var(--p-pink-500)'
  }
];
</script>
