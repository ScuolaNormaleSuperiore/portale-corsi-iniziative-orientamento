import cs from "cupparis-primevue";

export default () => {
    return {
        modelName: 'dscuola',
        providerName: 'dscuola',
        importTitolo: 'Importazione scuole pubbliche',
        importDesc: 'app.import-desc-scuola-pubblica',
        importFile: 'Seleziona il file csv',
        importLoading: 'Importazione e analisi delle scuole',
        importSaving: 'Salvataggio delle scuole importate',
        loadDatafileRouteName: 'load_datafile',
        saveDatafileRouteName: 'save_datafile',
        // importLinkExample : '/pippo/3',
        //importLinkDesc : 'qui puoi trovare come deve essere il file excel',
        confUpload: {
            value: null,
            name: "resource",
            maxFileSize: "10M",
            modelName: 'dscuola',
            extensions: [
                "csv",
            ],
            ajaxFields: {
                resource_type: "attachment",
                field: 'resource',
            },
            routeName: null,

        },

        viewUpload: {
            modelName: 'dscuola',
            fields: [
                // 'vettore_id',
                // 'giorni',

            ],
            fieldsConfig: {

            },
            routeName: null,
        },
        viewList: {
            modelName: 'dscuola',
            fields: [
                //'datafile_sheet',
                'row',

                'ANNOSCOLASTICO',
                'AREAGEOGRAFICA',
                'REGIONE',
                'PROVINCIA',
                'CODICEISTITUTORIFERIMENTO',
                'DENOMINAZIONEISTITUTORIFERIMENTO',
                'CODICESCUOLA',
                'DENOMINAZIONESCUOLA',
                'INDIRIZZOSCUOLA',
                'CAPSCUOLA',
                'CODICECOMUNESCUOLA',
                'DESCRIZIONECOMUNE',
                'DESCRIZIONECARATTERISTICASCUOLA',
                'DESCRIZIONETIPOLOGIAGRADOISTRUZIONESCUOLA',
                'INDICAZIONESEDEDIRETTIVO',
                'INDICAZIONESEDEOMNICOMPRENSIVO',
                'INDIRIZZOEMAILSCUOLA',
                'INDIRIZZOPECSCUOLA',
                'SITOWEBSCUOLA',
                'SEDESCOLASTICA',

            ],
            // routeName : 'datafile_data',
            // constraintKey : 'datafile_id',
        },

        viewSave: {
            modelName: 'dscuola',
            routeName: null,
            // fields: [
            //     'vettore_id',
            //     'giorni',
            //
            // ],
            // fieldsConfig: {
            //     vettore_id: {
            //         type: 'w-select',
            //     },
            //     giorni: {
            //         type: 'w-checkbox',
            //     }
            // }
        }


    }
}
