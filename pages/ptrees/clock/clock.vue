<template>
	<view class="ac">
		<view class="with_cover" v-for="(item,index) in newsList" :key="index">
			<image :src="item.thumb" mode="aspectFill" class="ac_cover" @click="subBtn(item.id)"></image>
			<view class="my_flex info" @click="subBtn(item.id)">
				<view>
					<view class="title">{{item.title}}</view>
					<view class="my_flex">
						<image src="../../../static/time_icon.png" mode="" class="timeIcon"></image>
						<text class="time">{{item.start_time}}</text>
					</view>
				</view>
			</view>
		</view>
		<uni-load-more :status="status" :content-text="contentText"/>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				status: 'more',
				contentText: {
					contentdown: '点击加载更多',
					contentrefresh: '加载中',
					contentnomore: '没有更多'
				},
				pageIndex: 1,
				isNoData: false,
				newsList: []
			};
		},
		onLoad() {
			this.getActivityList()
		},
		methods: {
			subBtn(id) {
				uni.navigateTo({
					url: "/pages/activity/details/details?id=" + id
				})
			},
			// 活动列表
			getActivityList() {
				uni.showLoading({
					title: '加载中'
				});
				var that = this
				let params = {
					num: 20,
					page: this.pageIndex
				}
				this.$api.myCheckinList(params).then(res => {
					var list = res.data.data.list
					that.isNoData = (list.length <= 0);
					// 获取活动列表
					that.newsList= that.newsList.concat(list)
					if (that.pageIndex == res.data.data.total) {
						this.status = 'nomore'
					} else {
						this.status = 'more'
					}
					uni.hideLoading()
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.ac {
		padding: 40rpx;
		.nav_wrap {
			background: #fde07b;
			position: fixed;
			right: 0;
			bottom: 80rpx;
			z-index: 10;
			color: #b6802a;
			font-size: 24rpx;
			border-top-left-radius: 18rpx;
			border-bottom-left-radius: 18rpx;
			.line {
				height: 1px;
				background: #e4b261;
			}
			.co1 {
				width: 70rpx;
				height: 43rpx;
			}
			.co2 {
				width: 35rpx;
				height: 35rpx;
			}
			.my_flex {
				flex-direction: column;
				padding: 16rpx 22rpx;
			}
		}
		.with_cover {
			background: #fff;
			border-radius: 20rpx;
			margin-bottom: 50rpx;
			.ac_cover {
				width: 100%;
				height: 350rpx;
				border-top-left-radius: 20rpx;
				border-top-right-radius: 20rpx;
			}
		}
		.info {
			justify-content: space-between;
			padding: 30rpx;
			position: relative;
			align-items: flex-start;
			.title {
				margin-bottom: 16rpx;
			}
			.time {
				font-size: 24rpx;
				color: #999;
			}
			.subIcon, .endIcon {
				background: #ff9e36;
				color: #fff;
				border-radius: 12rpx;
				padding: 13rpx 20rpx;
				min-width: 152rpx;
				text-align: center;
				margin-left: 20rpx;
			}
			.endIcon {
				background: #aeaeae;
			}
		}
		.no_cover {
			border-top: 1px dashed #d8dae0;
			.title {
				&::before {
					content: ' ';
					display: block;
					width: 5px;
					height: 5px;
					border-radius: 50%;
					background: #333;
					position: absolute;
					left: 0;
					top: 38rpx;
				}
			}
		}
	}
</style>
