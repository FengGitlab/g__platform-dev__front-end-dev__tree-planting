<template>
	<view class="verifier">
		<auth @finsh="handleOk" />
		<view class="v_item my_flex">
			<text>姓名</text>
			<input type="text" placeholder="请输入姓名" v-model="name">
		</view>
		<view class="v_item my_flex">
			<text>手机号</text>
			<input type="number" placeholder="请输入手机号" v-model="phone" maxlength="11">
		</view>
		<button type="primary" @click="confirm">提交</button>
	</view>
</template>

<script>
	import auth from '../../../components/auth/auth.vue'
	export default {
		data() {
			return {
				name: '',
				phone: '',
				id: ''
			};
		},
		onLoad(p) {
			console.log('p',p)
			if (p.id) {
				this.id = p.id
			}
		},
		components: {
			auth
		},
		methods: {
			handleOk(e){
			},
			confirm() {
				var that = this
				var json = {}
				if (that.name == '' || that.phone == '') {
					uni.showToast({
						mask: true,
						title: "请完善信息",
						icon: "none"
					})
					return false
				}
				var rule2 = /^(?:(?:\+|00)86)?1[3-9]\d{9}$/;
				if (!rule2.test(that.phone)) {
					uni.showToast({
						mask: true,
						title: "手机号格式错误",
						icon: "error"
					})
					return false
				}
				json["name"] = that.name
				json["phone"] = that.phone
				json["id"] = this.id||0
				// 提交
				this.$api.bindAdmin(json).then(res => {
					if(res.data.code == 200){
						uni.showModal({
							title: '提示',
							showCancel:false,
							content: '提交成功，请等待后台管理员审核',
							success: function (res) {
								if (res.confirm) {
									uni.reLaunch({
										url: '/pages/index/index'
									})
								}
							}
						});
					}else{
						uni.showToast({
							mask: true,
							title: res.data.data.msg,
							icon: "none"
						})
					}
						
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.verifier {
		padding: 40rpx;
		.v_item {
			color: #666;
			margin-bottom: 40rpx;
			text {
				margin-right: 20rpx;
				min-width: 84rpx;
			}
			input {
				border: 1px solid #ccc;
				height: 70rpx;
				flex: 1;
				border-radius: 10rpx;
				padding-left: 20rpx;
			}
		}
	}
</style>
