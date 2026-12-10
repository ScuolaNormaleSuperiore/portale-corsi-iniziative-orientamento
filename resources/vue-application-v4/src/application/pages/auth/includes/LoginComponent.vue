<script setup>
import cs from "cupparis-primevue";
import CrudInit from '@/primeblocks4/crud/CrudInit.js';
import {ref} from "vue";
import {useRouter} from 'vue-router'
import {userApp} from "../../../stores/userApp";

const router = useRouter();
const email = ref('');
const password = ref('');
const error = ref(false);
const errorMsg = ref('');
const appName = ref(import.meta.env.VITE_APP_NAME);
const props = defineProps({
  loginUrl: {
    type: String,
    default: '/api/login'
  }
});

function login() {
  error.value = false;
  console.log('login', email.value, password.value)
  userApp().reset();
  cs.Server.post(props.loginUrl, {
    email: email.value,
    password: password.value,
  }, function (json) {
    console.log('json respons', json);
    if (json.error) {
      error.value = true;
      errorMsg.value = json.msg;
      return;
    }
    if (json.access_token) {
      window.localStorage.setItem('token', json.access_token);
      userApp().setUserInfo(json);
      CrudInit.loadMenu().then(() => {
        router.push('/');
      })
    }
    if (json.loggato_web) {
      console.log('loggato_web');
      userApp().setUserInfo(json);
      window.location.href = '/';
    }
  })
}

</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-4">
      <img src="@/application/assets/images/logo-sns.png" alt="Scuola Normale Superiore" class="max-h-[45px]"/>
    </div>
    <div class="flex flex-col items-center gap-2 w-full">
      <div class="text-surface-900 dark:text-surface-0 text-2xl font-semibold leading-tight text-center w-full">
        Accedi a <span class="text-primary">{{ appName }}</span>
      </div>
      <!--      <div class="text-center w-full">-->
      <!--        <span class="text-surface-700 dark:text-surface-200 leading-normal">Don't have an account?</span>-->
      <!--        <a class="text-primary font-medium ml-1 cursor-pointer hover:text-primary-emphasis">Create today!</a>-->
      <!--      </div>-->
    </div>
  </div>
  <div class="flex flex-col gap-6 w-full">
    <div v-if="error" class="gap-2 w-full text-red-500">
      <div>{{ errorMsg }}</div>
    </div>

    <div class="flex flex-col gap-6 w-full">
      <IconField>
        <InputIcon class="fa fa-user "/>
        <InputText v-model="email" type="text" class="w-full px-3 py-2 shadow-sm rounded-lg" placeholder="Username"/>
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

    </div>

    <Button label="Login" icon="fa fa-user" class="w-full py-2 rounded-lg flex justify-center items-center gap-2"
            @click="login"
    >
      <template #icon>
        <i class="far fa-user text-base! leading-normal!"/>
      </template>
    </Button>

    <div class="flex justify-end text-primary">
      <a href="/#/auth/forgot-password">
        Password dimenticata?
      </a>
    </div>
  </div>
</template>

<style scoped>

</style>
