<template>
	<view class="home">
		<view class="swiper_wrap bg_iamge">
			<div class="my_notice_wrap my_flex">
				<view class="n_lab">通知公告</view>
				<uni-notice-bar class="my_no" single scrollable speed="50" background-color="transparent" color="#fff" fontSize="12" :text="barText" />
			</div>
			<view class="swiper_top_left bg_iamge" @click="openMb">
			</view>
			<view class="swiper_top_right_tab bg_iamge swiper_top_right_tab1" :class="showText == 5?'open_bg_image':''" @click="goTo(5)">
			</view>
			<view class="swiper_top_right_tab bg_iamge swiper_top_right_tab2" :class="showText == 6?'open_bg_image':''" @click="goTo(6)">
			</view>
			<view class="swiper-buts">
				<view class="swiper_btdz bg_iamge" :class="showText == 1?'open_bg_image':''" @click="goTo(1)">
				</view>
				<view class="swiper_zybh swiper-but bg_iamge" :class="showText == 2?'open_bg_image':''" @click="goTo(2)">
				</view>
				<view class="swiper_ywzs swiper-but bg_iamge" :class="showText == 3?'open_bg_image':''" @click="goTo(3)">
				</view>
				<view class="swiper_stly swiper-but bg_iamge" :class="showText == 4?'open_bg_image':''" @click="goTo(4)">
				</view>
			</view>
			<view class="swiper_text" :class="'swiper_text'+showText" v-if="showMb">
				{{prompt}}
			</view>
			<view class="swiper_mb" v-if="showMb">
				<button class="swiper_mb_but" @click="nextBg">
					下一步
				</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				showText:1,
				showMb: false,
				current: 0,
				prompt:'',
				barText:''
			}
		},
		onLoad(){
			this.myPublicList()
		},
		methods: {
			myPublicList(){
				let params = {
						num: 20,
						page: 1,
					}
				this.$api.myPublicList('notification',params).then(res => {
					console.log('eeeeee', res);
					this.barText = res.data.data.list[0]?res.data.data.list[0].description:''
				})
			},
			//介绍下一个
			nextBg(){
				switch (this.showText) {
					case 1:
					    this.prompt = '共筑理想家园'
						break;
					case 2:
					    this.prompt = '一起爱绿护绿植绿'
						break;
					case 3:
						this.prompt = '珠海“世外桃源”'
						break;
					case 4:
						this.prompt = '点击立即开启尽责之旅'
						break;
					case 5:
						this.prompt = '查看个人成就及相关资料'
						break;
					default:
						break;
				}
				if(this.showText == 6){
					this.showMb = false
					this.showText = 1
				}else{
					this.showText++
				}
			},
			//打开幕布
			openMb(){
				this.showMb = true
				this.prompt = '我们的作战路线'
			},
			goTo(n){
				switch (n) {
					case 1:
						uni.navigateTo({
							url: "/pages/index/btdz"
						})
						break
					case 2:
						uni.navigateTo({
							url: "/pages/index/zybh"
						})
						break
					case 3:
						uni.navigateTo({
							url: "/pages/index/ywzs"
						})
						break
					case 4:
						uni.navigateTo({
							url: "/pages/index/stly"
						})
						break
					case 5:
						uni.navigateTo({
							url: "/pages/activity/activity"
						})
						break
					case 6:
						uni.navigateTo({
							url: "/pages/user/user"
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
			background-image: url('https://oss.zhrct.com/hdres/tree/index-bg.jpg');
			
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
			.swiper_top_left{
				z-index: 2;
				position: absolute;
				left: 20rpx;
				top: 260rpx;
				width: 100rpx;
				height: 100rpx;
				background-image: url('https://oss.zhrct.com/hdres/tree/wfzn.png');
			}
			.swiper_top_right_tab{
				margin-left: 20rpx;
				width: 120rpx;
				height: 69rpx;
				position: absolute;
				top: 260rpx;
			}
			.swiper_top_right_tab1{
				right: 160rpx;
				background-image: url('https://oss.zhrct.com/hdres/tree/hd.png');
			}
			.swiper_top_right_tab2{
				right: 20rpx;
				background-image: url('https://oss.zhrct.com/hdres/tree/wd.png');
			}
			.swiper-buts{
				width: 100%;
				padding: 0px 30rpx;
				position: absolute;
				left: 0rpx;
				bottom: 300rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				flex-wrap: wrap;
				.swiper-but{
					width: 200rpx;
					height: 145rpx;
					z-index: 2;
					background-position: center;
					background-repeat: no-repeat;
					background-size: 100% 100%;
				}
				.swiper_ywzs{
					background-image: url('https://oss.zhrct.com/hdres/tree/ywzs.png?1');
				}
				.swiper_zybh{
					background-image: url('https://oss.zhrct.com/hdres/tree/zybh.png?1');
				}
				.swiper_stly{
					background-image: url('https://oss.zhrct.com/hdres/tree/stly.png?1');
				}
				.swiper_btdz{
					z-index: 2;
					width: 581rpx;
					height: 147rpx;
					background-image: url('https://oss.zhrct.com/hdres/tree/btdz.png');
					margin: auto;
					margin-bottom: 30rpx;
				}
			}
			.swiper_text{
				position: absolute;
				color: rgba(255, 255, 255, 1);
				font-size: 14px;
				z-index: 10;
			}
			.swiper_text1{
				left: 50%;
				bottom: 420rpx;
				transform: translateX(-50%);
			}
			.swiper_text2{
				left: 50rpx;
				bottom: 250rpx;
			}
			.swiper_text3{
				left: 280rpx;
				bottom: 250rpx;
			}
			.swiper_text4{
				left: 530rpx;
				bottom: 250rpx;
			}
			.swiper_text5{
				right: 90rpx;
				top: 350rpx;
			}
			.swiper_text6{
				right: 20rpx;
				top: 350rpx;
			}
			.swiper_mb{
				width: 100%;
				height: 100vh;
				position: absolute;
				top: 0px;
				left: 0px;
				background-color: rgba(0, 0, 0, 0.8);
				z-index: 2;
				.swiper_mb_but{
					width: 150rpx;
					height: 70rpx;
					font-size: 12px;
					background-color: rgba(0, 0, 0, 0);
					border: 1px solid #fff;
					color: #fff;
					position: absolute;
					right: 30rpx;
					top: 190rpx;
					border-radius: 35rpx;
				}
			}
		}	
	}
</style>
