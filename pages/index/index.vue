<template>
	<view class="home">
		<view class="swiper_wrap bg_iamge">
			<div class="my_notice_wrap my_flex">
				<view class="n_lab">通知公告</view>
				<uni-notice-bar class="my_no" single scrollable speed="50" background-color="transparent" color="#fff" fontSize="12" :text="barText" />
			</div>
			<view class="swiper_top_tab swiper_top_left bg_iamge" @click="goTo(3)">
			</view>
			<view class="swiper_top_tab swiper_top_my bg_iamge" @click="goTo(1)">
			</view>
			<view class="swiper_top_right_tab bg_iamge swiper_top_right_tab1" :class="showText == 5?'open_bg_image':''" @click="goTo(2)">
			</view>
			<!-- <view class="swiper_top_right_tab bg_iamge swiper_top_right_tab2" :class="showText == 6?'open_bg_image':''" @click="goTo(6)">
			</view> -->
			<view class="swiper-buts">
				<view class="swiper-but" v-for="(item,index) in butList" :key="index" @click="goTwo(item)">
					<view class="but-icon">
						<img :src="item.home_icon" alt="">
					</view>
					<view class="but-title">
						{{item.title}}
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import store from '@/store/index.js'
	export default {
		data() {
			return {
				showText:1,
				showMb: false,
				current: 0,
				prompt:'',
				barText:'',
				butList:[],
			}
		},
		onLoad(){
			uni.hideTabBar()
			this.myPublicList()
			this.getCatsList()
		},
		onShareAppMessage() {
			return {
				title: '人人动手 绿美珠海',
				imageUrl: 'https://oss.zhrct.com/hdres/tree/fx.jpg',
				path: '/pages/index/index'
			}
		},
		methods: {
			myPublicList(){
				let params = {
						limit: 20,
						page: 1,
					}
				this.$api.myPublicList('notification',params).then(res => {
					this.barText = res.data.data.list[0]?res.data.data.list[0].description:''
				})
			},
			getCatsList(){
				let params = {
						limit: 20,
						page: 1,
					}
				this.$api.getCatsList(params).then(res => {
					console.log('but', res);
					this.butList = res.data.data
				})
			},
			goTwo(item){
				store.commit('setCatsInfo', item)
				uni.navigateTo({
					url: "/pages/index/twoIndex"
				})
			},
			goCont(){
				let params = {
						limit: 20,
						page: 1
					}
				this.$api.myPublicList('donation', params).then(res => {
					console.log('eeeeee', res);
					var list = res.data.data.list
					uni.navigateTo({
						url: "/pages/contribution/contribution?id="+list[0].id
					})
				})
			},
			goTo(n){
				switch (n) {
					case 1:
					    this.goCont()
						// uni.navigateTo({
						// 	url: "/pages/public/public?title=捐资捐建&type=donation"
						// })
						break
					case 2:
						uni.navigateTo({
							url: "/pages/say/say"
						})
						break
					case 3:
						uni.navigateTo({
							url: "/pages/activity/activity"
						})
						break
					default:
						break;
				}
				
			}
		},
	}
</script>

<style lang="scss" scoped>
	.home {
		.bg_iamge{
			background-repeat: no-repeat;
			background-position: center;
			background-size: 100% 100%;
		}
		.open_bg_image{
			z-index: 10 !important;
		}
		.swiper_wrap {
			height: 100vh;
			position: relative;
			background-image: url('https://oss.zhrct.com/hdres/tree/index-bg.jpg?1');
			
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
			.swiper_top_tab{
				z-index: 2;
				width: 195rpx;
				height: 80rpx;
				position: absolute;
				top: 270rpx;
			}
			.swiper_top_left{
				left: 20rpx;
				background-image: url('https://oss.zhrct.com/hdres/tree/hdzx.png');
			}
			.swiper_top_my{
				left: 235rpx;
				background-image: url('https://oss.zhrct.com/hdres/tree/jzjj.png');
			}
			.swiper_top_right_tab{
				width: 232rpx;
				height: 80rpx;
				position: absolute;
				top: 270rpx;
				right: 20rpx;
				background-image: url('https://oss.zhrct.com/hdres/tree/djs.png?1');
			}
			.swiper-buts{
				width: 100%;
				padding: 0px 30rpx;
				position: absolute;
				left: 0rpx;
				bottom: 250rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				flex-wrap: wrap;
				.swiper-but{
					width: 200rpx;
					height: 145rpx;
					z-index: 2;
					backdrop-filter: blur(3px);//毛玻璃属性
					padding: 20rpx;
					background-color: rgba(44, 150, 23, 0.8);
					border-radius: 20rpx;
					box-shadow:0px 8rpx 0px #33811b ;
					.but-icon{
						width: 60rpx;
						height: 60rpx;
						margin: auto;
						margin-bottom: 10rpx;
						img{
							width: 60rpx;
							height: 60rpx;
						}
					}
					.but-title{
						text-align: center;
						font-size: 36rpx;
						color: #fff;
					}
				}
			}
		}	
	}
</style>
