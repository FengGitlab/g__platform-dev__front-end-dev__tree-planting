<template>
	<view>
		<view class="tab-box">
			<view class="tab-index" @click="goTo(1)">
				<view class="tab-image" :style="{backgroundImage: 'url(https://oss.zhrct.com/hdres/tree/home_icon.png)'}">
				</view>
				<view class="tab-name">
					首页
				</view>
			</view>
			<view class="tab-line">	
			</view>
			<view class="tab-index" @click="goTo(2)">
				<view class="tab-image" :style="{backgroundImage: color?'url(https://oss.zhrct.com/hdres/tree/zhishu_ac.png)':'url(https://oss.zhrct.com/hdres/tree/zhishu.png)'}">
				</view>
				<view class="tab-name" :style="{color:color?color:'#272636'}">
					个人中心
				</view>
			</view>
		</view>
	</view>
</template>
<script>
	export default {
			data() {
				return {
					
				}
			},
			props:['color'],
			methods: {
				goTo(n){
					switch (n) {
						case 1:
							uni.switchTab({
								url: "/pages/index/index"
							})
							break
						case 2:
						    let arr = getCurrentPages()
							if(arr[arr.length - 1].route == "pages/user/user"){
								break
							}
							uni.switchTab({
								url: "/pages/user/user"
							})
							break
						default:
							break;
					}
				}
			}
		}
	</script>
</script>

<style lang="scss" scoped>
	.tab-box{
		width: 750rpx;
		height: 120rpx;
		background-color: #fff;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0px 130rpx 0px 150rpx;
		position: fixed;
		left: 0px;
		bottom: 0px;
		box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.1);
		.tab-index{
			.tab-image{
				width: 36rpx;
				height: 34rpx;
				margin: auto;
				background-position: center;
				background-repeat: no-repeat;
				background-size: auto 100%; 
			}
			.tab-name{
				margin-top: 20rpx;
				text-align: center;
				color: #272636;
			}
		}
		.tab-line{
			width: 0px;
			height: 50rpx;
			border-right: 1px solid #c4c4c4;
		}
	}
</style>