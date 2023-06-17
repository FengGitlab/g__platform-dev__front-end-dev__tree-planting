<template>
	<view class="body">
		<view class="dk-image">
			<view class="avatar-wrapper" v-html=""  @click="onChooseAvatar">
			  <image  class="avatar" :src="avatarUrl" mode="aspectFill"></image>
			</view> 
		</view>
		<view class="text-content">
			<textarea class="text_area" auto-height v-model="description" :maxlength="-1" style="min-height:200rpx;" />
		</view>
		<view class="f-but" @click="submitComment">
			打卡
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				description: '服务很好，值得表扬',
				avatarUrl:'https://oss.zhrct.com/hdres/tree/tp.png',
				upLoadImgPath:'',
				id:'',
			}
		},
		onLoad(option) {
			this.id == option.id
		},
		methods: {
			onChooseAvatar() {
				var that = this
				wx.chooseMedia({
					count:1,
					mediaType:['image'],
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
			submitComment(){
				var that = this
				this.$api.getScenicCheckin({
					id:this.id,
					description:this.description,
					img:this.upLoadImgPath
				}).then(res => {
					if(res.data.code == 200 ){
						uni.showModal({
							title: '温馨提示',
							content: '打卡成功！',
							showCancel: false,
							confirmText: "返回地图",
							success(res) {
								that.$utils.goOut()
							}
						})
					}else if(res.data.code == 4){
						uni.clearStorage();
					}else{
						uni.showToast({
							title: res.data.msg,
							icon: 'none',
							duration: 3000,
						});
					}
					
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.dk-image{
		width: 750rpx;
		height: 400rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		background-color: #fff;
		padding-top: 30rpx;
		.avatar-wrapper{
			width: 400rpx;
			height: 400rpx;
			border: 1px solid #a3a3a3;
			border-radius: 10rpx;
			overflow: hidden;
			image{
				width: 100%;
				height: 100%;
			}
		}
	}
	
	.text-content{
		width: 100%;
		min-height: 100rpx;
		background-color: #fff;
		padding: 50rpx;
		margin-bottom: 30rpx;
		.text_area{
			border: 1px solid #a3a3a3;
			border-radius: 10rpx;
			padding: 20rpx;
		}
	}

	.f-but {
		width: 80%;
		height: 100rpx;
		border-radius: 50rpx;
		background-color: #ec695b;
		text-align: center;
		line-height: 100rpx;
		font-size: 16px;
		color: #fff;
		font-weight: 600;
		margin: auto;
	}
</style>
