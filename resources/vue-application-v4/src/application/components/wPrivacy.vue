<script>
import cs from 'cupparis-primevue';

export default {
  name: "wPrivacy",
  extends: cs.wBase,
  data() {
    return {
      cs,

    }
  },
  methods: {
    isFisica() {
      return this.modelData.fisica_giuridica === 'F';
    },
    hasDelega() {
      return parseInt(this.value.delega) > 0;
    },
    download(delega) {
      let that = this;
      cs.Server.get('/api/' + delega.url, {}, function (json) {
        cs.CrudCore.waitEnd()
        if (json.error) {
          cs.CrudCore.errorDialog(json.msg)
          return
        }
        //let prefix = cs.CrudVars.useApi?'/api':'';
        //document.location.href = prefix + json.result.link
        console.log('downloadType', json);
        let ext = json.result['ext'] ? json.result['ext'] : '.pdf';
        let filename = json.result['name'] ? json.result['name'] : ('Allegato' + ext);
        cs.CrudHelpers.createRuntimeDownload(json.result['content'], json.result['mime'], filename);
      })

    },
  }
}
</script>
<template>
  <div class="flex justify-start items-center gap-2">
    <div v-if="hasDelega()" @click="download(modelData.delega)" class="cursor-pointer text-center">
      <i class="text-primary fal fa-lg fa-file" title="Clicca per scaricare la delega"></i>
      <!--      <div class="text-xs mt-1">{{ modelData.delega.name }}</div>-->
    </div>
    <div v-else>
      <i class='text-danger fal fa-lg fa-file' title='Delega mancante'></i>
    </div>

    <template v-if="isFisica()">
      <div v-if="modelData.email">
        <i class='text-success fal fa-lg fa-envelope' :title="modelData.email"></i>
      </div>
      <div v-else>
        <i class='text-danger fal fa-lg fa-envelope' title='E-mail mancante'></i>
      </div>
      <div>
        <i class='text-success fal fa-lg fa-user' title='Rappresentante legale non previsto'></i>
      </div>
    </template>
    <template v-else>
      <div v-if="value.email">
        <i class='text-success fal fa-lg fa-envelope' :title="value.email"></i>
      </div>
      <template v-else>
        <div v-if="modelData.rapp_legale.id">
          <a :href="'/#/manage/edit/ModelUnicoAnagrafica/'+modelData.rapp_legale.id" target='_blank'>
            <i class='text-warn fal fa-lg fa-envelope' title='Rapp. legale senza email: clicca per modificare la anagrafica in una nuova scheda'></i>
          </a>
        </div>
        <div v-else>
          <i class='text-danger fal fa-lg fa-envelope' title='Rappresentante legale mancante'></i>
        </div>
      </template>

      <div v-if="modelData.rapp_legale.id">
        <i class='text-success fal fa-lg fa-user' :title="modelData.rapp_legale.denominazione"></i>
      </div>
      <div v-else>
        <i class='text-danger fal fa-lg fa-user' title='Rappresentante legale mancante'></i>
      </div>
    </template>
  </div>

</template>