<template>
	<view class="content_wrap">
		<view class="title">{{article.title||'标题'}}</view>
		<view class="my_flex info" v-if="type != 'jd'">
			<text class="time">时间：{{article.inputtime||time}}</text>
		</view>
		<!-- 视频 -->
		<view class="detail_video" v-if="videoUrl">
			<video :src="videoUrl" :autoplay="true" controls object-fit="fill"></video>
		</view>
		<!-- <view class="content" v-html="newcontent">
		</view> -->
		
		<mp-html class="content" :content="newcontent" />
	</view>
</template>

<script>
	export default {
		data() {
			return {
				article: null,
				newcontent: null,
				videoUrl: '',
				time:''
			};
		},
		onLoad(p) {
			uni.setNavigationBarTitle({
				title: p.title
			})
			this.myPublicDetail(p.type, p.id)
			this.time = this.$utils.getTime('day')+' '+this.$utils.getTime('minute')
		},
		methods: {
			// 详情
			myPublicDetail(type, id) {
				uni.showLoading({
					title: '加载中'
				})
				var that = this
				this.$api.myPublicDetail(type, {
					id
				}).then(res => {
					console.log('详情', res)
					that.article = res.data.data
					// var Zz = /(<img\s+.*?style=")(.*?)(".*?>)/g
					// var newHtml = ''
					// if (Zz.test(that.article.content)) {
					// 	newHtml = that.article.content.replace(/(<img\s+.*?style=")(.*?)(".*?>)/g, function(
					// 		match,
					// 		p1, p2, p3) {
					// 		var newStyle = 'width:100%;height:auto;display:block;margin: 10rpx auto;';
					// 		return p1 + newStyle + p3;
					// 	});
					// } else {
					// 	newHtml = that.article.content ?
					// 		that.article.content.replace(
					// 			/\<img/gi,
					// 			'<img style="width:100%;height:auto;margin:10px auto;display:block; " class="so-img" '
					// 		) :
					// 		that.article.content;
					// }
					// that.newcontent = that.article.content ? newHtml : that.article.content;
					that.newcontent = that.newcontent = that.$utils.setImgAndText(that.article.content);
					// if (that.article.thumb) {
					// 	that.videoUrl = that.article.thumb
					// }
					uni.hideLoading()
				})
			},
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
			font-size: 36rpx;
			margin-bottom: 20rpx;
		}

		.info {
			font-size: 24rpx;
			color: #999;
		}

		.content {
			text-indent: 2em;
			color: #333333;
			padding: 10rpx 30rpx;
			line-height: 2em;
			font-size: 36rpx;
			text-align: justify;
			text-justify: distribute-all-lines;
			text-justify: inter-ideograph;
		}
	}
</style>
