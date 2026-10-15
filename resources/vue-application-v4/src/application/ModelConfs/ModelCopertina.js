
export default () => {
    return {
    modelName : 'copertina',
    search: {
        type: 'v-search',
        modelName : 'copertina',
        fields: [
			'titolo_it',

        ],
        fieldsConfig: {
			'titolo_it' : {
                type : "w-input",
			},

        },

    },
    list: {
        type: 'v-list',
        modelName : 'copertina',
        actions : [
            'action-insert',
            'action-edit',
            'action-delete',
        ],
        fields: [
			'occhiello_it',
			'titolo_it',
			'sottotitolo_it',
			'link',
			'homepage',
			'ordine',
			'attivo',

        ],
        fieldsConfig: {
			'occhiello_it' : {
                type : "w-text",
			},
			'titolo_it' : {
                type : "w-text",
			},
			'sottotitolo_it' : {
                type : "w-text",
			},
			'link' : {
                type : "w-text",
			},
			'homepage' : {
                type : "w-swap",
                modelName : '{{$modelName}}',
			},
			'ordine' : {
                type : "w-text",
			},
			'attivo' : {
                type : "w-swap",
                modelName : '{{$modelName}}',
			},

        },
        orderFields : {
			'occhiello_it' : 'occhiello_it',
			'titolo_it' : 'titolo_it',
			'sottotitolo_it' : 'sottotitolo_it',
			'link' : 'link',
			'homepage' : 'homepage',
			'ordine' : 'ordine',
			'attivo' : 'attivo',

        }

    },
    edit: {
        type: 'v-edit',
        modelName : 'copertina',
        actions : ['action-save','action-save-back','action-back'],
        fields: [
			'titolo_it',
            'occhiello_it',
			'sottotitolo_it',
			'call_to_action',
			'link',
			'call_to_action_2',
			'link_2',
            'fotos',

        ],
        fieldsConfig: {
			'occhiello_it' : {
                type : "w-input",
                label: 'Occhiello',
                layout: { colClass: 'col-span-12' },
			},
			'titolo_it' : {
                type : "w-input",
                label: 'Titolo',
                layout: { colClass: 'col-span-12' },
			},
			'sottotitolo_it' : {
                type : "w-input",
                label: 'Sottotitolo',
                layout: { colClass: 'col-span-12' },
			},
			'call_to_action' : {
                type : "w-input",
                label: 'Call to action — testo',
                layout: { colClass: 'col-span-12 md:col-span-6' },
			},
			'link' : {
                type : "w-input",
                label: 'Call to action — link',
                layout: { colClass: 'col-span-12 md:col-span-6' },
			},
			'call_to_action_2' : {
                type : "w-input",
                label: 'Seconda call to action — testo',
                layout: { colClass: 'col-span-12 md:col-span-6' },
			},
			'link_2' : {
                type : "w-input",
                label: 'Seconda call to action — link',
                layout: { colClass: 'col-span-12 md:col-span-6' },
			},
            fotos: {
                type: 'w-hasmany',
                divider: 'before',
                dividerClass: 'text-primary-700 my-5',
                dividerContentClass: 'font-bold border-1 p-2',
                dividerContent: 'Foto',
                hasmanyConf: {
                    langContext : 'fotos.fields',
                    fields: [
                        'id', 'nome', 'resource', 'status'
                    ],
                    fieldsConfig: {
                        resource: {
                            type: 'w-upload-ajax',
                            extensions: ['jpg', 'png'],
                            maxFileSize: '2M',
                            ajaxFields: {
                                field: 'fotos|resource',
                                resource_type: 'foto'
                            },
                            modelName: 'copertina',
                            previewConf: {
                                iconSize: 'fa-3x'
                            },
                            label: 'File',
                        },
                        status: {
                            type: 'w-hidden',
                        },
                        id: {
                            type: 'w-hidden',
                        },
                        nome : {
                            type: 'w-input',
                            label: 'Alt text'
                        }
                    }

                },
                layout: {
                    colClass: 'col-span-12'
                },
                limit: 1,

            },

        }

    },

    }
}
