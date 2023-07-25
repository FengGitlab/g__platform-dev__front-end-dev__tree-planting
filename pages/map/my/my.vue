<template>
	<view class="ac_my">
		<auth @finsh="handleOk" />
		<view class="with_cover" v-for="(item,index) in bmList" :key="index">
			<image :src="item.img" mode="aspectFill" class="ac_cover" @click="subBtn(item.id)"></image>
			<view class="my_flex info" @click="subBtn(item.id)">
				<view style="width: 100%;">
					<view class="title">{{item.description}}</view>
					<view class="my_flex" style="justify-content: space-between;">
						<view class="my_flex">
							<image src="https://oss.zhrct.com/hdres/tree/hui_icon.png" mode="" class="timeIcon"></image>
							<text class="time">{{item.scneic_title}}</text>
						</view>
						<text class="time">{{item.inputtime}}</text>
					</view>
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
	import tkiQrcode from "../../../components/tki-qrcode/tki-qrcode.vue"
	import auth from '../../../components/auth/auth.vue'
	export default {
		data() {
			return {
				bmList: [],
				isNoData: false,
				pageIndex: 1,
				showCode: false,
				status: 'more',
				contentText: {
					contentdown: '点击加载更多',
					contentrefresh: '加载中',
					contentnomore: '没有更多'
				},
				hxList: [],
				mode: 'round',
				current: 1,
				dotsStyles: {
					bottom: "1",
					backgroundColor: "#fff",
					border: "#fff",
					selectedBackgroundColor: "#fff",
					selectedBorder: "#ccc"
				},
				codeVal: '895',
				onval: true,
				size: 480,
				loadMake: true,
				showLoading: true,
				timer: null,
			};
		},
		components: {
			tkiQrcode,
			auth
		},
		onLoad() {
			this.GetMyBookRecord()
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
				this.GetMyBookRecord()
			},
			handleOk(e) {
				this.GetMyBookRecord()
			},
			// 我的列表
			GetMyBookRecord() {
				var that = this
				let params = {
					limit: 20,
					page: that.pageIndex
				}
				uni.showLoading({
					title: '加载中'
				})
				this.$api.myCheckinList(params).then(res => {
					console.log('我的报名', res);
					var list = res.data.data.list
					// 获取活动列表
					that.bmList = that.bmList.concat(list)
					that.isNoData = (that.bmList.length <= 0);
					if (that.pageIndex >= res.data.data.total) {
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
	.ac_my {
		padding: 40rpx;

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
		}
	}
</style>
