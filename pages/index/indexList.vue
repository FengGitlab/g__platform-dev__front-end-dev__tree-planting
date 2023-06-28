<template>
	<view>
		<view class="in_litem my_flex" v-for="(item,index) in newsList" :key="index" @click="goDetails(item)">
			<image :src="item.thumb?item.thumb:'https://oss.zhrct.com/hdres/tree/emptyimg.png'" mode="aspectFill"></image>
			<view>
				<view class="title ov2">{{item.title}}</view>
				<view class="time">{{type == 'jd'?item.description:item.act_time}}</view>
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
			props:['type'],
			methods: {
				// 加载更多
				moreNews() {
					if (this.status == 'nomore') {
						return false
					}
					this.pageIndex++
					switch (this.type) {
						case 'hd':
							this.getHdList()
							break;
						case 'jd':
							this.getJdList()
							break;
						case 'zy':
							this.getZyList()
							break;
						case 'btdz':
							this.getBtdzList()
							break;
						default:
							break;
					}
				},
				// 获取活动列表
				getHdList() {
					var that = this
					let params = {
						limit: 3,
						page: that.pageIndex
					}
					that.$api.getActivityList(params).then(res =>{
						var list = res.data.data.list
						// 获取活动列表
						that.newsList= that.newsList.concat(list)
						that.isNoData = (that.newsList.length <= 0);
						if (that.pageIndex >= res.data.data.total) {
							this.status = 'nomore'
						} else {
							this.status = 'more'
						}
					})
				},
				// 获取景点列表
				getJdList() {
					var that = this
					let params = {
						limit: 3,
						page: that.pageIndex
					}
					that.$api.getScenicList(params).then(res =>{
						var list = res.data.data.list
						// 获取活动列表
						that.newsList= that.newsList.concat(list)
						that.isNoData = (that.newsList.length <= 0);
						if (that.pageIndex >= res.data.data.total) {
							this.status = 'nomore'
						} else {
							this.status = 'more'
						}
					})
				},
				// 获取资源列表
				getZyList() {
					var that = this
					let params = {
						limit: 3,
						page: that.pageIndex
					}
					that.$api.myPublicList('famous_tree',params).then(res =>{
						var list = res.data.data.list
						// 获取活动列表
						that.newsList= that.newsList.concat(list)
						that.isNoData = (that.newsList.length <= 0);
						if (that.pageIndex >= res.data.data.total) {
							this.status = 'nomore'
						} else {
							this.status = 'more'
						}
					})
				},
				// 获取百团大战列表
				getBtdzList(){
					var that = this
					let params = {
						limit: 20,
						page: that.pageIndex,
						catid: '38'
					}
					that.$api.myPublicList('baituandazhan',params).then(res =>{
						var list = res.data.data.list
						// 获取活动列表
						that.newsList= that.newsList.concat(list)
						that.isNoData = (that.newsList.length <= 0);
						if (that.pageIndex >= res.data.data.total) {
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
						switch (this.type) {
							case 'hd':
								uni.navigateTo({
									url: "/pages/science/content/content?id=" + item.id + "&type=" + this.type
								})
								break;
							case 'jd':
								uni.navigateTo({
									url: "/pages/attractions/content/content?id=" + item.id
								})
								break;
							case 'zy':
								if (item.link) {
									uni.navigateTo({
										url: '/pages/h5/h5?link=' + item.link
									})
								} else {
									uni.navigateTo({
										url: '/pages/public/content/content?type=famous_tree&id=' + item.id + '&title='+item.title
									})
								}
								break;
							case 'btdz':
								if (item.link) {
									uni.navigateTo({
										url: '/pages/h5/h5?link=' + item.link
									})
								} else {
									uni.navigateTo({
										url: '/pages/public/content/content?type=famous_tree&id=' + item.id + '&title='+item.title
									})
								}
								break;
							default:
								break;
						}
						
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