<template>
	<view class="login_wrap my_flex" v-if="!access_token">
		<view class="login_main">
			<view class="tips">授权提醒</view>
			<view class="info">请授权头像等信息，以便为您提供更好的服务</view>
			<view class="my_flex btns_wrap">
				<button class="lo_btn back_btn" @click="goOut()">返回</button>
				<button class="lo_btn con_btn" open-type="getUserProfile" @tap="getUserProfile">授权登录</button>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mapState,
		mapActions
	} from "vuex";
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
			goOut() {
				uni.switchTab({
					url: "/pages/index/index"
				})
			},
			async getUserProfile() {
				uni.showLoading({
					title: "正在登录中"
				});
				await uni.getUserProfile({
					desc: "用于完善用户资料",
					//异步请求：回调函数中调用下一个函数
					success: (res) => this.onSaveUserInfo(res),
				});
			},
			async onSaveUserInfo(e) {
				var that = this
				var json = {}
				const {
					userInfo,
					encryptedData,
					rawData,
					iv,
					signature
				} = e;
				//通过解构赋值提取出 code (验证码)
				const [, {
					code
				}] = await uni.login();
				console.log('code', code)
				// 使用拿到的数据发送请求获取token
				json['code'] = code
				this.$api.wxAppLogin({
					code
				}).then(res => {
					that.setAccessToken(res.data.data.token)
					that.$emit('finsh')
					uni.hideLoading();
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.login_wrap {
		width: 100%;
		height: 100vh;
		position: fixed;
		background: rgba(0, 0, 0, 0.7);
		left: 0;
		top: 0;
		z-index: 999;
		justify-content: center;

		.login_main {
			background: #fff;
			width: 580rpx;
			text-align: center;

			.tips {
				font-size: 32rpx;
				margin: 30rpx 0;
			}

			.info {
				font-size: 24rpx;
				color: #999;
				margin-bottom: 40rpx;
			}

			.btns_wrap {
				button {
					flex: 1;
					border: none;
					border-radius: 0;

					&::after {
						border: none;
					}
				}

				.con_btn {
					background: #007eca;
					color: #fff;
				}
			}
		}
	}
</style>