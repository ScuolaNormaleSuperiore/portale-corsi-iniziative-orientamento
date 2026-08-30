<template>
  <Card>
    <!--    <template #title>-->
    <!--      Profilo-->
    <!--    </template>-->
    <template #content>
      <!--      <div class="grid" v-for="(field,name) in userData">-->
      <!--        <template v-if="name == 'mainrole'">-->
      <!--          <div class="col-3">{{ name }}</div>-->
      <!--          <div class="col-9">{{ field.name }}</div>-->
      <!--        </template>-->
      <!--        <template v-else>-->
      <!--          <div class="col-3">{{ name }}</div>-->
      <!--          <div class="col-9">{{ field }}</div>-->
      <!--        </template>-->

      <!--      </div>-->

      <v-edit v-if="userConf !== null" :conf="userConf">

      </v-edit>
    </template>
  </Card>


</template>
<script setup>
import cs from 'cupparis-primevue'
import {ref, onMounted, watch} from 'vue';
import ModelUser from "@/application/ModelConfs/ModelUser";
import {userApp} from "@/application/stores/userApp";
const userData = ref(userApp().getUserInfo());

const userConf = ref(null)

onMounted( () => {
  console.log("MOUnTEDDD::: ");
    cs.Server.get('/api/me',{},(json) => {
        console.debug('json',json);
        userData.value = json
        //userData.value.mainrole =
    })
})

watch(() => userData.value.id, (newStatus, oldStatus) => {
  console.log("WATCHHHH::: ",newStatus);
  if (parseInt(newStatus) >= 1) {
    userConf.value = cs.CrudVars.modelConfs.ModelUser().selfedit;
    userConf.value.pk = userData.value.id;
    console.debug('mainrole', userData.value.mainrole.name, userConf.value);
    userConf.value.mainrolestring = userData.value.mainrole.name;
    // Inserisci qui il codice da eseguire quando lo stato è 'complete'
  }
});

</script>


<!--const userData = ref({})-->

