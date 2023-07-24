<template>
	<view class="jzjs">
		<view class="my_back" @click="backHome">
			<uni-icons type="back" size="30" color="#fff"></uni-icons>
		</view>
		<view>
			<image src="https://oss.zhrct.com/hdres/tree/jzjs_back.png" mode="widthFix" class="topback"></image>
		</view>
		<view class="jzjs_body">
			<view class="title">八大尽责形式</view>
			<view class="text_item" v-for="(item,index) in introduce" :key="index">
				<image class="t-img" :src="item.thumb"></image>
				<view class="t-text">
					<view class="topbox">
						<view class="stitle">{{item.title}}</view>
						<!-- <view class="num">{{index + 1}}</view> -->
					</view>
					<view class="stext">{{item.description}}</view>
				</view>

			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				introduce: []
			};
		},
		onLoad() {
			this.getIntroduce()
		},
		methods: {
			getIntroduce() {
				uni.showLoading({
					title: '加载中'
				})
				this.$api.getIntroduce({}).then(res => {
					this.introduce = res.data.data.list
					uni.hideLoading()
				})
			},
			backHome() {
				this.$utils.goOut()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.jzjs {
		.my_back {
			position: absolute;
			left: 20rpx;
			top: 95rpx;
		}

		.topback {
			width: 100%;
		}

		.jzjs_body {
			width: 100%;
			background: #fff;
			padding: 50rpx 40rpx;
			justify-content: space-between;
			border-top-left-radius: 70rpx;
			border-top-right-radius: 70rpx;
			position: absolute;
			left: 0;
			top: 333rpx;

			.title {
				font-size: 56rpx;
				font-weight: bold;
				text-align: center;
				margin-bottom: 40rpx;
			}

			.text_item {
				position: relative;
				background: #f6f6f6;
				padding: 30rpx;
				border-radius: 20rpx;
				margin-bottom: 40rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				box-shadow: 0px 0px 50rpx #088c4b;
				.t-img{
					width: 169rpx;
					height: 128rpx;
					margin-right: 20rpx;
				}
				.t-text{
					width: calc(100% - 189rpx);
				}
				.topbox {
					.stitle {
						font-weight: bold;
						font-size: 38rpx;
						margin-bottom: 40rpx;
					}

					.num {
						font-size: 100rpx;
						font-weight: bold;
						color: #e7e7e7;
						font-family: Oswald;
						position: absolute;
						right: 30rpx;
						top: -4rpx;
					}
				}

				.stext {
					text-align: justify;
					line-height: 44rpx;
				}
			}
		}
	}
</style>
