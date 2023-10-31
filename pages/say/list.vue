<template>
	<view class="science_wrap">
		<view class="my_flex nav_top">
			<view @click="tapClick(index,item)" v-for="(item,index) in allItem" :key="index"
				:class="[tabIndex == index ? 'active type': 'type']">
				{{item.title}}
			</view>
		</view>
		<view class="in_litem my_flex" v-for="(item,index) in pageList" :key="index">
			<image :src="item.thumb" mode="aspectFill"></image>
			<view class="in_info">
				<view class="in_box">
					<view class="in_icon">
						<image src="https://oss.zhrct.com/hdres/tree/djs_dw.png" mode="aspectFill"></image>
					</view>
					<view class="in_text">
						{{item.address||''}}
					</view>
				</view>
				<view class="in_box">
					<view class="in_icon">
						<image src="https://oss.zhrct.com/hdres/tree/djs_rq.png" mode="aspectFill"></image>
					</view>
					<view class="in_text">
						{{item.inputtime||''}}
					</view>
				</view>
				<view class="in_box" v-if="item.show">
					<view class="in_icon">
						<image src="https://oss.zhrct.com/hdres/tree/djs_mz.png" mode="aspectFill"></image>
					</view>
					<view class="in_text">
						{{item.name||''}}
					</view>
				</view>
				<view class="in_box" v-if="item.show">
					<view class="in_icon">
						<image src="https://oss.zhrct.com/hdres/tree/djs_dh.png" mode="aspectFill"></image>
					</view>
					<view class="in_text">
						{{item.phone||''}}
					</view>
				</view>
				<view class="in_box" v-if="item.show">
					<view class="in_icon">
						<image src="https://oss.zhrct.com/hdres/tree/djs_ms.png" mode="aspectFill"></image>
					</view>
					<view class="in_text">
						{{item.description||'暂无'}}
					</view>
				</view>
			</view>
			<view class="in_but" @click="setShow(item)">
				{{item.show?'∧ 收起':'∨ 展开'}}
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
				type: 'dajiashuo',
				typeId: 0,
				title: '',
				catid:'',
				allItem: [{
					id: 0,
					title: '点赞',
				},{
					id: 1,
					title: '曝光',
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
			if (e.type) {
				this.tabIndex = e.type
				this.typeId = e.type
			}
			this.myPublicList()
		},
		onReachBottom() {
			this.moreNews()
		},
		methods: {
			// 切换子菜单
			tapClick(index, item) {
				this.pageList = []
				this.tabIndex = index
				this.typeId = item.id
				this.myPublicList()
			},
			setShow(item){
				item.show = !item.show
			},
			// 加载更多
			moreNews() {
				if (this.status == 'nomore') {
					return false
				}
				this.pageIndex++
				this.myPublicList()
			},
			myPublicList() {
				var that = this
				var params =  {
						limit: 20,
						page: that.pageIndex,
						type: this.typeId
					}
				this.$api.myPublicList(that.type, params).then(res => {
					console.log('eeeeee', res);
					var list = res.data.data.list
					list.forEach(item=>{
						item.show = false
					})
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
		.nav_top {
			justify-content: space-between;
			margin-bottom: 30rpx;
			.active {
				color: #24aa56;
			}
			.type{
				width: 50%;
				text-align: center;
			}
		}

		.in_litem {
			width: 670rpx;
			background: #fff;
			padding: 20rpx;
			padding-bottom: 60rpx;
			align-items: flex-start;
			margin: 0px auto;
			margin-bottom: 20rpx;
			position: relative;
			border-radius: 12rpx;
			box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.1);

			image {
				width: 210rpx;
				height: 140rpx;
				object-fit: cover;
				margin-right: 20rpx;
				border-radius: 10rpx;
			}

			.in_info {
				width: calc(100% - 230rpx);
				height: 100%;
				.in_box{
					width: 100%;
					display: flex;
					align-items: flex-start;
					margin-bottom: 20rpx;
					.in_icon{
						width: 47rpx;
						height: 47rpx;
						margin-right: 20rpx;
						image{
							width: 47rpx;
							height: 47rpx;
						}
					}
					.in_text{
						padding-top: 5rpx;
						line-height: 1.5em;
					}
				}
			}
			.in_but{
				position: absolute;
				width: 120rpx;
				height: 50rpx;
				border: 1px solid #24aa56;
				border-radius: 10rpx;
				color: #24aa56;
				text-align: center;
				line-height: 50rpx;
				right: 20rpx;
				bottom: 10rpx;
			}
		}
		.show_in{
			background: #d8d8d8;
		}
	}
</style>
