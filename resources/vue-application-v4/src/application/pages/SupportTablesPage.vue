<template>
    <InlineMessage class="p-3 m-1" severity="info">
        <div>Gestione Tabelle di supporto per la configurazione amministrativa.</div>
    </InlineMessage>
    <div class="mt-3 flex flex-wrap gap-2 support-tables-menu border border-primary-500 rounded p-1">
        <Button
            v-for="item in menuItems"
            :key="item.label"
            :label="item.label"
            :icon="item.icon"
            :severity="selectedLabel === item.label ? 'primary' : 'secondary'"
            :outlined="selectedLabel === item.label"
            :text="selectedLabel !== item.label"
            @click="selectItem(item)"
        />
    </div>
    <hr/>
    <div v-if="conf">
        <c-manage :conf="conf"></c-manage>
    </div>
    <div v-if="confEdit">
        <c-view :conf="confEdit"></c-view>
    </div>
</template>

<script>
import cs from "cupparis-primevue";

export default {
    data() {
        let that = this;
        const menuItems = [
            {
                label: 'Materie scolastiche', icon: 'fa fa-book-open',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelMateria());
                }
            },
            {
                label: 'Nazioni', icon: 'fa fa-map-marker-alt',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelNazione());
                }
            },
            {
                label: 'Regioni', icon: 'fa fa-map-marker-alt',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelRegione());
                }
            },
            {
                label: 'Province', icon: 'fa fa-map-marker-alt',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelProvincia());
                }
            },
            {
                label: 'Comuni', icon: 'fa fa-map-marker-alt',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelComune());
                }
            },
            {
                label: 'Professioni', icon: 'fa fa-briefcase',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelProfessione());
                }
            },
            {
                label: 'Titoli di studio', icon: 'fa fa-graduation-cap',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelTitoloStudio());
                }
            },
            {
                label: 'Livelli linguistici', icon: 'fa fa-language',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelLivelloLinguistico());
                }
            },
            {
                label: 'Modalita Conoscenza Sns', icon: 'fa fa-question-circle',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelModalitaConoscenzaSns());
                }
            },
            {
                label: 'Filtri di selezione iniziative', icon: 'fa fa-sliders-h',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelFiltroSelezione());
                }
            },
            {
                label: 'Classi orientamento', icon: 'fa fa-cogs',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelClasse());
                }
            },
            {
                label: 'Materie orientamento', icon: 'fa fa-cogs',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelMateriaOrientamento());
                }
            },
            {
                label: 'Categorie video', icon: 'fab fa-youtube',
                command() {
                    that.setConf(cs.CrudVars.modelConfs.ModelCategoriaVideo());
                }
            },
          {
            label: 'Categorie iniziative', icon: 'fa fa-list-alt',
            command() {
              that.setConf(cs.CrudVars.modelConfs.ModelCategoriaIniziativa());
            }
          },
          {
            label: 'Orari', icon: 'fa fa-clock',
            command() {
              that.setConf(cs.CrudVars.modelConfs.ModelOrario());
            }
          },

        ];

        return {
            menuItems: menuItems,
            selectedLabel: null,
            conf: null,
            confEdit: null,
        };
    },
    methods: {
        selectItem(item) {
            this.selectedLabel = item.label;
            item.command();
        },
        setConf(conf) {
            let that = this;
            let cf = conf;//cs.CrudCore.clone(conf);
            cf.autoUpdateHash = false;
            that.conf = null;
            that.confEdit = null;
            setTimeout(function () {
                that.conf = cf;
            }, 20)
        },

        setConfEdit(conf, pk) {
            let that = this;
            let ce = cs.CrudCore.clone(conf.edit);
            ce.pk = pk;
            ce.actions = ['action-save']
            that.conf = null;
            that.confEdit = null;
            setTimeout(function () {
                that.confEdit = ce;
            }, 20)
        }
    }
};
</script>
