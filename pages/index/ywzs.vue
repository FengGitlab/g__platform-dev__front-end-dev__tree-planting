<template>
	<view class="home">
		<view class="swiper_wrap">
			<view class="swiper_image">
			</view>
		</view>
		<view class="box2">
			<view class="select_box my_flex">
				<view class="se_item my_flex" @click="goTab('activity')">
					<image src="https://oss.zhrct.com/hdres/tree/jzhd.png" ></image>
					<text>尽责活动</text>
				</view>
				<view class="se_item my_flex" @click="goPage(1)">
					<image src="https://oss.zhrct.com/hdres/tree/zsdt.png" ></image>
					<text>植树地图</text>
				</view>
				<view class="se_item my_flex" @click="goPage(2)">
					<image src="https://oss.zhrct.com/hdres/tree/hdqd.png" ></image>
					<text>活动签到</text>
				</view>
				<view class="se_item my_flex" @click="goPage(0)">
					<image src="https://oss.zhrct.com/hdres/tree/jzbd.png" ></image>
					<text>尽责榜单</text>
				</view>
			</view>
			<view class="list_wrap">
				<view class="my_flex t_top">
					<view>
						<view class="b_t">尽责活动</view>
					</view>
					<view @click="goTab('activity')">更多+</view>
				</view>
				<Litem ref="iList" :type="'hd'" />
			</view>
		</view>
		<tabBar />
	</view>
</template>

<script>
	import Litem from '@/pages/index/indexList.vue'
	import tabBar from '@/components/tab-bar/index.vue'
	export default {
		data() {
			return {
				swiperInfo: [
				],
				current: 0,
				dotsStyles: {
					bottom: "50",
					backgroundColor: "#ccc",
					border: "#ccc",
					selectedBackgroundColor: "#fff",
					selectedBorder: "#ccc"
				}
			}
		},
		components: {
			Litem,
			tabBar
		},
		onLoad() {
			this.$refs.iList.getHdList()
		},
		methods: {
			swiperchange(e) {
				this.current = e.detail.current;
			},
			goTab(path) {
				uni.navigateTo({
					url: "/pages/" + path + '/' + path
				})
			},
			goPage(n) {
				if (n == 0) {
					uni.navigateTo({
						url: "/pages/activity/charts/charts"
					})
				} else if (n == 1) {
					uni.navigateTo({
						url: "/pages/map/map"
					})
				} else if (n == 2) {
					uni.navigateTo({
						url: "/pages/activity/my/my"
					})
				}
			}
		},
		// 触底加载列表（不同于scroll-view组件触底）
		onReachBottom() {
			this.$refs.iList.moreNews()
		}
	}
</script>

<style lang="scss" scoped>
	.home {
		.swiper_wrap {
			position: relative;
			.swiper_image {
				width: 100%;
				height: 290rpx;
				background-image: url('https://oss.zhrct.com/hdres/tree/ywzs.jpg?1');
				background-position: center;
				background-repeat: no-repeat;
				background-size: 100% auto;
			}
		}
		.box2 {
			position: absolute;
			left: 0;
			top: 290rpx;
			width: 100%;
			padding-bottom: 120rpx;
			.select_box {
				background: #fff;
				padding: 50rpx 40rpx;
				justify-content: space-between;
				.se_item {
					font-size: 14px;
					flex-direction: column;
					image {
						width: 88rpx;
						height: 88rpx;
						margin-bottom: 20rpx;
					}
				}
			}
			.list_wrap {
				padding: 40rpx;
				.t_top {
					font-size: 24rpx;
					color: #666;
					justify-content: space-between;
					margin-bottom: 20rpx;
					.b_t {
						font-size: 40rpx;
						font-weight: bold;
					}
				}
			}
		}
		
	}
</style>
