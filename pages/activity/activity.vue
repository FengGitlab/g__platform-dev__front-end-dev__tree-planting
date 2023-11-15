<template>
	<view class="ac">
		<!-- <view class="nav_wrap">
			<view class="my_flex" @click="gotoJd">
				<image src="https://oss.zhrct.com/hdres/treeac_jdjs.png" class="co1"></image>
				基地介绍
			</view>
			<view class="line"></view>
			<view class="my_flex" @click="gotoMy">
				<image src="https://oss.zhrct.com/hdres/treeac_my.png" class="co2"></image>
				我的报名
			</view>
		</view> -->
		<view class="my_flex nav">
			<view @click="tapClick(index,item)" v-for="(item,index) in allItem" :key="index"
				:class="[tabIndex == index ? 'active': '']">
				{{item.title}}
			</view>
		</view>
		<view class="list_box" v-if="tabIndex == 0">
			<view class="with_cover" v-if="newsList[0]">
				<image :src="newsList[0].thumb?newsList[0].thumb:'https://oss.zhrct.com/hdres/tree/mr.jpg'"
					mode="aspectFill" class="ac_cover" @click="subBtn(newsList[0].id)"></image>
				<view class="my_flex info" @click="subBtn(newsList[0].id)">
					<view>
						<view class="title">{{newsList[0].title}}</view>
						<view class="my_flex">
							<image src="https://oss.zhrct.com/hdres/tree/time_icon.png" mode="" class="timeIcon">
							</image>
							<text class="time">{{newsList[0].act_time}}</text>
						</view>
					</view>
					<view class="endIcon" v-if="newsList[0].sign_state == 0">未开始</view>
					<view class="subIcon" v-if="newsList[0].sign_state == 1&&newsList[0].is_show_btn == 1" @click.stop="gotoApl(newsList[0].id)">我要报名
					</view>
					<view class="subIcon" v-if="newsList[0].is_show_btn == 0">查看信息</view>
					<view class="endIcon" v-if="newsList[0].sign_state == 2">活动结束</view>
				</view>
			</view>
			<view>
				<view v-for="(item,index) in newsList" :key="index">
					<view class="no_cover" v-if="index > 0" @click="subBtn(item.id)">
						<view class="my_flex info">
							<view>
								<view class="title">{{item.title}}</view>
								<view class="my_flex">
									<image src="https://oss.zhrct.com/hdres/tree/time_icon.png" mode=""
										class="timeIcon"></image>
									<text class="time">{{item.act_time}}</text>
								</view>
							</view>
							<view class="endIcon" v-if="item.sign_state == 0">未开始</view>
							<view class="subIcon" v-if="item.sign_state == 1&&item.is_show_btn == 1" @click.stop="gotoApl(item.id)">我要报名</view>
							<view class="subIcon" v-if="item.is_show_btn == 0">查看信息</view>
							<view class="endIcon" v-if="item.sign_state == 2">活动结束</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view v-else>
			<view class="in_litem my_flex" v-for="(item,index) in newsList" :key="index" @click="subBtn(item.id)">
				<image :src="item.thumb?item.thumb:'https://oss.zhrct.com/hdres/tree/mr.jpg'" mode="aspectFill"></image>
				<view class="in_info">
					<view class="title ov2">{{item.title}}</view>
					<view class="time">{{item.start_time}}</view>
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
				status: 'more',
				contentText: {
					contentdown: '点击加载更多',
					contentrefresh: '加载中',
					contentnomore: '没有更多'
				},
				allItem: [{
						id: 0,
						title: '活动报名'
					},
					{
						id: 1,
						title: '动态资讯'
					}
				],
				typeId: 0,
				tabIndex: 0,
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
					url: "/pages/h5/details?id=" + id
				})
			},
			gotoApl(id) {
				uni.navigateTo({
					url: "/pages/activity/application/application?id=" + id
				})
			},
			gotoJd() {
				uni.navigateTo({
					url: "/pages/map/map"
				})
			},
			gotoMy() {
				uni.navigateTo({
					url: "/pages/activity/my/my"
				})
			},
			// 加载更多
			moreNews() {
				if (this.status == 'nomore') {
					return false
				}
				this.pageIndex++
				this.getActivityList()
			},
			// 切换子菜单
			tapClick(index, item) {
				this.newsList = []
				this.tabIndex = index
				this.typeId = item.id
				this.getActivityList()
			},
			// 活动列表
			getActivityList() {
				uni.showLoading({
					title: '加载中'
				});
				var that = this
				let params = {
					limit: 20,
					page: this.pageIndex,
					type: this.typeId
				}
				this.$api.getActivityList(params).then(res => {
					var list = res.data.data.list
					// 获取活动列表
					that.newsList = that.newsList.concat(list)
					that.isNoData = (that.newsList.length <= 0);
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
	.ac {
		.list_box{
			padding: 0px 40rpx;
		}

		.nav {
			justify-content: space-between;
			margin-bottom: 30rpx;
			padding: 0px 150rpx;
		}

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
		
		.in_litem {
			width: 670rpx;
			background: #fff;
			padding: 20rpx;
			align-items: center;
			margin: 0px auto;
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
		
			.in_info {
				min-width: calc(100% - 230rpx);
				height: 100%;
			}
		}

		.with_cover {
			background: #fff;
			border-radius: 20rpx;
			margin-bottom: 50rpx;
			box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.1);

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

			.subIcon,
			.endIcon {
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
