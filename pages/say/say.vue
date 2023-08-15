<template>
	<view class="body">
		<auth />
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
		<view class="t-box">
			<textarea class="t-text" v-model="sayText" auto-height placeholder="请填写您的意见！" />
		</view>
		<view class="sub_btn" @click="djsSubmit">
			提交
		</view>
	</view>
</template>

<script>
	import auth from '../../components/auth/auth.vue'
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
				sayText: ''
			}
		},
		components: {
		},
		onLoad() {
			this.$utils.getSetting()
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
			djsSubmit(){
				if(this.upLoadImgPath == ''){
					uni.showToast({
						mask: true,
						icon: "none",
						title: '请上传图片'
					})
					return
				}
				this.$api.djsSubmit({type:this.rChange,thumb:this.upLoadImgPath,description:this.sayText?this.sayText:''}).then(res=>{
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

	.r-box {
		width: 100%;
		background-color: #fff;
		text-align: center;
		display: flex;
		justify-content: space-between;
		align-items: center;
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
