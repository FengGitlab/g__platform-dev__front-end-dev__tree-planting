<template>
	<view class="home">
		<view class="swiper_wrap">
			<div class="my_notice_wrap my_flex">
				<view class="n_lab">通知公告</view>
				<uni-notice-bar class="my_no" single scrollable speed="50" background-color="transparent" color="#fff" fontSize="12" text="“全民植树 绿美珠海”小程序已于2023年6月正式上线。" />
			</div>
			<uni-swiper-dot :info="swiperInfo" :current="current" field="content" :dotsStyles="dotsStyles" mode="round">
				<swiper class="swiper" @change="swiperchange">
					<swiper-item v-for="(item ,index) in swiperInfo" :key="index">
						<img :src="item.thumb" class="banner">
					</swiper-item>
				</swiper>
			</uni-swiper-dot>
		</view>
		<view class="box2">
			<view class="select_box my_flex">
				<view class="se_item my_flex" @click="goTab('activity')">
					<image src="https://oss.zhrct.com/hdres/tree/se_hdbm.png" ></image>
					<text>活动报名</text>
				</view>
				<view class="se_item my_flex" @click="goTab('science')">
					<image src="https://oss.zhrct.com/hdres/tree/se_zskp.png" ></image>
					<text>知识科普</text>
				</view>
				<view class="se_item my_flex" @click="goPage(2)">
					<image src="https://oss.zhrct.com/hdres/tree/se_rzry.png" ></image>
					<text>认种认养</text>
				</view>
				<view class="se_item my_flex" @click="goPage(0)">
					<image src="https://oss.zhrct.com/hdres/tree/se_jzjs.png" ></image>
					<text>尽责介绍</text>
				</view>
				<view class="se_item my_flex" @click="goPage(1)">
					<image src="https://oss.zhrct.com/hdres/tree/se_zsdt.png" ></image>
					<text>种树地图</text>
				</view>
			</view>
			<view class="list_wrap">
				<view class="my_flex t_top">
					<view>
						<view class="b_t">科普</view>
						<view>Popular Science</view>
					</view>
					<view @click="goTab('science')">更多+</view>
				</view>
				<Litem ref="iList" />
			</view>
		</view>
	</view>
</template>

<script>
	import Litem from '@/pages/index/indexList.vue'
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
			Litem
		},
		onLoad() {
			this.getCarouselImage()
			this.$refs.iList.getList()
		},
		methods: {
			// 轮播
			getCarouselImage() {
				this.$api.getCarouselImage({}).then(res => {
					this.swiperInfo = res.data.list
				})
			},
			swiperchange(e) {
				this.current = e.detail.current;
			},
			goTab(path) {
				uni.switchTab({
					url: "/pages/" + path + '/' + path
				})
			},
			goPage(n) {
				if (n == 0) {
					uni.navigateTo({
						url: "/pages/ptrees/duty/duty"
					})
				} else if (n == 1) {
					uni.navigateTo({
						url: "/pages/map/map"
					})
				} else if (n == 2) {
					uni.navigateTo({
						url: "/pages/ptrees/ptrees"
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
			.my_notice_wrap {
				width: 100%;
				height: 70rpx;
				background: rgba(255, 255, 255, 0.1);
				position: absolute;
				left: 0;
				top: 180rpx;
				z-index: 2;
				font-size: 24rpx;
				padding: 0 20rpx;
				.my_no {
					width: calc(100vw - 155rpx);
				}
				/deep/ .uni-noticebar {
					margin-bottom: 0;
				}
				.n_lab {
					width: 135rpx;
					height: 50rpx;
					background: #fca702;
					color: #fff;
					border-radius: 15rpx;
					text-align: center;
					line-height: 50rpx;
					border-bottom-left-radius: 0;
				}
			}
			.swiper {
				width: 100%;
				height: 763rpx;
				.banner {
					width: 100%;
					height: 100%;
					object-fit: cover;
				}
			}
		}
		.box2 {
			position: absolute;
			left: 0;
			top: 696rpx;
			width: 100%;
			.select_box {
				background: #fff;
				padding: 50rpx 40rpx;
				justify-content: space-between;
				border-top-left-radius: 70rpx;
				border-top-right-radius: 70rpx;
				.se_item {
					color: #24aa56;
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
