import Vue from "vue"
import Vuex from 'vuex'

Vue.use(Vuex)

const store = new Vuex.Store({
	state: {
		access_token: uni.getStorageSync('access_token') || null
	},
	mutations: {
		setAccessToken(state, val) {
			uni.setStorageSync('access_token', val)
			state.access_token = val
		}
	},
	actions: {
		setAccessToken({commit}, val){
			commit('setAccessToken', val)
		}
	}
})
export default store