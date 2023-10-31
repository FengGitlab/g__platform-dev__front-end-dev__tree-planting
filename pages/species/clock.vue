<template>
	<view class="science_wrap">
		<view class="prompt_text">
			<view class="p_title">
				-{{clockInfo.title||''}}-
			</view>
			<view class="p_text">
				{{clockInfo.description||''}}
			</view>
		</view>
		<view class="li-box">
			<image src="https://oss.zhrct.com/hdres/tree/c_but.png" class="clock_book" @click="goSpecies('neck')"
				mode="aspectFill"></image>
			<view class="title">
				-我的认种认养-
			</view>
			<view class="in_litem my_flex" v-for="(item,index) in pageList" :key="index">
				<view class="in_info">
					{{item.plant}}
				</view>
				<view class="in_but my_flex">
					<view :class="item.is_today_clockin==0?'b_clock':'b_clock b_dk' " @click="goSpecies('clock',item)">
						{{item.is_today_clockin==0?'打卡':'已打卡'}}
					</view>
					<view class="b_course" @click="goFoot(item.id)">
						历程
					</view>
				</view>
			</view>
			<view class="empty_wrap" v-if="isNoData">
				<image style="width: 500rpx;" src="https://oss.zhrct.com/hdres/tree/emptyimg.png" mode="widthFix">
				</image>
			</view>
			<uni-load-more :status="status" :content-text="contentText" />
		</view>

	</view>
</template>

<script>
	import store from '@/store/index.js'
	export default {
		data() {
			return {
				id: '',
				thumb: '',
				day: '',
				avatarUrl: 'https://oss.zhrct.com/hdres/tree/tp.jpg',
				clockInfo: {},
				pageIndex: 1,
				pageList: [],
				butText: '打卡',
				status: 'nomore',
				isNoData: false,
				contentText: {
					contentdown: '下拉加载更多',
					contentrefresh: '加载中',
					contentnomore: '没有更多'
				},
			}
		},
		onLoad() {
			
		},
		onShow() {
			this.getDetail()
			this.myClockinEnrollList(0)
		},
		onReachBottom() {
			this.moreNews()
		},
		methods: {
			onChooseAvatar() {
				var that = this
				wx.chooseMedia({
					count: 1,
					mediaType: ['image'],
					sourceType: ['album', 'camera'],
					success(res) {
						that.avatarUrl = res.tempFiles[0].tempFilePath
						uni.uploadFile({
							url: 'https://zhtree.zhrct.com/api/upload/upload',
							filePath: res.tempFiles[0].tempFilePath,
							name: 'file',
							header: {
								"Content-Type": "multipart/form-data",
								"Authorization": 'Bearer ' + wx.getStorageSync('access_token')
							},
							success(res) {
								let data = JSON.parse(res.data)
								that.thumb = data.data
							}
						});
					}
				})
			},
			getDetail() {
				this.$api.getDetail({
					id: 1
				}).then(res => {
					this.clockInfo = res.data.data
				})
			},
			myClockinEnrollList() {
				var that = this
				var params = {
					limit: 3,
					page: that.pageIndex
				}
				this.$api.myClockinEnrollList(params).then(res => {
					console.log('eeeeee', res);
					var list = res.data.data.list
					// 获取活动列表
					that.pageList = that.pageList.concat(list)
					that.isNoData = (that.pageList.length <= 0);
					if (list.length < 3) {
						this.status = 'nomore'
					} else {
						this.status = 'more'
					}
					uni.hideLoading()
				})
			},
			// 加载更多
			moreNews() {
				if (this.status == 'nomore') {
					return false
				}
				this.pageIndex++
				this.myClockinEnrollList()
			},
			goSpecies(type, info) {
				if (type == 'clock') {
					if (info.is_today_clockin == 0) {
						store.commit('setEnrollInfo', info)
						uni.navigateTo({
							url: "/pages/species/species?type=" + type + '&id=' + info.id
						})
					}else{
						uni.showToast({
							title: '今日已打卡',
							icon: "none"
						})
					}

				} else {
					uni.navigateTo({
						url: "/pages/species/species?type=" + type
					})
				}

			},
			goFoot(id) {
				uni.navigateTo({
					url: "/pages/species/footprint?id=" + id
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.science_wrap {
		height: 100vh;
		background-color: rgba(239, 239, 239, 1);
		padding: 30rpx 0rpx;

		.prompt_text {
			padding: 0px 50rpx 30rpx;
			font-size: 32rpx;

			.p_title {
				text-align: center;
				margin-bottom: 20rpx;
				font-size: 32rpx;
				font-weight: bold;
			}
			.p_text{
				line-height: 2em;
			}
		}

		.li-box {
			min-height: 80vh;
			padding: 80rpx 50rpx 20rpx;
			background-color: #fff;
		}

		.clock_book {
			width: 650rpx;
			height: 142rpx;
			margin: 30rpx auto;
			display: block;
			margin-bottom: 50rpx;
		}

		.title {
			text-align: center;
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
			box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.1);
			justify-content: space-between;

			.in_info {
				max-width: calc(100% - 330rpx);
				height: 100%;
			}

			.in_but {
				.b_clock {
					background-color: #f99331;
					color: #fff;
					padding: 10rpx 30rpx;
					text-align: center;
					margin-right: 20rpx;
					border-radius: 10rpx;
					width: 150rpx;
				}

				.b_dk {
					background-color: #fff;
					color: #f99331;
					border: 1px solid #f99331;
				}

				.b_course {
					padding: 10rpx 30rpx;
					text-align: center;
					background-color: #9c9c9c;
					color: #fff;
					border-radius: 10rpx;
					width: 150rpx;
				}
			}
		}
	}
</style>
