<template>
	<view class="ac">
		<view>
			<view class="in_litem my_flex" :style="{justifyContent: type == '导航'?'space-between':''}" v-for="(item,index) in newsList" :key="index" @click="subBtn(item.id)">
				<image :src="item.thumb?item.thumb:'https://oss.zhrct.com/hdres/tree/emptyimg.png'" mode="aspectFill"></image>
				<view class="in_info">
					<view class="title ov2">{{item.title}}</view>
					<view class="time">{{item.address}}</view>
				</view>
				<view v-if="type == '导航'" class="in_but" @click.stop="$utils.setLocation(item)" >
					导航
				</view>
			</view>
			<view class="empty_wrap" v-if="isNoData">
				<image style="width: 500rpx;" src="https://oss.zhrct.com/hdres/tree/emptyimg.png" mode="widthFix"></image>
			</view>
			<uni-load-more :status="status" :content-text="contentText" />
		</view>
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
				type:'',
				newsList: []
			};
		},
		onLoad(e) {
			this.type = e.type
			if(e.type == '景点'){
				wx.setNavigationBarTitle({
					title:'景点介绍'
				})
			}
			if(e.type == '导航'){
				wx.setNavigationBarTitle({
					title:'场地导航'
				})
			}
			this.getActivityList()
		},
		methods: {
			subBtn(id) {
				uni.navigateTo({
					url: "/pages/attractions/content/content?id=" + id
				})
			},
			// 活动列表
			getActivityList() {
				uni.showLoading({
					title: '加载中'
				});
				var that = this
				let params = {
					limit: 20,
					page: this.pageIndex
				}
				this.$api.getScenicList(params).then(res => {
					var list = res.data.data.list
					that.isNoData = (list.length <= 0);
					this.pageIndex++
					// 获取活动列表
					that.newsList= that.newsList.concat(list)
					if (that.pageIndex >= res.data.data.total) {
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
		.in_litem {
			background: #fff;
			padding: 20rpx;
			align-items: center;
			margin-bottom: 20rpx;
			border-radius: 12rpx;
			image {
				min-width: 210rpx;
				width: 210rpx;
				height: 140rpx;
				object-fit: cover;
				margin-right: 20rpx;
			}
			.title {
				margin-bottom: 16rpx;
			}
			.time {
				font-size: 24rpx;
				color: #999;
			}
			.in_info{
				min-width: calc(100% - 350rpx);
				height: 100%;
			}
			.in_but{
				width: 100rpx;
				height: 100rpx;
				font-size: 28rpx;
				text-align: center;
				line-height: 100rpx;
				border-radius: 50%;
				background-color: #27ba07;
				color: #fff;
			}
		}
	}
</style>
