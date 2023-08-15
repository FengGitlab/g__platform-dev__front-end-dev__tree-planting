<template>
	<view class="science_wrap">
		<view class="in_litem my_flex" v-for="(item,index) in pageList" :key="index" @click="subBtn(item)">
			<image :src="item.thumb" mode="aspectFill"></image>
			<view class="in_info">
				<view class="title ov2">{{item.title}}</view>
				<view class="time">{{item.inputtime}}</view>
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
				tabIndex: 0,
				pageList: [], //列表子组件集合
				channel: [],
				isNoData: false,
				pageIndex: 1,
				type: 'clockin_activity',
				typeId: 0,
				title: '',
				catid:'',
				allItem: [{
					id: 0,
					name: '全部'
				}],
				contentText: {
					contentdown: '点击加载更多',
					contentrefresh: '加载中',
					contentnomore: '没有更多'
				},
				status: 'more'
			}
		},
		onLoad(e) {
			this.myClockinEnrollList()
		},
		onReachBottom() {
			this.moreNews()
		},
		methods: {
			subBtn(item) {
				uni.navigateTo({
					url: "/pages/species/clock?id="+item.id
				})
			},
			// 切换子菜单
			tapClick(index, item) {
				this.pageList = []
				this.tabIndex = index
				this.typeId = item.id
				this.myPublicList()
			},
			// 加载更多
			moreNews() {
				if (this.status == 'nomore') {
					return false
				}
				this.pageIndex++
				this.myPublicList()
			},
			myClockinEnrollList() {
				var that = this
				var params = {
					limit: 20,
					page: that.pageIndex
				}
				this.$api.myClockinEnrollList(params).then(res => {
					console.log('eeeeee', res);
					var list = res.data.data.list
					// 获取活动列表
					that.pageList = that.pageList.concat(list)
					that.isNoData = (that.pageList.length <= 0);
					if (list.length < 20) {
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
	.science_wrap {
		height: 100vh;
		.nav {
			justify-content: space-between;
			margin-bottom: 30rpx;
		}

		.in_litem {
			width: 670rpx;
			background: #fff;
			padding: 20rpx;
			align-items: center;
			margin: 0px auto;
			margin-bottom: 20rpx;
			border-radius: 12rpx;
			box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.1);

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

			.in_info {
				min-width: calc(100% - 230rpx);
				height: 100%;
			}
		}
	}
</style>
