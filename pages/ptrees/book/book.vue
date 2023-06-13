<template>
	<view class="application">
		<auth @finsh="handleOk" />
		<!-- <view class="head">
			<text>活动名称</text>
			<text class="title">绿美珠海 第2期</text>
		</view> -->
		<view class="info_item">
			<view class="my_flex">
				<text>真实姓名</text>
				<input type="text" v-model="name">
			</view>
			<view class="my_flex">
				<text>身份证号</text>
				<input type="text" v-model="idcard">
			</view>
			<view class="my_flex">
				<text>认种区域</text>
				<uni-data-select
				  :localdata="areaRange"
				  :clear = "false"
				  v-model="areaId"
				></uni-data-select>
			</view>
			<view class="my_flex">
				<text>种类选择</text>
				<uni-data-select
				  :localdata="treeRange"
				  v-model="treeId"
				  :clear = "false"
				></uni-data-select>
			</view>
			<view class="my_flex">
				<text>联系电话</text>
				<input type="number" maxlength="11" v-model="phone">
			</view>
		</view>
		<view class="sub_btn" @click="confirm">确认报名</view>
	</view>
</template>

<script>
	import IdentityCodeValid from '../../../utils/idcard.js'
	import auth from '../../../components/auth/auth.vue'
	export default {
		data() {
			return {
				name: '',
				idcard: '',
				areaId: '',
				treeId: '',
				phone: '',
				areaRange: [],
				treeRange: [
					// { value: 1, text: "梧桐树" }
				]
			};
		},
		components: {
			auth
		},
		onLoad() {
			this.GetArea()
			this.GetTreeType()
		},
		methods: {
			handleOk(e){
			},
			// 区域
			GetArea(){
				var that = this
				this.$api.GetArea({}).then(res => {
					that.areaRange = res.data.list.map(item => {
						return {value: item.id, text: item.name}
					})
				})
			},
			//树木
			GetTreeType() {
				var that = this
				this.$api.GetTreeType({}).then(res => {
					that.treeRange = res.data.list.map(item => {
						return {value: item.id, text: item.title}
					})
				})
			},
			confirm() {
				var json = {}
				if (this.name == "" || this.idcard == "" || this.areaId == "" || this.treeId == "" || this.phone == "") {
					uni.showToast({
						mask: true,
						icon: "none",
						title: '请完善报名信息'
					})
					return false
				}
				var rule0 = /^(([a-zA-Z+\.?\·?a-zA-Z+]{2,30}$)|([\u4e00-\u9fa5+\·?\u4e00-\u9fa5+]{2,15}$))/;
				if (!rule0.test(this.name)) {
					uni.showToast({
						title: '姓名格式有误',
						icon: "none"
					})
					return false
				}
				let ident = this.idcard.toUpperCase() //转换成大写
				if (!IdentityCodeValid(ident)) {
					uni.showToast({
						title: '身份证号码有误',
						icon: "none",
						mask: true
					})
					return false
				}
				var rule2 = /^(?:(?:\+|00)86)?1[3-9]\d{9}$/
				if (!rule2.test(this.phone)) {
					uni.showToast({
						title: '手机号格式不正确',
						icon: "none"
					})
					return false
				}
				json['name'] = this.name
				json['sfz'] = this.idcard
				json['phone'] = this.phone
				json['area_id'] = this.areaId
				json['tree_id'] = this.treeId
				console.log('json',json);
				uni.showLoading({
					title: '提交中',
					mask: true
				});
				this.$api.CreateTreeRecord(json).then(res => {
					console.log('认种报名', res);
					if (res.data.status == 200) {
						uni.showModal({
							title: '提示',
							content: '报名成功',
							showCancel: false,
							success: function (res) {
								if (res.confirm) {
									uni.redirectTo({
										url: "/pages/ptrees/my/my"
									})
								}
							}
						})
					}
				}).finally(res => {
					uni.hideLoading()
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.application {
		padding: 40rpx;
		.head {
			margin-bottom: 30rpx;
			.title {
				color: #999;
				margin-left: 30rpx;
			}
		}
		.info_item {
			.my_flex {
				margin-bottom: 36rpx;
				/deep/ uni-data-select {
					border: 1px solid #ccc;
					flex: 1;
					height: 70rpx;
					border-radius: 50rpx;
					padding: 0 26rpx;
					background: #fff;
				}
				/deep/ .uni-select {
					border: none;
					padding: 0;
					padding-left: 0;
				}
			}
			text {
				width: 128rpx;
			}
			input {
				border: 1px solid #ccc;
				flex: 1;
				height: 70rpx;
				border-radius: 50rpx;
				padding: 0 26rpx;
				background: #fff;
			}
		}
		.addUser {
			background: #e8e8e8;
			width: 260rpx;
			height: 80rpx;
			border-radius: 50rpx;
			justify-content: center;
			border: 1px solid #ccc;
			margin: 30rpx auto;
			margin-bottom: 110rpx;
		}
		.sub_btn {
			width: 88%;
			height: 80rpx;
			line-height: 80rpx;
			color: #fff;
			text-align: center;
			border-radius: 10rpx;
			background: #ff9e36;
			position: fixed;
			left: 6%;
			bottom: 30rpx;
		}
	}
</style>
