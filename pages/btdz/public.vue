<template>
	<view class="home">
		<view class="swiper_wrap">
			<view class="swiper_image">
			</view>
		</view>
		<view class="box2 my_flex">
			<view class="b-left">
				<view class="l-box a-box">
				</view>
				<view class="l-box" v-for="(item,index) in channel" :key="index" :class="tabIndex == index?'c-box':''"
					@click="tapClick(item,index)">
					{{item}}
				</view>
			</view>
			<view class="b-right">
				<view class="content" v-html="newcontent">
				</view>
				<view class="img-but" @tap="imgShow">
					点击查看路线图
				</view>
			</view>
		</view>
		<tabBar />
	</view>
</template>

<script>
	import tabBar from '@/components/tab-bar/index.vue'
	export default {
		data() {
			return {
				tabIndex: 0,
				pageList: [], //列表子组件集合
				info: null,
				newcontent: null,
				article: null,
				channel: [],
				isNoData: false,
				pageIndex: 1,
				typeId: 0,
				changType: '珠海',
				title: '',
				catid: '',
			}
		},
		components: {
			tabBar
		},
		onLoad() {
			this.getBtdzAreas()
			this.myPublicList()
		},
		methods: {
			// 切换子菜单
			tapClick(item, index) {
				this.tabIndex = index
				this.changType = item
				this.myPublicList()
			},
			imgShow() {
				uni.previewImage({
					urls: [this.info.thumb],
					success: (res => {
						console.log('接口调用成功', res)
					})
				})
			},
			getBtdzAreas() {
				var that = this
				var params = params = {
					limit: 20,
					page: that.pageIndex
				}
				this.$api.getBtdzAreas(params).then(res => {
					console.log('eeeeee', res);
					that.channel = res.data.data
				})
			},
			myPublicList() {
				var that = this
				var params = params = {
					limit: 20,
					page: that.pageIndex,
					catid: 37,
					area: that.changType
				}
				this.$api.myPublicList('baituandazhan', params).then(res => {
					console.log('eeeeee', res);
					if (res.data.data.list.length > 0) {
						that.info = res.data.data.list[0]
						that.myPublicDetail(that.info.id)
					} else {
						that.info = {}
						that.newcontent = ''
					}
					uni.hideLoading()
				})
			},
			// 详情
			myPublicDetail(id) {
				uni.showLoading({
					title: '加载中'
				})
				var that = this
				this.$api.myPublicDetail('baituandazhan', {
					id
				}).then(res => {
					console.log('详情', res)
					that.article = res.data.data
					// var Zz = /(<img\s+.*?style=")(.*?)(".*?>)/g
					// var newHtml ='' 
					// console.log(Zz.test(that.article.content))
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
					// 			'<img style="width:100%;height:auto;margin:10rpx auto;display:block; " class="so-img" '
					// 		) :
					// 		that.article.content;
					// }
					that.newcontent = that.$utils.setImgAndText(that.article.content);
					// if (that.article.thumb) {
					uni.hideLoading()
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.home {
		height: 100vh;

		.swiper_wrap {
			position: relative;

			.swiper_image {
				width: 100%;
				height: 290rpx;
				background-image: url('https://oss.zhrct.com/hdres/tree/btdz.jpg?1');
				background-position: center;
				background-repeat: no-repeat;
				background-size: 100% auto;
			}
		}

		.box2 {
			position: absolute;
			left: 0;
			top: 290rpx;
			width: 100%;
			height: calc(100% - 290rpx);
			padding-bottom: 120rpx;
			background-color: #fff;

			.b-left {
				width: 150rpx;
				height: 100%;
				background-color: rgb(239, 239, 239);

				.l-box {
					width: 100%;
					height: 80rpx;
					text-align: center;
					line-height: 80rpx;
				}

				.c-box {
					background-color: #fff;
				}

				.a-box {
					background-image: url('https://oss.zhrct.com/hdres/tree/dh.png');
					background-position: center;
					background-repeat: no-repeat;
					background-size: 40rpx;
				}
			}

			.b-right {
				width: calc(100% - 150rpx);
				height: 100%;
				padding: 10rpx 30rpx 30rpx;
				overflow-y: auto;

				.content {
					font-size: 28rpx !important;
					margin: 20rpx 0;
					color: #999;
					text-indent:2em;
					p {
						
						font-size: 32rpx !important;
						text-align: justify;
						text-justify: distribute-all-lines;
						text-justify: inter-ideograph;
					}

					span {
						font-size: 32rpx !important;
					}
				}

				.img-but {
					width: 250rpx;
					padding: 15rpx 0rpx;
					text-align: center;
					border-radius: 15rpx;
					margin: auto;
					background-color: #93e391;
				}
			}
		}
	}
</style>
