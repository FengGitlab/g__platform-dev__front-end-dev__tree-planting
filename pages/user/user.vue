<template>
	<view class="user_wrap">
		<view class="box1">
			<view class="my_flex head_wrap">
				<view class="my_flex u-info">
					<view class="head">
						<image :src="userInfo.avatar_url" mode="aspectFill"></image>
					</view>
					<text class="u-name">{{userInfo.nick_name}}</text>
				</view>
				<view class="my_flex u-but" @click="gotoGr">
					<view class="info">修改个人资料</view>
					<uni-icons type="forward" size="18" color="#666"></uni-icons>
				</view>
			</view>
			<view class="card my_flex">
				<view class="my_flex c_i" @click="goToSpecies">
					<text>我的认种认养</text>
					<text class="num">{{userInfo.my_cert||0}}</text>
				</view>
				<view class="c-line">
				</view>
				<view class="my_flex c_i" @click="goToMy">
					<text>参与活动（次）</text>
					<text class="num">{{userInfo.my_act||0}}</text>
				</view>
				<view class="c-line">
				</view>
				<view class="my_flex c_i" @click="goToKa">
					<text>我的打卡（次）</text>
					<text class="num">{{userInfo.my_checkin||0}}</text>
				</view>
			</view>
		</view>
		<view class="box3">
			<view class="b-title my_flex">
				<view class="t-box">	
				</view>
				绿美大家说
			</view>
			<view class="my_flex b-box">
				<view class="b-but b-z my_flex" @click="goSay(0)">
					<view class="b-left my_flex">
						<image src="https://oss.zhrct.com/hdres/tree/dzl.png" mode=""></image>
						点赞数
					</view>
					<view class="b-mid">
						{{userInfo.dianzan||0}}
					</view>
					<view class="b-right but-z my_flex">
						<image src="https://oss.zhrct.com/hdres/tree/rjt.png" mode=""></image>
					</view>
				</view>
				<view class="b-but b-b my_flex" @click="goSay(1)">
					<view class="b-left my_flex">
						<image class="b-iamge" src="https://oss.zhrct.com/hdres/tree/bgl.png" mode=""></image>
						曝光量
					</view>
					<view class="b-mid">
						{{userInfo.baoguang||0}}
					</view>
					<view class="b-right but-b my_flex" >
						<image src="https://oss.zhrct.com/hdres/tree/rjt.png" mode=""></image>
					</view>
				</view>
			</view>
		</view>
		<view class="box2">
			<view class="cx_item my_flex" @click="gotoYMZS('1')">
				<image src="https://oss.zhrct.com/hdres/tree/zscx_icon.png" mode=""></image>
				<text>义务植树尽责证书查询</text>
			</view>
			<!-- <view class="cx_item my_flex" @click="gotoYMZS('2')">
				<image src="https://oss.zhrct.com/hdres/tree/zscx_icon.png" mode=""></image>
				<text>国家绿化荣誉证书查询</text>
			</view> -->
		</view>
		<!-- 弹框提示 -->
		<view class="modal" v-if="openUrl">
			<view class="m-box">
				<view class="m-title">
					温馨提示
				</view>
				<view class="m-body">
					<view>
						请前往下面网址查看
					</view>
					<view style="color: blue;">
						{{showUrl}}
					</view>
				</view>
				<view class="m-but" @click="copyUrl">
					点击复制
				</view>
				<view class="m-but" @click="openUrl=false">
					关闭
				</view>
			</view>
		</view>
		<!-- 核销员才显示此按钮 -->
		<view v-show="userInfo.is_admin == 1" class="hx" @click="clickHx">扫码核销</view>
		<tabBar :color="'#24aa56'" />
	</view>
</template>

