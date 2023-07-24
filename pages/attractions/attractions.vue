<template>
	<view class="ac">
		<view>
			<view class="my_flex nav" v-if="false">
				<view @click="tapClick(index,item)" v-for="(item,index) in allItem" :key="index"
					:class="[tabIndex == index ? 'active': '']">
					{{item.title}}
				</view>
			</view>
			<view class="in_litem my_flex" :style="{justifyContent:'space-between'}" v-for="(item,index) in newsList" :key="index" @click="subBtn(item.id)">
				<image :src="item.thumb?item.thumb:'https://oss.zhrct.com/hdres/tree/emptyimg.png'" mode="aspectFill"></image>
				<view class="in_info">
					<view class="title ov2">{{item.title}}</view>
				</view>
				<view class="in_but" @click.stop="$utils.setLocation(item)" >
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
				tabIndex:0,
				isNoData: false,
				typeId:'',
				allItem: [{
					id: 0,
					title: '全部'
				}],
				type:'',
				newsList: [],
			};
		},
		onLoad(e) {
			this.type = e.type
			if(e.type == '景点'){
				wx.setNavigationBarTitle({
					title:'绿美风光'
				})
			}
			if(e.type == '导航'){
				wx.setNavigationBarTitle({
					title:'红色游径'
				})
			}
			this.GetAreaTypeList()
			this.GetMapPoint()
		},
		onReachBottom() {
			this.moreNews()
		},
		methods: {
			subBtn(id) {
				uni.navigateTo({
					url: "/pages/h5/content?id=" + id
				})
			},
			// 切换子菜单
			tapClick(index, item) {
				this.newsList = []
				this.tabIndex = index
				this.typeId = item.id
				this.GetMapPoint()
			},
			// 加载更多
			moreNews() {
				if (this.status == 'nomore') {
					return false
				}
				this.pageIndex++
				this.myPublicList()
			},
			// 植树类别
			GetAreaTypeList() {
				var that = this
				that.$api.getTreeMapTypes().then(res => {
					if (res.data.code == 200) {
						this.allItem = this.allItem.concat(res.data.data)
					}
				})
			},
			// 获取点位
			GetMapPoint() {
				var that = this
				var params = {
					limit: 20,
					page: that.pageIndex,
					zone_id: 0,
					type_id: this.typeId,
				}
				this.$api.getTreeMapList(params).then(res => {
					var list = res.data.data.list
					// 获取活动列表
					that.newsList = that.newsList.concat(list)
					that.isNoData = (that.newsList.length <= 0);
					if (list.length <= 20) {
						this.status = 'nomore'
					} else {
						this.status = 'more'
					}
					uni.hideLoading()
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.ac {
		height: 100vh;
		padding-top: 20rpx;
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
				width: calc(100% - 350rpx);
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
