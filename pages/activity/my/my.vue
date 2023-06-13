<template>
	<view class="ac_my">
		<auth @finsh="handleOk" />
		<view class="list_item my_flex" v-for="(item,index) in bmList" :key="index">
			<view class="left_box">
				<view class="title">{{item.item.name}}</view>
				<view class="s_text my_flex">
					<text>报名时间：</text>
					<text>{{item.book_time}}</text>
					<view style="width: 25rpx;"></view>
					<text>状态：</text>
					<text v-if="item.state == 1" style="color: #0eab54;">报名成功</text>
					<text v-if="item.state == 2">已核销</text>
					<text v-if="item.state == -3">已过期</text>
					<text v-if="item.state == -2">已取消</text>
				</view>
				<view v-if="item.state == 1" class="cancel_book" @click="cancelBook(item.id)">取消报名</view>
			</view>
			<view class="check" v-if="item.state == 1" @click="checkCode(item.id)">查看</view>
			<view class="check" v-if="item.state == 2" style="background: #999;">已核销</view>
			<view class="check" v-if="item.state == -3" style="background: #999;">已过期</view>
			<view class="check" v-if="item.state == -2" style="background: #999;">已取消</view>
		</view>
		<view class="empty_wrap" v-if="isNoData">
			<image style="width: 500rpx;" src="https://oss.zhrct.com/hdres/tree/emptyimg.png" mode="widthFix"></image>
		</view>
		<uni-load-more :status="status" :content-text="contentText"/>
		<!-- 核销二维码 -->
		<view class="hx_wrap" v-if="showCode">
			<!-- <uni-swiper-dot :info="hxList" :current="current" :mode="mode" :dotsStyles="dotsStyles"> -->
				<swiper class="swiper-box" @change="hxchange">
					<swiper-item v-for="(item ,index) in hxList" :key="index">
						<view class="swiper-item">
							<view class="s_t">报名成功</view>
							<view class="qrcode_wrap" style="margin: 20rpx auto;">
								<view class="code_status_wrap" v-if="(item.isexpire == 0 && item.ishx == 1) || (item.isexpire == 1 && item.ishx == 1)">
									已核销
								</view>
								<view class="code_status_wrap" v-if="item.isexpire == 1 && item.ishx == 0">
									已过期
								</view>
								<tki-qrcode
									ref="qrcode"
									:val="item.code"
									:size="size"
									:onval="onval"
									:loadMake="loadMake"
									:showLoading="item.ishx == 1 ? false : true"
								 />
							</view>
							<view class="s_info">
								<view class="ov2">活动名称：{{item.book_name}}</view>
								<view>真实姓名：{{item.name}}</view>
								<view>身份证号：{{item.id_number}}</view>
								<view>联系电话：{{item.phone}}</view>
								<view>报名人数：{{item.book_num}}</view>
							</view>
						</view>
					</swiper-item>
				</swiper>
			<!-- </uni-swiper-dot> -->
			<view class="mypoat">{{current}}/{{hxList.length}}</view>
			<view class="close_hx" @click="closeCode">关闭</view>
		</view>
	</view>
</template>

