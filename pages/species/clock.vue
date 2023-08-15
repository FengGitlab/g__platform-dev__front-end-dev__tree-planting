<template>
	<view class="science_wrap">
		<view class="img-box">
			<!-- <button class="avatar-wrapper" > -->
			<image class="avatar" @click="onChooseAvatar" :src="avatarUrl" mode="aspectFill"></image>
			<!-- </button> -->
		</view>
		<view class="title">
			{{clockInfo.title||clockInfo.activity.title}}
		</view>
		<view class="info-box">
			<view class="info-li my_flex">
				<view class="li-info my_flex">
					<view class="info-icon">
						<image src="https://oss.zhrct.com/hdres/tree/dw.png" mode=""></image>
					</view>
					<view class="info-text">
						{{clockInfo.address}}
					</view>
				</view>
				<view class="li-info my_flex">
					<view class="info-icon">
						<image src="https://oss.zhrct.com/hdres/tree/zl.png" mode=""></image>
					</view>
					<view class="info-text">
						{{clockInfo.plant}}
					</view>
				</view>
			</view>
			<view class="info-li my_flex">
				<view class="li-info my_flex">
					<view class="info-icon">
						<image src="https://oss.zhrct.com/hdres/tree/gr.png" mode=""></image>
					</view>
					<view class="info-text">
						{{clockInfo.name}}
					</view>
				</view>
				<view class="li-info my_flex">
					<view class="info-icon">
						<image src="https://oss.zhrct.com/hdres/tree/dh.png" mode=""></image>
					</view>
					<view class="info-text">
						{{clockInfo.phone}}
					</view>
				</view>
			</view>
			<view class="info-li my_flex">
			</view>
		</view>
		<view class="but-box my_flex">
			<view class="but-f" @click="$utils.goOut()">
				完成
			</view>
			<view class="but-y" @click="clockinActivityClockin">
				<view class="b-y-text">
					{{butText}}
				</view>
				<view class="b-y-day">
					{{day}}
				</view>
			</view>
			<view class="but-f" @click="goFoot">
				足迹
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				id: '',
				thumb: '',
				day: '',
				avatarUrl: 'https://oss.zhrct.com/hdres/tree/tp.jpg',
				clockInfo: {},
				butText:'打卡'
			}
		},
		onLoad(e) {
			this.id = e.id
			this.getMyEnrollDetail()
			this.checkClockin()
			this.day = this.$utils.getTime('day')
		},
		methods: {
			getMyEnrollDetail() {
				var that = this
				this.$api.getMyEnrollDetail({
					id: this.id
				}).then(res => {
					this.clockInfo = res.data.data
				})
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
								that.thumb = data.data
							}
						});
					}
				})
			},
			checkClockin(){
				this.$api.checkClockin({id:this.id}).then(res=>{
					if(res.data.data == 1){
						this.butText = '已打卡'
					}
				})
			},
			clockinActivityClockin() {
				this.$api.clockinActivityClockin({
					id: this.id,
					thumb: this.thumb,
					description:this.clockInfo.title,
				}).then(res => {
					if (res.data.code == 200) {
						this.butText = '已打卡'
						uni.showModal({
							title: '温馨提示',
							content: '打卡成功！',
							showCancel: false,
							confirmText: "查看足迹",
							success:(res)=> {
								this.goFoot()
							}
						})
					}
				}).catch(err => {
					uni.hideLoading()
					uni.showToast({
						title: err.data.msg,
						icon: 'none',
						duration: 3000,
					});
				})
			},
			goFoot(){
				uni.navigateTo({
					url: "/pages/species/footprint?id="+this.id
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.science_wrap {
		height: 100vh;
		background-color: rgba(239, 239, 239, 1);
		padding-top: 30rpx;

		.img-box {
			width: 600rpx;
			height: 600rpx;
			background-color: #fff;
			padding: 20rpx;
			margin: 30rpx auto;

			.avatar {
				width: 540rpx;
				height: 540rpx;

			}
		}

		.title {
			margin: 15rpx 0px;
			text-align: center;
			font-size: 32rpx;
			font-weight: bold;
			color: #000;
		}

		.info-box {
			width: 100%;
			padding: 0px 20rpx;

			.info-li {
				padding: 15rpx 30rpx;
				border-top: 1px dashed #d8dae0;

				.li-info {
					width: 50%;

					.info-icon {
						width: 30rpx;
						height: 30rpx;
						margin-right: 15rpx;

						image {
							width: 100%;
							height: 100%;
						}
					}

					.info-text {
						color: #000;
					}
				}
			}
		}

		.but-box {
			width: 100%;
			padding: 0px 20rpx;
			justify-content: space-between;
			position: fixed;
			left: 0px;
			bottom: 50rpx;

			.but-y {
				width: 250rpx;
				height: 250rpx;
				border-radius: 50rpx;
				margin: auto;
				background-image: url('https://oss.zhrct.com/hdres/tree/round.png');
				background-position: center;
				background-repeat: no-repeat;
				background-size: 100%;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				color: #fff;

				.b-y-text {
					font-size: 18px;
				}

				.b-y-day {
					font-size: 12px;
				}
			}

			.but-f {
				padding: 15rpx 30rpx;
				border: 4rpx solid #f36955;
				text-align: center;
				border-radius: 10rpx;
				color: #f36955;
			}
		}
	}
</style>
