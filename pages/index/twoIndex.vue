<template>
	<view class="home">
		<view class="swiper_wrap">
			<view class="swiper_image" :style="{backgroundImage: 'url('+cats_info.head_img+')'}">
			</view>
		</view>
		<view class="box2">
			<view class="select_box my_flex">
				<view class="se_item my_flex" v-for="(item,index) in cats_info.subcats" :key="index" @click="goPage(item.path)">
					<image :src="item.icon" ></image>
					<text>{{item.title}}</text>
				</view>
			</view>
			<view class="list_wrap" :style="{backgroundImage: 'url('+cats_info.back_img+')'}">
				<view class="list_text">
					{{cats_info.description}}
				</view>
			</view>
		</view>
		<tabBar />
	</view>
</template>

<script>
	import { mapState } from "vuex";
	import tabBar from '@/components/tab-bar/index.vue'
	export default {
		data() {
			return {
				
			}
		},
		computed: {
		    ...mapState(["cats_info"]),
		  },
		components: {
			tabBar
		},
		methods: {
			goPage(url) {
				uni.navigateTo({
					url: url
				})
			},
		},
	}
</script>

<style lang="scss" scoped>
	.home {
		height: 100vh;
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
			height: calc(100% - 290rpx);
			padding-bottom: 120rpx;
			.select_box {
				background: #fff;
				padding: 60rpx 40rpx;
				flex-wrap: wrap;
				justify-content: center;
				.se_item {
					width: 25%;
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
				height: calc(100% - 252rpx);
				padding: 30rpx;
				background-position: center;
				background-repeat: no-repeat;
				background-size: 100%;
				.list_text {
					padding:10rpx 30rpx;
					width: 100%;
					font-size: 32rpx;
					height: 100%;
					background-color: rgba(255, 255, 255, 0.5);
					backdrop-filter: blur(3px);//毛玻璃属性
					text-indent: 2em;
					line-height: 1.5em;
					overflow: auto;
					text-align: justify;
					text-justify: distribute-all-lines;
					text-justify: inter-ideograph;
				}
			}
		}
		
	}
</style>
