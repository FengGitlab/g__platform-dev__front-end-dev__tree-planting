<template>
	<view class="content_wrap">
		<view class="title">{{article.title}}</view>
		<view class="my_flex info">
			<text style="margin-right: 18rpx;">来源：{{article.source}}</text>
			<text class="time">时间：{{article.createdtime}}</text>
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
				videoUrl: ''
			};
		},
		onLoad(p) {
			if (p.id) {
				this.getContent(p.id)
			} 
		},
		methods: {
			// 详情
			getContent(id) {
				uni.showLoading({
					title:'加载中'
				})
				var that = this
				this.$api.getContent({id}).then(res => {
					console.log('详情',res)
					that.article = res.data.data
					that.newcontent = that.article.content
					? that.article.content.replace(
						/\<img/gi,
						'<img style="max-width:100%;height:auto;margin:10px auto; " class="so-img" '
					  )
					: that.article.content;
					if (that.article.playauth) {
						that.videoUrl = that.article.playauth.PlayInfoList.PlayInfo[0].PlayURL
					}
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
