<script setup>
import {ref, computed, onMounted, onUnmounted} from 'vue';
import cs from 'cupparis-primevue';
import {useRoute, useRouter} from 'vue-router'
import CrudCore from "@cupparis-lib/lib/CrudCore";


const route = useRoute();

const email = ref('');
const password = ref('');
const error = ref(false);
const errorMsg = ref('');
const router = useRouter();
const checked = ref(false);
const csrfToken = ref(null);
const appName = ref(import.meta.env.VITE_APP_NAME);

// const logoUrl = computed(() => {
//     return `${contextPath}layout/images/${layoutConfig.darkTheme.value ? 'logo-white' : 'logo-dark'}.svg`;
// });

const logoUrl = computed(() => {
  return `/assets/images/logo-sns.png`;
  //return `${contextPath}layout/images/${layoutConfig.darkTheme.value ? 'logo-white' : 'logo-dark'}.svg`;
});

// const isProd = () => {
//   console.debug('isProd',import.meta.env.PROD);
//   return import.meta.env.PROD;
// }

onMounted(() => {
  let selector = document.querySelector('meta[name="csrf-token"]');
  csrfToken.value = (selector ? selector.content : '');

  var params = {};

});

onUnmounted(() => {

})

function resetPassword() {
  error.value = false;
  var hashParams = CrudHelpers.getHashParams();
  console.log('reset password', email.value, hashParams)


  cs.Server.post('/api/reset-password', {
    email: email.value,
    password: password.value,
    password_confirmation: password_confirmation.value,
    token: route.params.token,
  }, function (json) {
    console.log('json respons', json);
    if (json.error) {
      error.value = true;
      errorMsg.value = json.msg;
      return;
    }

    CrudCore.alertSuccess(json.msg);
    CrudInit.loadMenu().then(() => {
      router.push('/');
    })
  })
}

</script>

<template>
  <div class="bg-surface-50 dark:bg-surface-950 px-6 py-20 md:px-20 lg:px-80">
    <div
        class="bg-surface-0 dark:bg-surface-900 p-8 md:p-12 shadow-sm rounded-2xl w-full max-w-[48rem] mx-auto flex flex-col gap-8">

      <div class="flex flex-col items-center gap-4">

        <div class="flex items-center gap-4">
          <img src="@/application/assets/images/logo-sns.png" alt="Scuola Normale Superiore" class="max-h-[45px]"/>
        </div>
        <div class="flex flex-col items-center gap-2 w-full">
          <div class="text-surface-900 dark:text-surface-0 text-2xl font-semibold leading-tight text-center w-full">
            <span class="text-primary">{{ appName }}</span> - Reset password
          </div>
        </div>

        <div class="flex flex-col gap-6 w-full">
          <div v-if="error" class="gap-2 w-full text-red-500">
            <div>{{ errorMsg }}</div>
          </div>
          <div class="flex flex-col gap-6 w-full">
            <div class="pt-4 guest-sign-in text-xl text-left">Inserisci i dati per effettuare il reset della tua
              password.
            </div>
            <IconField>
              <InputIcon class="fa fa-envelope "/>
              <InputText v-model="email" type="text" class="w-full px-3 py-2 shadow-sm rounded-lg" placeholder="E-mail"/>
            </IconField>

            <IconField>
              <InputIcon class="fa fa-lock "/>
              <InputText
                  v-model="password"
                  type="password"
                  class="w-full px-3 py-2 shadow-sm rounded-lg"
                  placeholder="Password"
              />
            </IconField>

            <IconField>
              <InputIcon class="fa fa-lock "/>
              <InputText
                  v-model="password_confirmation"
                  type="password"
                  class="w-full px-3 py-2 shadow-sm rounded-lg"
                  placeholder="Conferma Password"
              />
            </IconField>

            <Button label="Reset Password" icon="fa fa-envelope" class="w-full py-2 rounded-lg flex justify-center items-center gap-2"
                    @click="resetPassword"
            >
              <template #icon>
                <i class="far fa-envelope text-base! leading-normal!"/>
              </template>
            </Button>

          </div>
          <div class="flex justify-end text-primary">
            <a href="/#/auth/login">
              Torna al login
            </a>
          </div>

        </div>
      </div>
    </div>
  </div>

</template>

<!--<script>-->
<!--export default {-->
<!--    data() {-->
<!--        return {-->
<!--            checked: false,-->
<!--        };-->
<!--    },-->
<!--    methods: {-->
<!--        goDashboard() {-->
<!--            this.$router.push({ path: '/' });-->
<!--        },-->
<!--    },-->
<!--};-->
<!--</script>-->

<style scoped>

.public-right {
  background: transparent;
//background: linear-gradient(rgba(255,255,255,.9), rgba(255,255,255,.9)), url("/layout/images/login-bg.png") no-repeat; //background-size: cover;
}
</style>
