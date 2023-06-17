<template>
	<view class="content_wrap">
		<view class="title">{{article.title}}</view>
		<view class="my_flex info" v-if="type != 'jd'">
			<text class="time">时间：{{article.act_time}}</text>
		</view>
		<!-- 视频 -->
		<view class="detail_video" v-if="videoUrl">
			<video :src="videoUrl" :autoplay="true" controls object-fit="fill"></video>
		</view>
		<view class="content" v-html="newcontent">
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				article: null,
				newcontent: null,
				videoUrl: '',
				type:''
			};
		},
		onLoad(p) {
			this.type = p.type
			switch (p.type) {
				case 'hd':
					uni.setNavigationBarTitle({
						title: '尽责活动'
					})
					this.getActivityDetail(p.id)
					break;
				case 'jd':
				    uni.setNavigationBarTitle({
				    	title: '景点详情'
				    })
					this.getScenicDetail(p.id)
					break;
				case 'zy':
				    uni.setNavigationBarTitle({
				    	title: '古树'
				    })
					this.getScenicDetail(p.id)
					break;
				default:
					break;
			}
		},
		methods: {
			// 详情
			getActivityDetail(id) {
				uni.showLoading({
					title:'加载中'
				})
				var that = this
				this.$api.getActivityDetail({id}).then(res => {
					console.log('详情',res)
					that.article = res.data.data
					that.newcontent = that.article.introduce
					? that.article.introduce.replace(
						/\<img/gi,
						'<img style="max-width:100%;height:auto;margin:10px auto; " class="so-img" '
					  )
					: that.article.introduce;
					// if (that.article.thumb) {
					// 	that.videoUrl = that.article.thumb
					// }
					uni.hideLoading()
				})
			},
			//景点详情
			getScenicDetail(id) {
				uni.showLoading({
					title:'加载中'
				})
				var that = this
				this.$api.getScenicDetail({id}).then(res => {
					console.log('详情',res)
					that.article = res.data.data
					that.newcontent = that.article.introduce
					? that.article.introduce.replace(
						/\<img/gi,
						'<img style="max-width:100%;height:auto;margin:10px auto; " class="so-img" '
					  )
					: that.article.introduce;
					// if (that.article.thumb) {
					// 	that.videoUrl = that.article.thumb
					// }
					uni.hideLoading()
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content_wrap {
		padding: 40rpx;
		.detail_video {
			margin: 20rpx 0;
			video {
				width: 100%;
				height: 376rpx;
			}
		}
		.title {
			font-size: 32rpx;
			margin-bottom: 20rpx;
		}
		.info {
			font-size: 24rpx;
			color: #999;
		}
		.content {
			margin: 20rpx 0;
			color: #999;
			p {
				font-size: 28rpx;
				color: #999;
				text-align: justify;
				line-height: 58rpx;
				img {
					max-width: 100%;
					width: 100%;
					// height:  auto;
					margin: 20rpx auto;
				}
			}
		}
	}
</style>
