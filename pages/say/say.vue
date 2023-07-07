<template>
	<view class="body">
		<auth />
		<view class="dk-image">
			<view class="avatar-wrapper" v-html="" @click="onChooseAvatar">
				<image class="avatar" :src="avatarUrl" mode="aspectFill"></image>
			</view>
		</view>
		<view class="r-box">
			<radio-group @change="setCheng">
				<label class="radio">
					<radio :value="0" :checked="rChange == 0?'true':''" />点赞
				</label>
				<label class="radio">
					<radio :value="1" :checked="rChange == 1?'true':''" />曝光
				</label>
			</radio-group>
		</view>
		<view class="t-box" v-if="rChange == 2">
			<textarea class="t-text" v-model="sayText" auto-height placeholder="请输入曝光语" />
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
				avatarUrl: 'https://oss.zhrct.com/hdres/tree/tp.png',
				upLoadImgPath: '',
				id: '',
				time: '',
				day: '',
				rChange: 0,
				sayText: ''
			}
		},
		components: {
			auth
		},
		onLoad() {

		},
		methods: {
			setCheng(e) {
				console.log(e)
				this.rChange = e.detail.value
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
	.dk-image {
		width: 750rpx;
		height: 460rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		background-color: #fff;
		padding-top: 30rpx;

		.avatar-wrapper {
			width: 400rpx;
			height: 400rpx;
			border: 1px solid #a3a3a3;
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
		margin: 30rpx 0px;
		padding: 30rpx;
		background-color: #fff;

		.radio {
			margin-right: 30rpx;
		}
	}

	.t-box {
		width: 100%;
		background-color: #fff;
		padding: 30rpx;

		.t-text {
			width: 100%;
			min-height: 100rpx;
		}
	}

	.sub_btn {
		margin: auto;
		margin-top: 30rpx;
		border-radius: 20rpx;
		width: 400rpx;
		height: 100rpx;
		text-align: center;
		line-height: 100rpx;
		font-size: 36rpx;
		font-weight: bold;
		color: #fff;
		background-color: #11e311;
	}
</style>
