<template>
	<view class="content_wrap">
		<view class="c_top">
			<view v-html='topHtml'>
			</view>
			<view class="t_info">
				<view class="t_info_text">
					<view class="t_name">
						{{article.title}}
					</view>
					<view class="t_address">
						{{article.address}}
					</view>
				</view>
				<view class="t_info_but" @click="$utils.setLocation(article)">
					导航
				</view>
			</view>
		</view>
		<view class="c_box">
			<view class="c-de">
				{{article.description}}
			</view>
			<view class="c_in" v-html="newcontent">
			</view>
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
				topHtml:'',
				type: ''
			};
		},
		onLoad(p) {
			this.getScenicDetail(p.id)
		},
		methods: {
			//景点详情
			getScenicDetail(id) {
				uni.showLoading({
					title: '加载中'
				})
				var that = this
				this.$api.getScenicDetail({
					id
				}).then(res => {
					console.log('详情', res)
					that.article = res.data.data
					that.topHtml = '<img class="so-img" style="max-width:100%;height:auto;margin:0px auto; " src="'+that.article.img+'" alt="" />'
					that.newcontent = that.article.introduce ?
						that.article.introduce.replace(
							/\<img/gi,
							'<img style="max-width:100%;height:auto;margin:10px auto; " class="so-img" '
						) :
						that.article.introduce;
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
						font-size: 32rpx;
						font-weight: bold;
					}

					.t_address {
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
		.c_box{
			width: 750rpx;
			overflow: auto;
		}
		.c-de {
			margin-bottom: 30rpx;
			padding: 50rpx;
			color: #7a7a7a;
			background-color: #fff;
		}

		.c_in {
			padding: 50rpx;
			background-color: #fff;
			img{
				max-width:100% !important;
				height:auto !important;
				margin:10px auto !important;
			}
		}
	}
</style>
