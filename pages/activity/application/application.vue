<template>
	<view class="application">
		<auth @finsh="handleOk" />
		<view class="head">
			<text>活动名称</text>
			<text class="title">{{details.name}}</text>
		</view>
		<view class="info_item" v-for="(item,index) in infoList" :key="index">
			<view class="my_flex">
				<text>姓名{{index + 1}}</text>
				<input type="text" v-model="item.name" placeholder="请输入姓名">
			</view>
			<view class="my_flex" style="align-items: flex-start;">
				<text style="margin-top: 20rpx;">身份证号</text>
				<view style="flex: 1;">
					<input type="text" v-model="item.id_number" placeholder="请输入身份证后六位" maxlength="6">
					<text class="tips">
						*(注:请填写身份证号后六位，外籍人士请填写护照号后六位。)
					</text>
				</view>
			</view>
			<view class="my_flex">
				<text>联系电话</text>
				<input type="number" v-model="item.phone" maxlength="11" placeholder="请输入手机号">
			</view>
			<view class="del_card" @click="delInfo(index)" v-if="infoList.length > 1">
				<uni-icons type="closeempty" size="18" color="#fff"></uni-icons>
			</view>
		</view>
		<view class="my_flex addUser" @click="addPeople">
			<uni-icons type="auth-filled" size="20"></uni-icons>
			<text style="margin-left: 10rpx;">添加报名人员</text>
		</view>
		<view class="sub_btn" @click="confirm">确认报名</view>
	</view>
</template>

<script>
	import auth from '../../../components/auth/auth.vue'
	import IdentityCodeValid from '../../../utils/idcard.js'
	export default {
		data() {
			return {
				details: null,
				infoList: [
					{
						name: '',
						id_number: '',
						phone: ''
					}
				]
			};
		},
		components: {
			auth
		},
		onLoad(p) {
			setTimeout(function(){
				uni.showModal({
					title: '提示',
					showCancel: false,
					content: '采集您身份信息仅用于义务植树尽责证书发放，相关信息予以保密。',
					success: function (res) {
						if (res.confirm) {
						}
					}
				});
			},500)
			if(p.id) {
				this.GetBookItemDetail(p.id)
			}
		},
		methods: {
			handleOk(e){
			},
			// 详情
			GetBookItemDetail(id) {
				var that = this
				this.$api.getActivityDetail({id}).then(res => {
					that.details = res.data.data
				})
			},
			hasEmptyValue(arr) {
			  for (var i = 0; i < arr.length; i++) {
			    for (var key in arr[i]) {
			      if (!arr[i][key]) {
			        return true;
			      }
			    }
			  }
			  return false;
			},
			judgeCard(e,index) {
				// let ident = e.toUpperCase() //验证身份证号码的正则
				// if (!IdentityCodeValid(ident)) {
				// 	uni.showToast({
				// 		title: '第'+(index+1)+'个用户身份证号有误',
				// 		icon: "error"
				// 	})
				// 	return false
				// } else {
				// 	return true
				// }
				var rule1 = /([0-9xX]{6,6}$)/;
				
				if (!rule1.test(e)) {
					uni.showToast({
						title: '第'+(index+1)+'个用户身份证信息有误',
						icon: "none"
					})
					return false
				} else {
					return true
				}
			},
			judgeName(e,index) {
				var rule0 = /^(([a-zA-Z+\.?\·?a-zA-Z+]{2,30}$)|([\u4e00-\u9fa5+\·?\u4e00-\u9fa5+]{2,15}$))/;
				if (!rule0.test(e)) {
					uni.showToast({
						title: '第'+(index+1)+'个用户姓名格式有误',
						icon: "none"
					})
					return false
				} else {
					return true
				}
			},
			judgePhone(e,index) {
				var rule2 = /^(?:(?:\+|00)86)?1[3-9]\d{9}$/
				if (!rule2.test(e)) {
					uni.showToast({
						title: '第'+(index+1)+'用户手机号格式不正确',
						icon: "none"
					})
					return false
				} else {
					return true
				}
			},
			addPeople() {
				if (this.details.member_count != 0 && this.infoList.length >= this.details.member_count) {
					uni.showToast({
						mask: true,
						icon: "none",
						title: '本场活动最多添加' + this.details.member_count + '人'
					})
				} else {
					this.infoList.push({
						name: '',
						id_number: '',
						phone: ''
					})
				}
			},
			delInfo(index) {
				this.infoList.splice(index, 1)
			},
			confirm() {
				if (this.hasEmptyValue(this.infoList)) {
					uni.showToast({
						mask: true,
						icon: "none",
						title: '请完善报名信息'
					})
					return false
				}
				for(let i = 0; i < this.infoList.length; i++) {
					if (!this.judgeName(this.infoList[i].name,i) || !this.judgeCard(this.infoList[i].id_number,i) || !this.judgePhone(this.infoList[i].phone,i)){
						return false
					} 
				}
				uni.showLoading({
					title: '提交中',
					mask: true
				});
				var info = JSON.stringify(this.infoList)
				this.$api.CreateActivityEnroll({id:this.details.id,info:info}).then(res => {
					if (res.data.code == 200) {
						uni.showModal({
							title: '提示',
							content: '报名成功',
							showCancel: false,
							success: function (res) {
								if (res.confirm) {
									uni.redirectTo({
										url: "/pages/activity/my/my"
									})
								}
							}
						})
					}else{
						uni.showToast({
							mask: true,
							icon: "none",
							duration: 2000,
							title: res.data.msg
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
			margin-bottom: 30rpx;
			box-shadow: 0px 0px 4px 0px rgba(0,0,0,0.1);
			position: relative;
			.del_card {
				position: absolute;
				top: -20rpx;
				right: -20rpx;
				background: #ff9e36;
				width: 50rpx;
				height: 50rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				border-radius: 50%;
			}
			.my_flex {
				margin-bottom: 26rpx;
				.tips {
					color: red;
					font-size: 22rpx;
				}
			}
			background: #fff;
			border-radius: 30rpx;
			padding: 38rpx;
			text {
				width: 128rpx;
			}
			input {
				border: 1px solid #ccc;
				flex: 1;
				height: 70rpx;
				border-radius: 50rpx;
				padding: 0 26rpx;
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
