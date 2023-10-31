<template>
	<view class="body">
		<view class="dk-image">
			<view class="avatar-wrapper" @click="onChooseAvatar">
				<image class="avatar" :src="avatarUrl" mode="aspectFill"></image>
			</view>
		</view>
		<view class="r-box">
			<view :class="rChange == 0?'r-label c-label':'r-label'" @click="setCheng(0)">
				<image class="avatar" src="https://oss.zhrct.com/hdres/tree/dz.png" mode="aspectFill"></image>
			</view>
			<view :class="rChange == 1?'r-label c-label1':'r-label'" @click="setCheng(1)">
				<image class="avatar" src="https://oss.zhrct.com/hdres/tree/bg.png" mode="aspectFill"></image>
			</view>
		</view>
		<view class="my_flex info_box">
			<!-- <view class="my_flex info_text">
				<image src="https://oss.zhrct.com/hdres/tree/dw.png" mode=""></image>
				位置
			</view> -->
			<input type="text" @click="getLocation" v-model="address" placeholder="请输入位置">
		</view>
		<view class="my_flex info_box">
			<!-- <view class="my_flex info_text">
				联系人
			</view> -->
			<input type="text" v-model="name" placeholder="请输入联系人">
		</view>
		<view class="my_flex info_box">
			<!-- <view class="my_flex info_text">
				联系电话
			</view> -->
			<input type="text" v-model="phone" placeholder="请输入联系电话">
		</view>
		<view class="t-box">
			<textarea class="t-text" v-model="sayText" auto-height placeholder="请填写您的意见！" />
		</view>
		<view class="sub_btn" @click="djsSubmit">
			提交
		</view>
		<tabBar />
	</view>
</template>

<script>
	import tabBar from '@/components/tab-bar/index.vue'
	export default {
		data() {
			return {
				points: 5,
				avatarUrl: 'https://oss.zhrct.com/hdres/tree/tp.jpg',
				upLoadImgPath: '',
				id: '',
				time: '',
				day: '',
				rChange: 0,
				sayText: '',
				address:'',
				name:'',
				phone:'',
				latitude:'',
				longitude:''
			}
		},
		components: {
			tabBar
		},
		onLoad() {
		},
		methods: {
			setCheng(e) {
				console.log(e)
				this.rChange = e
			},
			onChooseAvatar() {
				var that = this
				wx.chooseMedia({
					count: 1,
					mediaType: ['image'],
					sourceType: ['album', 'camera'],
					success(res) {
						that.avatarUrl = res.tempFiles[0].tempFilePath
						uni.uploadFile({
							url: 'https://zhtree.zhrct.com/api/upload/upload',
							filePath: res.tempFiles[0].tempFilePath,
							name: 'file',
							header: {
								"Content-Type": "multipart/form-data",
								"Authorization": 'Bearer ' + wx.getStorageSync('access_token')
							},
							success(res) {
								let data = JSON.parse(res.data)
								that.upLoadImgPath = data.data
							}
						});
					}
				})
			},
			//授权选择地址
			getLocation() {
				const _this = this
				uni.getSystemInfo({
					success(res) {
						console.log(res)
						let locationEnabled = res.locationEnabled; //判断手机定位服务是否开启
						let locationAuthorized = res.locationAuthorized; //判断定位服务是否允许微信授权
						if (locationEnabled == false || locationAuthorized == false) {
							//手机定位服务（GPS）未授权
							uni.showModal({
								title: '授权',
								content: '获取授权失败，是否前往授权？',
								success: function(result) {
									if (result.confirm) {
										uni.openAppAuthorizeSetting()
									}
								},
								fail: function() {
									uni.showToast({
										title: '请前往设置中授权位置信息',
										icon: 'none'
									})
								}
							})
						} else {
							
							uni.chooseLocation({
								success: function(response) {
									console.log('位置名称:', response);
									_this.address = response.address
									_this.latitude = response.latitude
									_this.longitude = response.longitude
								},
								fail: function(err) {
									console.log('错误:',err);
								}
							})
						}
					}
				})
			},
			djsSubmit(){
				if(this.upLoadImgPath == ''){
					uni.showToast({
						mask: true,
						icon: "none",
						title: '请上传图片'
					})
					return
				}
				this.$api.djsSubmit({type:this.rChange,thumb:this.upLoadImgPath,description:this.sayText?this.sayText:'',location:this.latitude+','+this.longitude,address:this.address,name:this.name,phone:this.phone}).then(res=>{
					uni.showToast({
						mask: true,
						icon: "none",
						title: this.rChange==0?'点赞成功！':'曝光成功！'
					})
					uni.reLaunch({
						url: "/pages/say/zzt"
					})
				})
			}

		}
	}
</script>

<style lang="scss" scoped>
	.body{
		min-height: 100vh;
		background-color: #eceaea;
		padding-bottom: 120rpx;
	}
	.dk-image {
		width: 750rpx;
		height: 500rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		flex-wrap: wrap;
		background-color: #fff;
		padding-top: 30rpx;
		padding-bottom: 50rpx;

		.avatar-wrapper {
			width: 400rpx;
			height: 400rpx;
			border: 1px solid #cacaca;
			border-radius: 10rpx;
			overflow: hidden;

			image {
				width: 100%;
				height: 100%;
			}
		}
	}
	.info_box{
		width: 100%;
		padding: 10rpx 30rpx;
		justify-content: flex-end;
		.info_text{
			font-size: 32rpx;
			font-weight: bold;
			margin-right: 20rpx;
			image{
				width: 36rpx;
				height: 49rpx;
				margin-right: 20rpx;
			}
		}
		input{
			background-color: #fff;
			border: 1px solid #a8a8a8;
			width: 100%;
			padding:20rpx;
			border-radius: 20rpx;
		}
	}
	.r-box {
		width: 100%;
		background-color: #fff;
		text-align: center;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-top: 50rpx;
		margin-bottom: 20rpx;
		.r-label{
			width: 50%;
			padding: 20rpx 0px;
			text-align: center;
			image{
				width: 150rpx;
				height: 60rpx;
			}
		}
		.c-label{
			border-top-right-radius: 20rpx;
			background-color: #eceaea;
		}
		.c-label1{
			border-top-left-radius: 20rpx;
			background-color: #eceaea;
		}
	}

	.t-box {
		width: 100%;
		padding: 30rpx;

		.t-text {
			width: 90%;
			min-height: 100rpx;
			border: 1px solid #3f3f3f;
			padding: 30rpx;
			border-radius: 10rpx;
			background-color: #fff;
		}
	}

	.sub_btn {
		margin: auto;
		margin-top: 30rpx;
		border-radius: 20rpx;
		width: 90%;
		height: 80rpx;
		text-align: center;
		line-height: 80rpx;
		font-size: 36rpx;
		color: #fff;
		background-color: #24aa56;
	}
</style>
