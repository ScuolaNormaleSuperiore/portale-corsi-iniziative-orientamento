import ApplicationLayout from "./layout/ApplicationLayout.vue";
export default [
    {
        path: '/',
        component : ApplicationLayout,
        children: [
            {
                path: '/',
                name: 'dashboard',
                // component: () => import('./pages/Dashboard1.vue'),
                redirect: to => {
                    // the function receives the target route as the argument
                    // we return a redirect path/location here.
                    return { path: '/manage/ModelUnicoAnagrafica'}
                },
                meta : {
                    requiredAuth : true,
                },
            },
            {
                path: '/import-uniemens',
                name: 'import-uniemens',
                component: () => import('./pages/ImportUniemens.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/tabelle/geografiche',
                name: 'tabelle-geografiche',
                component: () => import('./pages/TabelleGeograficheTab.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/tabelle/generiche',
                name: 'tabelle-generiche',
                component: () => import('./pages/TabelleGenericheTab.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/tabelle/parametri',
                name: 'tabelle-parametri',
                redirect: to => {
                    return { path: '/tabelle/parametri/anagrafiche' }
                },
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/tabelle/parametri/anagrafiche',
                name: 'tabelle-parametri-anagrafiche',
                component: () => import('./pages/TabelleParametriAnagraficheTab.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/tabelle/parametri/vari',
                name: 'tabelle-parametri-vari',
                component: () => import('./pages/TabelleParametriVariTab.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/tabelle/bancarie',
                name: 'tabelle-bancarie',
                component: () => import('./pages/TabelleBancarieTab.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/tabelle/organizzativo',
                name: 'tabelle-organizzativo',
                component: () => import('./pages/TabelleOrganizzativoTab.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/relazioni-anagrafiche/:pk',
                name: 'relazioni-anagrafiche',
                component: () => import('./pages/RelazioniAnagrafiche.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/scheda-organizzativa/:pk',
                name: 'scheda-organizzativa',
                component: () => import('./pages/SchedaOrganizzativa.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/relazioni-anagrafiche',
                name: 'relazioni-anagrafiche-generali',
                component: () => import('./pages/RelazioniAnagraficheGenerali.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/schede-organizzative',
                name: 'schede-organizzative',
                component: () => import('./pages/SchedeOrganizzative.vue'),
                meta : {
                    requiredAuth : true,
                }
            },
            {
                path: '/relazioni-anagrafiche-t',
                name: 'relazioni-anagrafiche-generali-t',
                component: () => import('./pages/RelazioniAnagraficheGeneraliT.vue'),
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
