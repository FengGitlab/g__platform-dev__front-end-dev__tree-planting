import Vue from "vue"
import Vuex from 'vuex'

Vue.use(Vuex)

const store = new Vuex.Store({
	state: {
		access_token: uni.getStorageSync('access_token') || null,
		enroll_info: uni.getStorageSync('enroll_info') || null,
		cats_info:uni.getStorageSync('cats_info') || {head_img:'https://oss.zhrct.com/hdres/tree/emptyimg.png',back_img:'https://oss.zhrct.com/hdres/tree/emptyimg.png'},
	},
	mutations: {
		setAccessToken(state, val) {
			uni.setStorageSync('access_token', val)
			state.access_token = val
		},
		setCatsInfo(state, val) {
			uni.setStorageSync('cats_info', val)
			state.cats_info = val
		},
		setEnrollInfo(state, val) {
			uni.setStorageSync('enroll_info', val)
			state.enroll_info = val
		},
	},
	actions: {
		setAccessToken({commit}, val){
			commit('setAccessToken', val)
		},
		setCatsInfo({commit}, val){
			commit('setCatsInfo', val)
		},
		setEnrollInfo({commit}, val){
			commit('setEnrollInfo', val)
		}
	}
})
export default store