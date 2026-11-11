/**
 * Inserire qui eventuali configurazione della nostra applicazione.
 **/


import cs from 'cupparis-primevue';
import wPrivacy from "./wPrivacy.vue";
import vViewAnagrafica from "./vViewAnagrafica.vue";
import wTiptap from "./wTiptap.vue";

export default {
    install(app) {
        app.component('w-privacy', wPrivacy);
        app.component('v-view-anagrafica', vViewAnagrafica);
        cs.CrudCore.addComponent(app, 'w-tiptap', wTiptap);
    }
}