<script>
	import tabBar from '@/components/tab-bar/index.vue'
	export default {
		data() {
			return {
				userInfo: {},
				showUrl:'http://guangdong.yiwuzhishu.cn/nav/certificate',
				openUrl:false
			};
		},
		components: {
			tabBar
		},
		onShow() {
			this.GetUserInfo()
			
		},
		methods: {
			handleOk(e){
				this.GetUserInfo()
			},
			gotoYMZS(n) {
				this.openUrl = true
				if(n == 1){
					this.showUrl = 'http://guangdong.yiwuzhishu.cn/nav/certificate'
				}else if(n == 2){
					this.showUrl = 'http://guangdong.yiwuzhishu.cn/nav/certificate'
				}
			},
			copyUrl(){
				wx.setClipboardData({
				  data: this.showUrl,
				  success: function (res) {
				    wx.getClipboardData({
				      success: function (res) {
				        console.log(res.data) //获取复制的文本内容
				      }
				    })
				  }
				})
			},
			goSay(type){
				uni.navigateTo({
					url: '/pages/say/list?type='+type
				})
			},
			goToMy(){
				uni.navigateTo({
					url: '/pages/activity/my/my'
				})
			},
			goToSpecies(){
				uni.navigateTo({
					url: '/pages/species/public'
				})
			},
			goToKa(){
				uni.navigateTo({
					url: '/pages/map/my/my'
				})
			},
			gotoGr() {
				uni.navigateTo({
					url: '/pages/user/grzl/grzl'
				})
			},
			// 信息
			GetUserInfo() {
				var that = this
				this.$api.GetUserInfo({}).then(res => {
					that.userInfo = res.data.data
				})
			},
			clickHx() {
				var that = this
				var json = {}
				uni.scanCode({
					success: function (res) {
						json["code"] = res.result
						that.$api.verify(json).then(resp => {
							if (resp.data.code == 200) {
								uni.showToast({
									title: resp.data.data,
									mask: true,
									icon: "none"
								})
							}else{
								uni.showToast({
									title: resp.data.msg,
									mask: true,
									icon: "none"
								})
							}
						})
					}
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.user_wrap {
		position: relative;
		height: 100vh;
		// padding: 40rpx;
		.hx {
			background: #24aa56;
			border-radius: 15rpx;
			width: 86%;
			height: 80rpx;
			line-height: 80rpx;
			color: #fff;
			text-align: center;
			position: absolute;
			bottom: 150rpx;
			left: 7%;
		}
		.box1 {
			background: #fff;
			padding: 50rpx 40rpx 0px;
			.head_wrap {
				margin-bottom: 30rpx;
				justify-content: space-between;
				.head {
					image {
						width: 90rpx;
						height: 90rpx;
						border-radius: 50%;
						margin-right: 24rpx;
					}
					.u-name{
						width: calc(100% - 114rpx);
						overflow: hidden;
						white-space: nowrap;
						text-overflow: ellipsis;
					}
				}
				.info {
					font-size: 24rpx;
					padding: 8rpx 20rpx;
					border-radius: 14rpx;
					background: #ccc;
					margin-right: 24rpx;
				}
				.u-info{
					width: calc(100% - 264rpx);
				}
				.u-but{
					width: 244rpx;
				}
			}
			.card {
				border-radius: 16rpx;
				background: #fff;
				box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.1);
				justify-content: space-around;
				padding: 30rpx 0;
				position: relative;
				padding-top: 60rpx;
				.c-line{
					width: 0px;
					height: 60rpx;
					border-right: 1px solid #c4c4c4;
				}
				.c_i {
					color: #666;
					flex-direction: column;
					.num {
						font-size: 30rpx;
						color: #333;
						font-weight: bold;
					}
				}
				&:before {
					content: ' ';
					display: block;
					width: 100%;
					height: 30rpx;
					background-image: linear-gradient(to right, #0083d3, #00d737);
					position: absolute;
					left: 0;
					top: 0;
					border-top-left-radius: 16rpx;
					border-top-right-radius: 16rpx;
				}
			}
		}
		.box3{
			padding:20rpx 40rpx 40rpx;
			.b-title{
				width: 100%;
				padding-left: 20rpx;
				justify-content: flex-start;
				margin-bottom: 20rpx;
				.t-box{
					width: 15rpx;
					height: 15rpx;
					border-radius: 50%;
					background-color: #24aa56;
					margin-right: 20rpx;
				}
			}
			.b-box{
				justify-content: space-between;
				.b-but{
					width: 325rpx;
					height: 150rpx;
					justify-content: space-between;
					border-radius: 10rpx;
					padding-left: 20rpx;
					overflow: hidden;
					color: #fff;
					.b-left{
						image{
							width: 68rpx;
							height: 64rpx;
							margin-right: 15px;
						}
						.b-iamge{
							width: 67rpx;
							height: 57rpx;
						}
					}
					.b-mid{
						font-size: 32rpx;
						font-weight: bold;
					}
					.b-right{
						height: 150rpx;
						width: 25rpx;
						justify-content: center;
						line-height: 150rpx;
						image{
							width: 17rpx;
							height: 28rpx;
						}
					}
					.but-z{
						background-color: #00d737;
					}
					.but-b{
						background-color: #007dc5;
					}
				}
				.b-z{
					background-color: #24aa56;
				}
				.b-b{
					background-color: #0083d3;
				}
			}
		}
		.box2 {
			padding: 40rpx;
			.cx_item {
				background: #fff;
				border-radius: 16rpx;
				padding: 25rpx;
				margin-bottom: 25rpx;
				box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.1);
				image {
					width: 60rpx;
					height: 70rpx;
					margin: 26rpx;
				}
			}
		}
		.modal{
			width: 100%;
			height: 100vh;
			background-color: rgba(0,0,0,0.5);
			position: absolute;
			top: 0px;
			left: 0px;
			.m-box{
				width: 80%;
				max-height: 70vh;
				padding: 50rpx 0px;
				position: absolute;
				top: 50%;
				left: 10%;
				transform: translateY(-50%);
				border-radius: 30rpx;
				background-color: #fff;
				.m-title{
					font-size: 18px;
					font-weight: bold;
					color: #000;
					text-align: center;
				}
				.m-body{
					min-height: 20vh;
					font-size: 14px;
					width: 100%;
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;
					color: #000;
					word-break: break-all;
					padding: 0px 60rpx;
				}
				.m-but{
					width: 80%;
					height: 80rpx;
					border-radius: 40rpx;
					font-size: 14px;
					background-color: #ff5500;
					color: #fff;
					text-align: center;
					margin: auto;
					line-height: 80rpx;
					margin-bottom: 20rpx;
				}
			}
		}
	}
</style>
