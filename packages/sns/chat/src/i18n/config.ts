import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  lng: 'it',
  fallbackLng: 'it',
  debug: false,
  interpolation: {
    escapeValue: false,
  },
  resources: {
    it: {
      translation: {
        chat: {
          send: 'Invia',
          input: {
            sr: 'Chiedi al nostro chatbot',
            placeholder: 'Scrivi un messaggio...',
          },
          loading: {
            sr: 'Il chatbot sta rispondendo...',
          },
          heading: {
            sr: 'Contenuto chat',
          },
          user: {
            sr: "Messaggio dell'utente alle",
          },
          assistant: {
            sr: "Messaggio dell'assistente alle",
          },
        },
        message: {
          error: 'Mi dispiace, sembra che ci sia stato un problema. Prova a ricaricare la pagina o riprova più tardi.',
        },
        avatar: {
          user: {
            alt: 'avatar utente',
          },
          assistant: {
            alt: 'avatar assistente',
          },
        },
        questions: {
          title: 'Prova a farmi queste domande...',
        },
        sidebar: {
          mobile: {
            faq: {
              open: 'Apri FAQ',
              close: 'Chiudi FAQ',
            },
            info: {
              open: 'Scrivi o chiama',
              close: 'Chiedi al chatbot',
            },
          },
          sr: 'Collassa o espandi la sidebar dei contatti',
        },
        floating: {
          link: ['In alternativa', 'vai alla pagina “Parla con noi”'],
          trigger: { label: 'Apri l’assistente orientamento', text: 'Hai una domanda?' },
          nudge: {
            close: 'Chiudi',
            heading: "Ciao! Sono l'assistente OrientaMenti",
            description: 'Posso aiutarti con corsi, scadenze e candidature. Scrivimi quando vuoi.',
          },
          modal: {
            title: 'Assistente Orientamento',
            subtitle: 'Di solito risponde subito',
          },
        },
      },
    },
    en: {
      translation: {
        chat: {
          send: 'Send',
          input: {
            sr: 'Ask our chatbot',
            placeholder: 'Write a message',
          },
          loading: {
            sr: 'The chatbot is responding...',
          },
          heading: {
            sr: 'Chat content',
          },
          user: {
            sr: 'User message at',
          },
          assistant: {
            sr: 'Assistant message at',
          },
        },
        message: {
          error: "I'm sorry, it seems there was an issue. Please try reloading the page or try again later.",
        },
        avatar: {
          user: {
            alt: 'user avatar',
          },
          assistant: {
            alt: 'assistant avatar',
          },
        },
        questions: {
          title: 'Try asking me these questions...',
        },
        sidebar: {
          mobile: {
            faq: {
              open: 'Open FAQ',
              close: 'Close FAQ',
            },
            info: {
              open: 'Open Info',
              close: 'Close Info',
            },
          },
          sr: 'Collapse or expand the contacts sidebar',
        },
        floating: {
          link: ['Alternatively', 'go to the “Talk to us” page'],
          trigger: { label: 'Open the orientation assistant', text: 'Do you have a question?' },
          nudge: {
            close: 'Close',
            heading: "Hi! I'm the OrientaMenti assistant",
            description: 'I can help you with courses, deadlines and applications. Message me anytime.',
          },
          modal: {
            title: 'Orientation Assistant',
            subtitle: 'Usually replies immediately',
          },
        },
      },
    },
  },
});

export default i18n;
