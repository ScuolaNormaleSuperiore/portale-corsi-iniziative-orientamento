import cs from "cupparis-primevue";

export default () => {
    return {
        modelName: 'dscuolaparitaria',
        providerName: 'dscuolaparitaria',
        importTitolo: 'Importazione scuole paritarie',
        importDesc: 'app.import-desc-scuola-paritaria',
        importFile: 'Seleziona il file csv',
        importLoading: 'Importazione e analisi delle scuole',
        importSaving: 'Salvataggio delle scuole importate',
        loadDatafileRouteName: 'load_datafile',
        saveDatafileRouteName: 'save_datafile',
        // importLinkExample : '/pippo/3',
        confUpload: {
            value: null,
            name: "resource",
            maxFileSize: "10M",
            modelName: 'dscuolaparitaria',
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
            modelName: 'dscuolaparitaria',
            fields: [
                // 'vettore_id',
                // 'giorni',

            ],
            fieldsConfig: {},
            routeName: null,
        },
        viewList: {
            modelName: 'dscuolaparitaria',
            fields: [
                //'datafile_sheet',
                'row',

                'ANNOSCOLASTICO',
                'AREAGEOGRAFICA',
                'REGIONE',
                'PROVINCIA',

                'CODICESCUOLA',
                'DENOMINAZIONESCUOLA',
                'INDIRIZZOSCUOLA',
                'CAPSCUOLA',
                'CODICECOMUNESCUOLA',
                'DESCRIZIONECOMUNE',

                'DESCRIZIONETIPOLOGIAGRADOISTRUZIONESCUOLA',

                'INDIRIZZOEMAILSCUOLA',
                'INDIRIZZOPECSCUOLA',
                'SITOWEBSCUOLA',


            ],
            // routeName : 'datafile_data',
            // constraintKey : 'datafile_id',
        },

        viewSave: {
            modelName: 'dscuolaparitaria',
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
