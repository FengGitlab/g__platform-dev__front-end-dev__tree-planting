import App from './App'
import Vue from 'vue'
import api from '@/utils/api.js'
import store from '@/store/index.js'
import Utils from "@/utils/public.js"

Vue.config.productionTip = false
Vue.prototype.$api = api
Vue.prototype.$store = store
Vue.prototype.$utils = Utils;

App.mpType = 'app'
const app = new Vue({
    ...App
})
app.$mount()
