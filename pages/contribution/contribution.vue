<template>
	<view class="body">
		<auth @finsh="handleOk" />
		<image :src="dataInfo.thumb" class="top_bg" mode="aspectFill"></image>
		<view class="title">
			<view class="title_text">
				{{dataInfo.title}}
			</view>
			<view class="title_time">
				项目周期：{{dataInfo.start_time}}至{{dataInfo.end_time}}
			</view>
			<view class="title_time">
				目标捐款（元）：{{dataInfo.goal}}
			</view>
			<view class="title_time">
				联系电话：{{dataInfo.phone}}
			</view>
		</view>
		<view class="t_box">
			<view class="t_title">
				项目介绍
			</view>
			<view class="t_text">
				<mp-html class="content" :content="dataInfo.description" />
			</view>
			<image :src="dataInfo.qr_img" class="t_image" mode="aspectFill" :show-menu-by-longpress="true"></image>
		</view>
		<view class="b_box">
			<view class="b_but" @click="goList">
				募捐活动列表
			</view>
		</view>
	</view>
</template>

<script>
	import auth from '../../components/auth/auth.vue'
	export default {
		data() {
			return {
				dataInfo:{}
			}
		},
		components: {
		},
		onLoad(p) {
			this.getInfo(p.id)
		},
		methods: {
			handleOk(e) {},
			getInfo(id){
				this.$api.myPublicDetail('donation',{id}).then(res=>{
					console.log(res)
					this.dataInfo = res.data.data
				})
			},
			goList(){
				uni.navigateTo({
					url: "/pages/public/public?title=捐资捐建&type=donation"
				})
			},
			imgShow() {
				uni.previewImage({
					current:this.dataInfo.qr_img,
					urls: [this.dataInfo.qr_img],
					success: (res => {
						console.log('接口调用成功', res)
					})
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.body{
		min-height: 100vh;
		width: 100%;
		padding-bottom: 100rpx;
		background-color: rgba(239, 239, 239, 1);
		.top_bg{
			width: 100%;
			height: 375rpx;
			margin: 0px;
			padding: 0px;
			border: none;
		}
		.title{
			background-color: #fff;
			padding: 30rpx;
			margin-bottom: 20rpx;
			.title_text{
				color: #000;
				font-size: 32rpx;
				margin-bottom: 20rpx;
			}
			.title_time{
				font-size: 24rpx;
				color: #b3b1b1;
			}
		}
		.t_box{
			width: 100%;
			padding: 30rpx;
			background-color: #fff;
			text-align: center;
			.t_title{
				text-align: left;
				color: #000;
				font-size: 32rpx;
			}
			.t_text{
				text-align: left;
				font-size: 24rpx;
				color: #949494;
				margin: 30rpx 0px;
				text-align: justify;
				text-justify: distribute-all-lines;
				text-justify: inter-ideograph;
				line-height: 1.5em;
			}
			.t_image{
				width: 300rpx;
				height: 300rpx;
			}
		}
		.b_box{
			width: 100%;
			height: 100rpx;
			position: fixed;
			bottom: 0px;
			left: 0px;
			background-color: #fff;
			padding: 15rpx 50rpx;
			box-shadow:0px 0rpx 5px #818181 ;
			.b_but{
				width: 650rpx;
				height: 70rpx;
				text-align: center;
				line-height: 70rpx;
				color: #fff;
				background-color: #f99331;
				border-radius: 15rpx;
			}
		}
	}
</style>
