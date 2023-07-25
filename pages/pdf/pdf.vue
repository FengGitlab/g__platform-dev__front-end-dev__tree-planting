<template>
	<view class="science_wrap">
		<view class="show_image" :style="{backgroundImage: 'url('+imageList[netIndex]+')'}">
		</view>
		<view class="buts">
			<view class="but" @click="fPage('s')">
				上一页
			</view>
			<view class="but" @click="fPage('x')">
				下一页
			</view>
		</view>
	</view>
</template>

<script>
	import imageLoader from '@/utils/imageLoader.js'
	export default {
		data() {
			return {
				imageList:[],
				netIndex:0,
				
			}
		},
		onLoad() {
			this.myPublicList()
		},

		methods: {
			// 翻页
			fPage(type){
				if(type == 's'){
					if(this.netIndex == 0){
						uni.showToast({
							title: '当前是第一页',
							icon: "none",
							duration: 2000
						})
					}else{
						this.netIndex--
					}
				}
				if(type == 'x'){
					if(this.netIndex == this.imageList.length-1){
						uni.showToast({
							title: '当前是最后一页',
							icon: "none",
							duration: 2000
						})
					}else{
						this.netIndex++
					}
				}
			},
			myPublicList() {
				var that = this
				var params = params = {
						limit: 20,
						page: that.pageIndex
					}
				uni.showLoading({
					title: '图片加载中...',
					mask: true,
				});
				this.$api.myPublicList('plant', params).then(res => {
					that.imageList = res.data.data.list[0]?res.data.data.list[0].images:[]
					new imageLoader({
						base: '',
						source: [that.imageList],
						loading: res => {
							// 可以做进度条动画
						},
						loaded: res => {
							// 可以加载完毕动画
							uni.hideLoading()
						}
					})
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.science_wrap {
		height: 100vh;
		width: 750rpx;
		background-color: rgb(149, 149, 149);
		.show_image{
			width: 750rpx;
			height: 100vh;
			background-position: center;
			background-repeat: no-repeat;
			background-size: 100% auto;
		}
		.buts{
			position: fixed;
			left: 0px;
			bottom: 50rpx;
			width: 750rpx;
			padding: 0px 100rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			.but{
				width: 200rpx;
				height: 80rpx;
				text-align: center;
				line-height: 80rpx;
				border: 1px solid #fff;
				color: #fff;
				border-radius: 40rpx;
				background-color: #2ba245;
			}
		}
	}
</style>
