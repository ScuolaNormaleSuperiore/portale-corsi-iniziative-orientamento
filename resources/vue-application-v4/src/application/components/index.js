/**
 * Inserire qui eventuali configurazione della nostra applicazione.
 **/


import wPrivacy from "./wPrivacy.vue";
import vViewAnagrafica from "./vViewAnagrafica.vue";

export default {
    install(app) {
        app.component('w-privacy',wPrivacy);
        app.component('v-view-anagrafica',vViewAnagrafica);
    }
}
