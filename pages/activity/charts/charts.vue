<template>
	<view class="charts">
		<view class="c_top" :style="{top:topStyle.top+5+'px'}" @click="$utils.goOut()">
		</view>
		<view class="c-list">
			<view class="c-li-top">
				<span class="c-li-title">尽责排行</span>
			</view>
			<view class="c-li-ul">
				<view class="c-mid-title">
					<view class="t-one">
						排名
					</view>
					<view class="t-two">
						昵称
					</view>
					<view class="t-three">
						参与活动次数
					</view>
				</view>
				<view class="c-ul-box">
					<view class="c-box-li" v-for="(item,index) in chartsList" :key="index" :class="index<3?'front-box':''">
						<view class="li-index" v-if="index == 0" :style="{backgroundImage: 'url(https://oss.zhrct.com/hdres/tree/1.png);'}">
						</view>
						<view class="li-index" v-if="index == 1" :style="{backgroundImage: 'url(https://oss.zhrct.com/hdres/tree/2.png);'}">
						</view>
						<view class="li-index" v-if="index == 2" :style="{backgroundImage: 'url(https://oss.zhrct.com/hdres/tree/3.png);'}">
						</view>
						<view class="li-index" v-if="index >2">
						 {{index}}
						</view>
						<view class="li-info">
							<view class="li-name">
								{{item.nick_name}}
							</view>
							<view class="li-num">
								{{item.count}}
							</view>
						</view>
						
					</view>
				</view>
			</view>
			<view class="c-li-bottom">
			</view>
			<!-- <uni-load-more :status="status" :content-text="contentText"/> -->
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				chartsList: [],
				topStyle: {},
				pageIndex: 1,
				isNoData: false,
				status:'',
				contentText: {
					contentdown: '点击加载更多',
					contentrefresh: '加载中',
					contentnomore: '没有更多'
				},
			};
		},
		onLoad() {
			this.topStyle = uni.getMenuButtonBoundingClientRect()
			this.getChartsList()
		},
		methods: {
			// 加载更多
			moreNews() {
				if (this.status == 'nomore') {
					return false
				}
				this.pageIndex++
				this.getChartsList()

			},
			getChartsList(){
				uni.showLoading({
					title: '加载中'
				});
				var that = this
				let params = {
					limit: 20,
				}
				this.$api.rankingList(params).then(res => {
					var list = res.data.data.list
					// 获取活动列表
					that.chartsList= that.chartsList.concat(list)
					that.isNoData = (that.chartsList.length <= 0);
					if (that.pageIndex >= res.data.data.total) {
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
	.charts {
		width: 750rpx;
		min-height: 100vh;
		background-color: #2ec693;
		position: relative;

		.c_top {
			position: fixed;
			left: 20px;
			width: 32rpx;
			height: 36rpx;
			background-image: url('https://oss.zhrct.com/hdres/tree/left.png');
			background-position: center;
			background-repeat: no-repeat;
			background-size: auto 100%;
		}

		.c-list {
			width: 100%;
			height: 80vh;
			position: absolute;
			top: 220rpx;
			left: 0px;

			.c-li-top {
				width: 750rpx;
				height: 245rpx;
				background-image: url('https://oss.zhrct.com/hdres/tree/bd-top.png');
				background-position: center;
				background-repeat: no-repeat;
				background-size: 100% auto;
				position: relative;

				.c-li-title {
					position: absolute;
					left: 50%;
					bottom: 26rpx;
					transform: translateX(-50%);
					font-size: 36rpx;
					font-family: "SourceHanSansCN";
					color: rgb(60, 44, 17);
					font-weight: bold;
					text-transform: uppercase;
					line-height: 1.8;
				}
			}
			.c-li-ul{
				width: 750rpx;
				height: calc(100% - 365rpx);
				background-image: url('https://oss.zhrct.com/hdres/tree/bd-mid.png');
				background-position: center;
				background-repeat: no-repeat;
				background-size: 100% 100%;
				.c-mid-title{
					width: 750rpx;
					height: 50rpx;
					line-height: 50rpx;
					font-size: 32rpx;
					font-family: "SourceHanSansCN";
					color: rgb(105, 105, 105);
					display: flex;
					align-items: center;
					justify-content: space-between;
					.t-one{
						width: 180rpx;
						text-align: right;
					}
					.t-two{
						width: 320rpx;
						text-align: center;
					}
					.t-three{
						width: 260rpx;
					}
				}
				.c-ul-box{
					width: 620rpx;
					margin: 0px auto;
					overflow: auto;
					height: calc(100% - 50rpx);
					.c-box-li{
						width: 100%;
						display: flex;
						align-items: center;
						justify-content: space-between;
						border-bottom: 1px dashed #000000;
						margin-bottom: 20rpx;
						padding: 20rpx 30rpx;
						.li-index{
							background-position: center;
							background-repeat: no-repeat;
							background-size: 100% auto;
							width: 91rpx;
							height: 68rpx;
							text-align: center;
							line-height: 68rpx;
						}
						.li-info{
							width: calc(100% - 120rpx);
							display: flex;
							align-items: center;
							justify-content: space-between;
							padding: 0px 30rpx;
							.li-name{
								max-width:80%;
								display: -webkit-box;
								-webkit-line-clamp:2;
								-webkit-box-orient: vertical;
								overflow: hidden;
							}
							
						}
						
					}
					.front-box{
						border: none;
						background-color: #ffebb3;
					}
				}
			}
			.c-li-bottom{
				width: 750rpx;
				height: 120rpx;
				background-image: url('https://oss.zhrct.com/hdres/tree/bd-bottom.png');
				background-position: center;
				background-repeat: no-repeat;
				background-size: 100% auto;
			}
		}
	}
</style>
