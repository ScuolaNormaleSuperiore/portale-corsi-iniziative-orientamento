export default () => {
    return {

        name: '',
        value: null,
        fields: null,
        type: 'v-base',
        extraBind: {},
        title: '',
        headerHelp: '',
        loaded: false,
        route: null,
        routeName: null,
        defaultWidgetType: 'w-input',
        fieldsConfig: {},
        actionsConfig: {},
        metadata: {},
        autoload: true,
        actionDivider: false,
        blocked: false,
        modelName: null,
        colsClasses: {
            1: 'col-span-12',
            2: 'col-span-12 md:col-span-6',
            3: 'col-span-12 md:col-span-6 lg:col-class-4',
            4: 'col-span-12 md:col-span-6 lg:col-span-3',
            6: 'col-span-12 md:col-span-3 lg:col-span-2',
            12: 'col-span-12 md:col-span-3 lg:col-span-1',
            0: 'col-span-12'
        },
        groupClass: 'col col-span-12 my-2',
    }
}
