<template>
	<view class="body">
		<view class="line-box">
			<qiun-data-charts v-if="show" style="padding-right: 20rpx;" type="column"
				:eopts="{seriesTemplate:{areaStyle:{opacity:0.2}}}" :chartData="chartsDataLine" :echartsH5="true"
				:echartsApp="false" />
		</view>
		<view class="r-but" @click="goIndex">
			返回首页
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				show: false,
				chartsDataLine: {
					"categories": ['点赞', '曝光'],
					"series": [{
						name: '选中数',
						data: [0, 0],
						type: 'line',
						smooth: false,
						lineStyle: {
							width: 1,
							color: '#8EC9FE',
						},
						showSymbol: false,
						areaStyle: {
							// color:'#a5b2ff',
							// opacity: 0.5,
							color: {
								type: 'linear',
								x: 0,
								y: 0,
								x2: 0,
								y2: 1,
								colorStops: [{
									offset: 0,
									color: '#1890FF' // 0% 处的颜色
								}, {
									offset: 1,
									color: '#FFFFFF' // 100% 处的颜色
								}],
								global: false // 缺省为 false
							}
						}
					}],
				},
			}
		},
		onShow() {
			this.getDjsInfo()
		},
		onLoad() {

		},
		methods: {
			async getDjsInfo() {
				uni.showLoading({
					title: '数据加载中',
					mask: true,
				});
				await this.$api.getDjsInfo({}).then(res => {
					console.log(this.chartsDataLine.series[0].data, res.data.data)
					this.chartsDataLine.series[0].data[0] = res.data.data.like
					this.chartsDataLine.series[0].data[1] = res.data.data.dislike
					this.show = true
					uni.hideLoading()
					console.log(this.chartsDataLine.series[0].data, res.data.data)
				})
			},
			goIndex(){
				uni.redirectTo({
					url: "/pages/index/index"
				})
			}

		}
	}
</script>

<style lang="scss" scoped>
	.body {
		height: 100vh;
		padding-top: 50rpx;

		.r-but {
			margin: auto;
			margin-top: 30rpx;
			border-radius: 20rpx;
			width: 400rpx;
			height: 100rpx;
			text-align: center;
			line-height: 100rpx;
			font-size: 36rpx;
			font-weight: bold;
			color: #fff;
			background-color: #11e311;
		}
	}
</style>
