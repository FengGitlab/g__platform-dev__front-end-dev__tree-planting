<template>
	<view class="login_wrap">
		<view>
			<image src="https://oss.zhrct.com/hdres/tree/rzry_back.png" mode="aspectFill" class="logo"></image>
			<view style="text-align: center;">
				<view class="lo_text">珠海植树</view>
				<view class="lo_info">请点击登录按钮，开启头像、昵称等信息的授权。</view>
			</view>
			<button class="lo_btn" open-type="getUserProfile" @tap="getUserProfile">授权登录</button>
			<button class="lo_btn back_btn" @click="backHome">返回</button>
		</view>
	</view>
</template>

<script>
	import {
		mapState,
		mapActions
	} from "vuex";
	import store from '@/store/index.js'
	export default {
		data() {
			return {

			};
		},
		computed: {
			...mapState(["access_token"]),
		},

		methods: {
			...mapActions(["setAccessToken"]),
			backHome() {
				uni.switchTab({
					url: "/pages/index/index"
				})
			},
			async getUserProfile() {
				await uni.getUserProfile({
					desc: "用于完善用户资料",
					//异步请求：回调函数中调用下一个函数
					success: (res) => this.onSaveUserInfo(res),
				});
			},
			async onSaveUserInfo(e) {
				uni.showLoading({
					title: '登录中',
					mask: true
				});
				var that = this
				var json = {}
				const {
					userInfo,
					encryptedData,
					rawData,
					iv,
					signature
				} = e;
				//将用户的基本信息保存到缓存中
				wx.setStorageSync('user', e.userInfo)
				//通过解构赋值提取出 code (验证码)
				const [, {
					code
				}] = await uni.login();
				console.log('code', code)
				// 使用拿到的数据发送请求获取token
				json['code'] = code
				that.$api.wxAppLogin({
					code
				}).then(res => {
					console.log('res', res)
					uni.hideLoading()
					store.commit('setAccessToken', res.data.data.token)
					uni.navigateBack({
						delta: 1
					});
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.login_wrap {
		padding: 40rpx;

		.logo {
			display: block;
			width: 130rpx;
			height: 130rpx;
			border-radius: 50%;
			margin: 100rpx auto 40rpx auto;
		}

		.lo_text {
			font-size: 32rpx;
			font-weight: bold;
		}

		.lo_info {
			color: #999;
			margin: 30rpx 0;
		}

		.lo_btn {
			border: none;
			outline: none;
			background: #00b70a;
			color: #fff;
			margin-bottom: 30rpx;
		}

		.back_btn {
			background: #0077f5;
		}
	}
</style>
