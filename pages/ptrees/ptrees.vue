<template>
	<view class="rzry_wrap">
		<view class="my_back" @click="backHome">
			<uni-icons type="back" size="30" color="#fff"></uni-icons>
		</view>
		<view class="ry_my" @click="gotoMy">
			<image src="https://oss.zhrct.com/hdres/tree/ry_my.png" mode="widthFix"></image>
		</view>
		<view class="bs_wrap">
			<!-- 我要报名 -->
			<view class="wybm" @click="gotorzBm">
				<image src="https://oss.zhrct.com/hdres/tree/rzrybm.png" mode="widthFix"></image>
			</view>
			<view class="my_flex xl_wrap">
				<view class="ryit" @click="noData">
					<image src="https://oss.zhrct.com/hdres/tree/rzry_1.png" mode="widthFix"></image>
				</view>
				<view class="ryit" @click="noData">
					<image src="https://oss.zhrct.com/hdres/tree/rzry_2.png" mode="widthFix"></image>
				</view>
				<view class="ryit" @click="noData">
					<image src="https://oss.zhrct.com/hdres/tree/rzry_3.png" mode="widthFix"></image>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			};
		},
		methods: {
			noData() {
				uni.showToast({
					mask: true,
					title: '敬请期待',
					icon:"none"
				})
			},
			gotoMy() {
				uni.navigateTo({
					url: "/pages/ptrees/my/my"
				})
			},
			gotorzBm() {
				uni.navigateTo({
					url: "/pages/ptrees/book/book"
				})
			},
			backHome() {
				uni.switchTab({
					url: "/pages/index/index"
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.rzry_wrap {
		width: 100%;
		height: 100vh;
		background: url('https://oss.zhrct.com/hdres/tree/rzry_back.jpg') top center no-repeat;
		background-size: 100% 100%;
		.my_back {
			position: absolute;
			left: 20rpx;
			top: 95rpx;
		}
		.ry_my {
			position: fixed;
			right: 0;
			top: 168rpx;
			image {
				width: 172rpx;
			}
		}
		.bs_wrap {
			width: 600rpx;
			position: fixed;
			left: 50%;
			transform: translateX(-50%);
			bottom: 65rpx;
		}
		.wybm {
			image {
				width: 600rpx;
			}
		}
		.xl_wrap {
			justify-content: space-between;
			.ryit {
				image {
					width: 180rpx;
				}
			}
		}
	}
</style>
