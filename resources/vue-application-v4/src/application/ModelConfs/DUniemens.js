import {userApp} from '../stores/userApp';

export default () => {
    return {
        cRef: 'importUniemens',
        modelName: 'duniemens',
        providerName: 'duniemens',
        loadDatafileRouteName: 'load_uniemens',
        saveDatafileRouteName: 'save_datafile_json',
        confUpload: {
            value: null,
            name: "resource",
            maxFileSize: "2M",
            modelName: 'duniemens',
            extensions: [
                "xml"
            ],
            ajaxFields: {
                resource_type: "attachment",
                field: 'resource',
            },
            routeName: null,
        },

        viewUpload: {
            modelName: 'duniemens',
            fields: [
                // 'mappatura_id'
            ],
            fieldsConfig: {
                // 'mappatura_id' : {
                //     type: 'w-hidden',
                // }
            },
            routeName: null,
        },
        viewList: {
            modelName: 'duniemens',
            type : 'v-datafile-list',
            fields: [
                // 'datafile_sheet',
                'row',
                "CAP",
                "Localita",
                "Spedizioniere",
            ],
            routeName: 'datafile_json_data',
        },

        viewSave: {
            modelName: 'duniemens',
            routeName: null,
            //type : 'v-edit',
            //fields: ['user_id'],
            value : {},
            fieldsConfig: {
                // user_id: {
                //     type: 'w-input',
                //     //inputType : 'hidden',
                //     ready() {
                //         let that = this;
                //         console.debug('userInfo',userApp().userInfo)
                //         userApp().getUserInfo().then(() => {
                //             that.value = userApp().userInfo.id;
                //         })
                //     }
                // },
            }
        },
        listData: {
            type : 'v-datafile-list',
            modelName: 'duniemens',
            fields: [
                // 'prezzario_id'
            ],
            fieldsConfig: {
                // prezzario_id: {
                //     type: 'w-select',
                // }
            }
        },
        //"importDescHtml": "headerImportMappatura.html",
        // listData: {
        //
        //     // fields: [
        //     //     'vettore_id'
        //     // ],
        //     // fieldsConfig: {
        //     //     vettore_id: {
        //     //         type: 'w-select',
        //     //     }
        //     // }
        // }
    }
}
