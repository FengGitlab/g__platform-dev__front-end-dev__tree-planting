<template>
	<view class="home">
		<view class="swiper_wrap">
			<view class="swiper_image">
			</view>
		</view>
		<view class="box2">
			<view class="select_box my_flex">
				<view class="se_item my_flex" @click="goPage('生态示范','baituandazhan','39')">
					<image src="https://oss.zhrct.com/hdres/tree/stsf.png" ></image>
					<text>生态示范</text>
				</view>
				<view class="se_item my_flex" @click="goPage('城市伤疤','baituandazhan','40')">
					<image src="https://oss.zhrct.com/hdres/tree/cssb.png" ></image>
					<text>城市伤疤</text>
				</view>
				<view class="se_item my_flex" @click="goPage('绿色通道','baituandazhan','41')">
					<image src="https://oss.zhrct.com/hdres/tree/lstd.png" ></image>
					<text>绿色通道</text>
				</view>
				<view class="se_item my_flex" @click="goPage('林分林相','baituandazhan','42')">
					<image src="https://oss.zhrct.com/hdres/tree/lflz.png" ></image>
					<text>林分林相</text>
				</view>
				<view class="se_item my_flex" @click="goPage('保护地提升','baituandazhan','43')">
					<image src="https://oss.zhrct.com/hdres/tree/bhdts.png" ></image>
					<text>保护地提升</text>
				</view>
				<view class="se_item my_flex" @click="goPage('城乡一体','baituandazhan','44')">
					<image src="https://oss.zhrct.com/hdres/tree/cxyt.png" ></image>
					<text>城乡一体</text>
				</view>
				<view class="se_item my_flex" @click="goPage('和美海岛','animal','45')">
					<image src="https://oss.zhrct.com/hdres/tree/hmhd.png" ></image>
					<text>和美海岛</text>
				</view>
				<!-- <view class="se_item my_flex" @click="goPdf">
					<image src="https://oss.zhrct.com/hdres/tree/zsbk.png" ></image>
					<text>植树百科</text>
				</view> -->
			</view>
			<view class="list_wrap">
				<view class="my_flex t_top">
					<view>
						<view class="b_t">作战计划</view>
					</view>
					<view @click="goTab">更多+</view>
				</view>
				<Litem ref="iList" :type="'btdz'" />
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
			this.$refs.iList.getBtdzList()
		},
		methods: {
			swiperchange(e) {
				this.current = e.detail.current;
			},
			goTab(path) {
				uni.navigateTo({
					url: "/pages/public/public?title=古树名木&type=famous_tree"
				})
			},
			goPage(title,type,id) {
				uni.navigateTo({
					url: "/pages/public/public?title="+title+"&type="+type+'&catid='+id
				})
			},
			goPdf(){
				uni.navigateTo({
					url: "/pages/pdf/pdf"
				})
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
				background-image: url('https://oss.zhrct.com/hdres/tree/btdz.jpg?1');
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
				flex-wrap: wrap;
				justify-content: center;
				.se_item {
					width: 25%;
					margin-bottom: 20rpx;
					font-size: 14px;
					flex-direction: column;
					text-align: center;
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
