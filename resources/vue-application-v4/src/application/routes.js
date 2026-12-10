import ApplicationLayout from "./layout/ApplicationLayout.vue";
export default [
    {
        path: '/',
        component : ApplicationLayout,
        children: [
            {
                path: '/',
                name: 'dashboard',
                component: () => import('./pages/Dashboard1.vue'),
                meta : {
                    requiredAuth : true,
                },
                // redirect: to => {
                //     // the function receives the target route as the argument
                //     // we return a redirect path/location here.
                //     return { path: '/dashboard'}
                // },
            },
            {
                path: '/candidato/:candidatoId',
                name: 'candidato',
                component: () => import('./pages/Candidato.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/tabelle',
                name: 'tabelle',
                component: () => import('./pages/SupportTablesPage.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/componenti-custom',
                name: 'componenti-custom',
                component: () => import('./pages/ComponentiCustom.vue'),
                meta : {
                    requiredAuth : true,
                }
            },

        ]
    },
]
