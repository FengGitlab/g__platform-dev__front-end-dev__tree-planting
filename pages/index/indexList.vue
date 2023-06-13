<template>
	<view>
		<view class="in_litem my_flex" v-for="(item,index) in newsList" :key="index" @click="goDetails(item)">
			<image :src="item.thumb" mode="aspectFill"></image>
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
			data() {
				return {
					status: 'loading',
					contentText: {
						contentdown: '查看更多',
						contentrefresh: '加载中',
						contentnomore: '没有更多'
					},
					pageIndex: 1,
					isNoData: false,
					newsList: []
				}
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
					var that = this
					let params = {
						id: 0,
						num: 20,
						page: that.pageIndex
					}
					that.$api.getContentList(params).then(res =>{
						var list = res.data.lists.data
						that.isNoData = (list.length <= 0);
						// 获取活动列表
						that.newsList= that.newsList.concat(list)
						if (!res.data.lists.next_page_url) {
							this.status = 'nomore'
						} else {
							this.status = 'more'
						}
					})
				},
				goDetails(item) {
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
			}
		}
	</script>
</script>

<style lang="scss" scoped>
	.in_litem {
		background: #fff;
		padding: 20rpx;
		align-items: flex-start;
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