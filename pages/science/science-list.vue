<template>
	<view>
		<view class="sc_litem my_flex" v-for="(item,index) in newsList" :key="index" @click="goDetail(item)">
			<image :src="item.thumb?item.thumb:'https://oss.zhrct.com/hdres/tree/emptyimg.png'" mode="aspectFill"></image>
			<view>
				<view class="title ov2">{{item.title}}</view>
				<view class="time">{{item.createdtime}}</view>
			</view>
		</view>
		<view class="empty_wrap" v-if="isNoData">
			<image style="width: 500rpx;" src="https://oss.zhrct.com/hdres/tree/emptyimg.png" mode="widthFix"></image>
		</view>
		<uni-load-more :status="status" :content-text="contentText" />
	</view>
</template>

<script>
	export default {
		props: {
			typeid: {
				type: [Number, String],
				default: ''
			}
		},
		data() {
			return {
				status: 'more',
				contentText: {
					contentdown: '查看更多',
					contentrefresh: '加载中',
					contentnomore: '没有更多'
				},
				isNoData: false,
				newsList: [],
				pageIndex: 1,
			}
		},
		onLoad() {

		},
		methods: {
			// 加载更多
			moreNews() {
				if (this.status == 'nomore') {
					return false
				}
				this.pageIndex++
				this.getList()
			},
			// 获取列表
			getList() {
				this.isNoData = false;
				var that = this
				uni.showLoading({
					title: '加载中'
				});
				let params ={
					id: that.typeid,
					limit: 20,
					page: that.pageIndex
				}
				that.$api.getContentList(params).then(res =>{
					console.log('列表',res)
					var list = res.data.lists.data
					// 获取活动列表
					that.newsList= that.newsList.concat(list)
					that.isNoData = (that.newsList.length <= 0);
					if (!res.data.lists.next_page_url) {
						this.status = 'nomore'
					} else {
						this.status = 'more'
					}
					uni.hideLoading()
				})
			},
			// 文章详情
			goDetail(item) {
				if (item.outlink) {
					uni.navigateTo({
						url: "/pages/h5/h5?link=" + item.outlink
					})
				} else {
					uni.navigateTo({
						url: "/pages/science/content/content?id=" + item.id
					})
				}
			}
		},
		onReachBottom() {
			// this.moreNews()
		}
	}
	</script>
</script>

<style lang="scss" scoped>
	.sc_litem {
		background: #fff;
		padding: 20rpx;
		align-items: flex-start;
		margin: 40rpx;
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
	}
</style>