import {definePreset} from "@primeuix/themes";
import themes from "./themes";

const MyPreset = definePreset(themes.getTheme(), {
        components: {
            inputtext: {
                root: {
                    paddingX: '0.5rem',
                    paddingY: '0.5rem',
                    sm: {
                        paddingX: '0.35rem',
                        paddingY: '0.35rem'
                    }
                }
            },
            button: {
                colorScheme: {
                    light: {
                        outlined: {
                            primary : {
                                color: '#006a1a',
                                borderColor: '#006a1a'
                            },
                            success : {
                                color: '#006a1a',
                                borderColor: '#006a1a'
                            },
                            danger : {
                                color: '{red.600}',
                                borderColor: '{red.600}'
                            }
                        },
                    },
                    dark: {
                        outlined: {
                            primary : {
                                color: '{sky.500}',
                                borderColor: '{sky.500}'
                            }
                        },
                    },
                },
                root: {
                    paddingX: '0.75rem',
                    paddingY: '0.75rem',
                    sm: {
                        paddingX: '0.35rem',
                        paddingY: '0.35rem'
                    }
                }
            },
            panel: {
                root: {
                    title: {
                        fontWeight: '500'
                    }
                }
            },
            fieldset: {
                legend: {
                    root: {
                        border: {
                            color: '{primary.400}',
                        },
                        fontWeight: '700',
                    },
                },
                root: {
                    border: {
                        color: '{primary.700}'
                    }
                }
            },
            accordion: {
                root: {
                    header: {
                        padding: '0.6rem'
                    }
                }
            },
            divider: {
                root: {
                    border: {
                        color: '{primary.700}'
                    }
                }
            }

        },
        semantic: {
            formField: {
                paddingY: "0.5rem",
                paddingX: "0.75rem",
            },
            root: {
                icon: {
                    size: "1.25rem"
                },
            },
            colorScheme: {
                light: {
                    primary: {
                        color: '#006a1a',
                        // inverseColor: '{sky.950}',
                        hoverColor: '{green.400}',
                        activeColor: '{green.300}',
                        contrastColor: '{green.50}',
                        50: '{green.50}',
                        100: '{green.100}',
                        200: '{green.200}',
                        300: '{green.300}',
                        400: '{green.400}',
                        500: '{green.500}',
                        600: '{green.600}',
                        700: '{green.700}',
                        800: '{green.800}',
                        900: '{green.900}',
                        950: '{green.950}'
                    },
                    surface: {
                        0: '#ffffff',
                        50: '{slate.50}',
                        100: '{slate.100}',
                        200: '{slate.200}',
                        300: '{slate.300}',
                        400: '{slate.400}',
                        500: '{slate.500}',
                        600: '{slate.600}',
                        700: '{slate.700}',
                        800: '{slate.800}',
                        900: '{slate.900}',
                        950: '{slate.950}'
                    }
                },
                dark: {
                    primary: {
                        color: '#006a1a',
                        inverseColor: '{green.950}',
                        hoverColor: '{green.700}',
                        activeColor: '{green.600}',
                        contrastColor: '{green.500}',
                        50: '{green.50}',
                        100: '{green.100}',
                        200: '{green.200}',
                        300: '{green.300}',
                        400: '{green.400}',
                        500: '{green.500}',
                        600: '{green.600}',
                        700: '{green.700}',
                        800: '{green.800}',
                        900: '{green.900}',
                        950: '{green.950}'
                    },
                    highlight: {
                        background: 'rgba(250, 250, 250, .16)',
                        focusBackground: 'rgba(250, 250, 250, .24)',
                        color: 'rgba(255,255,255,.87)',
                        focusColor: 'rgba(255,255,255,.87)'
                    },
                    surface: {
                        0: '#ffffff',
                        50: '{slate.50}',
                        100: '{slate.100}',
                        200: '{slate.200}',
                        300: '{slate.300}',
                        400: '{slate.400}',
                        500: '{slate.500}',
                        600: '{slate.600}',
                        700: '{slate.700}',
                        800: '{slate.800}',
                        900: '{slate.900}',
                        950: '{slate.950}'
                    }
                }
            }
        }
    })
;

export default MyPreset;