<script>
	import tkiQrcode from "../../../components/tki-qrcode/tki-qrcode.vue"
	import auth from '../../../components/auth/auth.vue'
	export default {
		data() {
			return {
				bmList: [],
				isNoData: false,
				pageIndex: 1,
				showCode: false,
				status: 'more',
				contentText: {
					contentdown: '点击加载更多',
					contentrefresh: '加载中',
					contentnomore: '没有更多'
				},
				hxList: [],
				mode: 'round',
				current: 1,
				dotsStyles: {
					bottom: "1",
					backgroundColor: "#fff",
					border: "#fff",
					selectedBackgroundColor: "#fff",
					selectedBorder: "#ccc"
				},
				codeVal: '895',
				onval: true,
				size: 480,
				loadMake: true,
				showLoading: true,
				timer: null,
			};
		},
		components: {
			tkiQrcode,
			auth
		},
		onLoad() {
			this.GetMyBookRecord()
		},
		onReachBottom() {
			this.moreNews()
		},
		methods: {
			// 加载更多
			moreNews() {
				if (this.status == 'nomore') {
					return false
				}
				this.pageIndex++
				this.GetMyBookRecord()
			},
			handleOk(e){
				this.GetMyBookRecord()
			},
			hxchange(e) {
				this.current = e.detail.current + 1;
			},
			checkCode(id) {
				this.showCode = true
				this.GetMyBookCode(id)
				this.timer = setInterval(()=>{
					this.GetMyBookCode(id)
				},1000)
			},
			closeCode() {
				this.showCode = false
				clearInterval(this.timer)
				this.current = 1
				this.bmList = []
				this.GetMyBookRecord()
			},
			// 我的列表
			GetMyBookRecord() {
				var that = this
				let params = {
					num: 20,
					page: that.pageIndex
				}
				uni.showLoading({
					title: '加载中'
				})
				this.$api.GetMyBookRecord(params).then(res => {
					console.log('我的报名',res);
					var list = res.data.list.data
					that.isNoData = (list.length <= 0);
					// 获取活动列表
					that.bmList= that.bmList.concat(list)
					if (!res.data.list.next_page_url) {
						this.status = 'nomore'
					} else {
						this.status = 'more'
					}
					uni.hideLoading()
				})
			},
			// 列表详情
			GetMyBookCode(id) {
				var that = this
				this.$api.GetMyBookCode({id}).then(res => {
					console.log('列表详情', res);
					that.hxList = res.data.result
				})
			},
			// 取消报名
			cancelBook(id) {
				var that = this
				uni.showModal({
					title: '提示',
					content: '是否取消活动报名',
					success: function (res) {
						if (res.confirm) {
							that.$api.CancelBooking({id}).then(resp => {
								// console.log('取消报名', resp);
								uni.showToast({
									mask: true,
									title: resp.data.result,
									icon: "success"
								})
								that.bmList = []
								that.GetMyBookRecord()
							})
						} else if (res.cancel) {
							// console.log('用户点击取消');
						}
					}
				});
			},
			// 判断时间大小
			judgeTime(d1,d2) {
				return ((new Date(d1.replace(/\-/g, "\/"))) > (new Date(d2.replace(/\-/g, "\/"))));
			},
			// 获取当前时间
			currentTime() {
				// 获取当前日期
				var date = new Date();
				// 获取当前月份
				var nowMonth = date.getMonth() + 1;
				// 获取当前是几号
				var strDate = date.getDate();
				// 添加分隔符“-”
				var seperator = "-";
				// 对月份进行处理，1-9月在前面添加一个“0”
				if (nowMonth >= 1 && nowMonth <= 9) {
				   nowMonth = "0" + nowMonth;
				}
				// 对月份进行处理，1-9号在前面添加一个“0”
				if (strDate >= 0 && strDate <= 9) {
				   strDate = "0" + strDate;
				}
				return date.getFullYear() + seperator + nowMonth + seperator + strDate;
			}
		}
	}
</script>

<style lang="scss" scoped>
	.ac_my {
		padding: 40rpx;
		.list_item {
			background: #fff;
			border-radius: 10rpx;
			margin-bottom: 30rpx;
			position: relative;
			.left_box {
				width: 80%;
				padding: 20rpx 30rpx;
				.cancel_book {
					background: #fa2016;
					color: #fff;
					font-size: 24rpx;
					padding: 2px 0;
					width: 132rpx;
					text-align: center;
					border-radius: 6rpx;
				}
				.title {
					margin-bottom: 16rpx;
				}
				.s_text {
					font-size: 24rpx;
					color: #999;
					margin-bottom: 16rpx;
				}
			}
			.check {
				width: 20%;
				background: #ff9e36;
				color: #fff;
				height: 100%;
				position: absolute;
				right: 0;
				top: 0;
				display: flex;
				align-items: center;
				justify-content: center;
				border-top-right-radius: 10rpx;
				border-bottom-right-radius: 10rpx;
			}
		}
		.hx_wrap {
			width: 100%;
			height: 100%;
			background: rgba(0, 0, 0, 0.75);
			position: fixed;
			left: 0;
			top: 0;
			display: flex;
			align-items: center;
			justify-content: center;
			flex-direction: column;
			.mypoat {
				color: #fff;
				text-align: center;
				margin: 26rpx 0;
			}
			.close_hx {
				border: 1px solid #fff;
				width: 270rpx;
				height: 80rpx;
				line-height: 80rpx;
				border-radius: 100rpx;
				text-align: center;
				color: #fff;
				// margin: 30rpx 0;
			}
			.swiper-box {
				width: 600rpx;
				height: 900rpx;
				.swiper-item {
					background: #fff;
					padding: 20rpx 60rpx;
					border-top-left-radius: 40rpx;
					border-top-right-radius: 40rpx;
					.qrcode_wrap {
						position: relative;
						.code_status_wrap {
							width: 100%;
							height: 100%;
							position: absolute;
							left: 0;
							top: 0;
							z-index: 33;
							background: rgba(0, 0, 0, 0.95);
							color: #fff;
							font-size: 65rpx;
							font-weight: bold;
							text-align: center;
							line-height: 480rpx;
						}
					}
					.s_t {
						font-size: 34rpx;
						font-weight: bold;
						text-align: center;
					}
					.s_info {
						font-size: 24rpx;
						color: #999;
						line-height: 48rpx;
					}
				}
			}
		}
	}
</style>
