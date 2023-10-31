<template>
	<view class="home">
		<view class="swiper_wrap">
			<view class="swiper_image" :style="{backgroundImage: 'url('+cats_info.head_img+')'}">
			</view>
		</view>
		<view class="box2 my_flex">
			<!-- <view class="b-left">
				<view class="l-box a-box">
				</view>
				<view class="l-box" >
					{{item}}
				</view>
			</view> -->
			<view class="b-right">
				<!-- <view class="t-title">
					-全市文字介绍-
				</view> -->
				<view class="content" v-html="newcontent">
				</view>
				<view class="t-title">
					-各区路线图-
				</view>
				<view class="img-boxs">
					<view class="img-but" v-for="(item,index) in channel" :key="index" :class="tabIndex == index?'c-box':''"
					@click="tapClick(item,index)">
						{{item}}
					</view>
				</view>
			</view>
		</view>
		<tabBar />
	</view>
</template>

<script>
	import { mapState } from "vuex";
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
				showOpen:false
			}
		},
		computed: {
		    ...mapState(["cats_info"]),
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
				this.showOpen = true
				this.tabIndex = index
				this.changType = item
				this.info = {}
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
						if(that.changType == '珠海'){
							that.myPublicDetail(that.info.id)
						}
						if(that.showOpen){
							that.imgShow()
						}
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
					that.newcontent = that.$utils.setImgAndText(that.article.content);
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
				// background-image: url('https://zhtree.zhrct.com/uploads/images/20230727/b76bf5f7760ec6c632f9d76fb7bc3a8f.jpg');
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
				width: 100%;
				height: 100%;
				padding: 10rpx 30rpx 30rpx;
				overflow-y: auto;
				
				.t-title{
					margin: 30rpx 0px;
					font-size: 32rpx;
					font-weight: bold;
					text-align: center;
				}
				.content {
					text-indent: 2em;
					color: #333333;
					padding: 10rpx 30rpx;
					line-height: 2em;
					font-size: 28rpx;
					text-align: justify;
					text-justify: distribute-all-lines;
					text-justify: inter-ideograph;
				}
				.img-boxs{
					display: flex;
					align-items: center;
					justify-content: center;
					flex-wrap: wrap;
					.img-but {
						padding: 15rpx 20rpx;
						text-align: center;
						border-radius: 15rpx;
						margin-right: 15rpx;
					}
					.c-box{
						background-color: #93e391;
					}
					
				}
			}
		}
	}
</style>
