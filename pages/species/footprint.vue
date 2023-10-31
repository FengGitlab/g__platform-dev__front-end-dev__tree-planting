<template>
	<view class="science_wrap">
		<view class="top-y">
		</view>
		<view class="list-box my_flex" v-for="(item,index) in pageList" :key="index" >
			<view class="li-left" v-show="index%2 == 0">
				<view class="li-tiem my_flex" >
					<view class="time">
						{{item.book.plant}}
					</view>
					<view class="t-xian">
					</view>
				</view>
				<view class="li-title">
					{{item.description}}
				</view>
				<view class="li-image">
					<image :src="item.thumb" mode=""></image>
				</view>
			</view>
			<view style="width: 50%;">	
			</view>
			<view class="li-right" v-show="index%2 == 1">
				<view class="li-tiem my_flex" >
					<view class="t-xian">
					</view>
					<view class="time">
						{{item.book.plant}}
					</view>
				</view>
				<view class="li-title">
					{{item.description}}
				</view>
				<view class="li-image">
					<image :src="item.thumb" mode=""></image>
				</view>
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
				isNoData: false,
				pageIndex: 1,
				contentText: {
					contentdown: '点击加载更多',
					contentrefresh: '加载中',
					contentnomore: '没有更多'
				},
				status: 'more'
			}
		},
		onLoad(e) {
			this.id = e.id
			this.getClockinList()
		},
		onReachBottom() {
			this.moreNews()
		},
		methods: {
			// 加载更多
			moreNews() {
				if (this.status == 'nomore') {
					return false
				}
				this.pageIndex++
				this.getClockinList()
			},
			getClockinList() {
				var that = this
				var params = {
					id:this.id,
					limit: 20,
					page: that.pageIndex
				}
				this.$api.getClockinList(params).then(res => {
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
		min-height: 100vh;
		padding-top: 30rpx;
		position: relative;
		.top-y{
			width: 20rpx;
			height: 20rpx;
			border-radius: 50%;
			margin: 0px auto;
			background-color: #f36855;
		}
		.list-box{
			width: 100%;
			justify-content: center;
			.li-tiem{
				.time{
					width: 250rpx;
					padding: 0px 30rpx;
					height: 50rpx;
					border-radius: 25rpx;
					background-color: #f36855;
					color: #fff;
					line-height: 50rpx;
				}
				.t-xian{
					width: 40rpx;
					height: 2rpx;
					background-color: #f36855;
				}
			}
			.li-left{
				width: calc(50% + 2rpx);
				padding: 30rpx 0px;
				border-right: 2rpx solid #f36855; 
				.li-tiem{
					justify-content: flex-end;
				}
				.li-title{
					margin: 30rpx 0px;
					text-align: right;
					font-size: 14px;
					color: #000;
					padding-right: 60rpx;
				}
				.li-image{
					text-align: right;
					padding-right: 60rpx;
					image{
						width: 250rpx;
						height: 250rpx;
					}
				}
			}
			.li-right{
				width: calc(50% + 2rpx);
				padding: 30rpx 0px;
				border-left: 2rpx solid #f36855; 
				.li-tiem{
					justify-content: flex-star;
				}
				.li-title{
					margin: 30rpx 0px;
					text-align: left;
					font-size: 14px;
					color: #000;
					padding-left: 60rpx;
				}
				.li-image{
					text-align: right;
					padding-left: 60rpx;
					image{
						width: 250rpx;
						height: 250rpx;
					}
				}
			}
		}
	}
</style>
