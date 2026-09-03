export default {

    label: 'Superadmin',
    icon: 'fa fa-gears',
    items: [
        {
            'label': 'Ruoli',
            'icon': 'fal fa-users',
            'to': '/admin/ruoli'
        },
        // {
        //     'label' : 'Models Configuration',
        //     'icon': 'fa fa-gear',
        //     'to': '/admin/models-confs'
        // },
        {
            'label': 'Deploy',
            'icon': 'fal fa-star',
            'to': '/admin/deploy'
        },
        {
            'label': 'Migration',
            'icon': 'fal fa-lightbulb',
            'to': '/manage/ModelCupparisEntity'
        },
        {
            'label': 'Help',
            'icon': 'fal fa-question',
            items: [
                // {
                //     label: 'Manage Constraint', icon: 'fa fa-vial', to: '/test2-manage-constraint/1'
                // },
                {
                    label: 'Test2 Widgets', icon: 'fal fa-xs fa-vial', to: '/test2-widgets'
                },
                {
                    label: 'Test2 Actions', icon: 'fal fa-xs fa-vial', to: '/test2-actions'
                },
                {
                    label: 'Test2 Views', icon: 'fal fa-xs fa-vial', to: '/test2-views'
                },
                // {
                //     label : 'Test Templates', icon : 'fa fa-vial', to: '/test-templates'
                // },
                {
                    label: 'Test2 Manage', icon: 'fal fa-xs fa-vial', to: '/test2-manage'
                },
                {
                    label: 'Test2 Import', icon: 'fal fa-xs fa-vial', to: '/test2-import'
                },
                {
                    label: 'Test Dialogs', icon: 'fal fa-xs fa-vial', to: '/test2-dialogs'
                },
                {
                    label: 'Esperimenti', icon: 'fal fa-xs fa-vial', to: '/test2-esperimenti'
                },
            ]
        },
    ]
}
