<template>
	<view class="content_wrap">
		<view class="c_top">
			<view v-html='topHtml'>
			</view>
			<view class="t_info">
				<view class="t_info_text">
					<view class="t_name">
						{{article.title||'植树基地名称'}}
					</view>
					<view class="t_address">
						{{article.address||'植树基地地址'}}
					</view>
				</view>
				<view class="t_info_but" @click="$utils.setLocation(article)">
					导航
				</view>
			</view>
		</view>
		<view class="c_box">
			<web-view src=""></web-view>
			<!-- <view class="c_in" v-html="newcontent">
			</view> -->
			<mp-html class="c_in" :content="newcontent" />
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
				topHtml: '',
				type: ''
			};
		},
		onLoad(p) {
			this.GetPointInfo(p.id)
		},
		methods: {
			//植树基地详情
			GetPointInfo(id) {
				uni.showLoading({
					title: '加载中'
				})
				var that = this
				this.$api.getTreeMapDetail({
					id
				}).then(res => {
					console.log('详情', res)
					that.article = res.data.data
					that.topHtml =
						'<img class="so-img" style="max-width:100%;height:auto;margin:0px auto; " src="' + that
						.article.img + '" alt="" />'
					// var Zz = /(<img\s+.*?style=")(.*?)(".*?>)/g
					// var newHtml = ''
					// if (Zz.test(that.article.introduce)) {
					// 	newHtml = that.article.introduce.replace(/(<img\s+.*?style=")(.*?)(".*?>)/g, function(
					// 		match,
					// 		p1, p2, p3) {
					// 		var newStyle = 'width:100%;height:auto;display:block;margin: 10rpx auto;';
					// 		return p1 + newStyle + p3;
					// 	});
					// } else {
					// 	newHtml = that.article.introduce ?
					// 		that.article.introduce.replace(
					// 			/\<img/gi,
					// 			'<img style="width:100%;height:auto;margin:10rpx auto;display:block; " class="so-img" '
					// 		) :
					// 		that.article.introduce;
					// }
					// that.newcontent = that.article.introduce;
					that.newcontent = that.$utils.setImgAndText(that.article.introduce);
					uni.hideLoading()
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.so-img {
		display: block;
		width: 100% !important;
		height: auto !important;
	}

	.content_wrap {
		.c_top {
			width: 750rpx;
			margin-bottom: 30rpx;
			background-color: #fff;

			.t_image {
				width: 750rpx;
				height: auto;
			}

			.t_info {
				padding: 20rpx 30rpx;
				display: flex;
				align-items: flex-end;
				justify-content: space-between;

				.t_info_text {
					.t_name {
						font-size: 36rpx;
						font-weight: bold;
					}

					.t_address {
						margin-top: 15rpx;
						color: #7a7a7a;
					}
				}

				.t_info_but {
					width: 150rpx;
					height: 50rpx;
					color: #fff;
					background-color: #1e8fef;
					text-align: center;
					line-height: 50rpx;
					border-radius: 10rpx;
				}
			}
		}

		.c_box {
			width: 750rpx;
			overflow: auto;
			padding: 50rpx 60rpx;
		}

		.c_in {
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
