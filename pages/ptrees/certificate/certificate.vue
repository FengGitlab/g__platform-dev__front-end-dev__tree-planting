<template>
	<view class="zs_wrap">
		<!-- <view>
			<image src="https://oss.zhrct.com/hdres/tree/zs_back.jpg" mode="widthFix"></image>
		</view> -->
		<view v-if="!painterPath" class="loadtext">证书生成中...</view>
		<image :src="painterPath" mode="widthFix" @click="previewImg"></image>
		<l-painter
			:board="poster"
			isCanvasToTempFilePath
			@success="painterPath = $event"
			hidden
			ref="painter"
		>
		</l-painter>
		<view class="saveImg" @click="saveImg" v-show="painterPath">保存到相册</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				painterPath: '',
				poster: {
					css: {
						width: "750rpx",
						height: "500rpx",
						backgroundImage: "url(https://oss.zhrct.com/hdres/tree/zs_back.jpg)",
					},
					views: [
						{
							src: "https://oss.zhrct.com/hdres/tree/zsbt.png",
							type: "image",
							css: {
								width: "400rpx",
								height: "40rpx",
								marginLeft: "175rpx",
								marginTop: "130rpx",
							}
						},
						{
							text: "证书编号: 0985767362146",
							type: "text",
							css: {
								fontSize: "24rpx",
								color: "#333",
								fontWeight: "normal",
								marginLeft: "235rpx",
								marginTop: "15rpx",
							}
						},
						{
							text: "您于2023年参加义务植树，根据 《全民义务植物尽责形式管理办法（试行）》的相关标准，已经履行了植树义务。",
							type: "text",
							css: {
								width: "600rpx",
								fontSize: "24rpx",
								color: "#333",
								fontWeight: "normal",
								marginLeft: "75rpx",
								textIndent: "2em",
								marginTop: "12rpx",
							}
						},
						{
							text: "特此发证",
							type: "text",
							css: {
								fontSize: "24rpx",
								color: "#333",
								fontWeight: "normal",
								marginLeft: "75rpx",
								marginTop: "12rpx",
							}
						},
					]
				}
			};
		},
		methods: {
			previewImg() {
				uni.previewImage({
					urls: [this.painterPath]
				})
			},
			saveImg() {
				var that = this
				uni.authorize({
				    scope: 'scope.writePhotosAlbum',
				    success() {
						that.$refs.painter.canvasToTempFilePathSync({
						  fileType: "jpg",
						  // 如果返回的是base64是无法使用 saveImageToPhotosAlbum，需要设置 pathType为url
						  pathType: 'url',
						  quality: 1,
						  success: (res) => {
						    uni.saveImageToPhotosAlbum({
						        filePath: res.tempFilePath,
						        success: function () {
									uni.showModal({
										title: '保存成功',
										content: '证书已保存在手机相册中',
										showCancel: false,
										success (res) {
										  if (res.confirm) {
											// console.log('用户点击确定')
										  }
										}
									  })
						        }
						    });
						  },
						});
				    },
					fail(err) {
						// console.log('拒绝授权')
						uni.showModal({
							title: '提示',
							content: '您未开启保存图片到相册的权限，请前往开启权限',
							confirmText: '去授权',
							success (res) {
							  if (res.confirm) {
								uni.openSetting({
								  success (res){
								  }
								})
							  }
							}
					  })
					}
				})
				
			}
		}
	}
</script>

<style lang="scss" scoped>
	.zs_wrap {
		padding: 40rpx;
		.loadtext {
			text-align: center;
			color: #999;
		}
		.saveImg {
			background: #ff9e36;
			color: #fff;
			width: 100%;
			height: 80rpx;
			line-height: 80rpx;
			border-radius: 10rpx;
			text-align: center;
			margin: 40rpx auto;
		}
	}
</style>
