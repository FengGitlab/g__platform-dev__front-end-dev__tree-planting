<template>
	<view class="ac_d">
		<auth @finsh="handleOk" />
		<view class="title">{{article.title}}</view>
		<view class="my_flex">
			<image src="https://oss.zhrct.com/hdres/tree/time_icon.png" class="timeIcon"></image>
			<text class="time">{{article.act_time}}</text>
		</view>
		<view class="content" v-html="newcontent">
		</view>
		<view class="sub_wrap">
			<view v-if="article.sign_state == 0" class="sub_btn end_btn">未开始</view>
			<view v-if="article.sign_state == 1" class="sub_btn" @click="gotoApl(article.id)">我要报名</view>
			<view v-if="article.sign_state == 2" class="sub_btn end_btn">已结束</view>
		</view>
	</view>
</template>

<script>
	import auth from '../../../components/auth/auth.vue'
	export default {
		data() {
			return {
				article: null,
				newcontent: null
			};
		},
		components: {
			auth
		},
		onLoad(p) {
			if (p.id) {
				this.GetBookItemDetail(p.id)
			}
		},
		methods: {
			handleOk(e){
			},
			// 获取详情
			GetBookItemDetail(id){
				uni.showLoading({
					title:'加载中'
				})
				var that = this
				this.$api.getActivityDetail({id}).then(res => {
					that.article = res.data.data
					that.newcontent = that.article.introduce
					? that.article.introduce.replace(
						/\<img/gi,
						'<img style="max-width:100%;height:auto;margin:10px auto; " class="so-img" '
					  )
					: that.article.introduce;
					uni.hideLoading()
				})
			},
			gotoApl(id) {
				uni.navigateTo({
					url:"/pages/activity/application/application?id=" + id
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.ac_d {
		padding: 40rpx;
		.title {
			margin-bottom: 20rpx;
			font-size: 32rpx;
		}
		.time {
			font-size: 24rpx;
			color: #999;
		}
		.content {
			padding-top: 20rpx;
			margin-bottom: 100rpx;
			color: #999;
			p {
				font-size: 28rpx;
				color: #999;
				text-align: justify;
				img {
					max-width: 100%;
					width: 100%;
					// height:  auto;
					margin: 20rpx auto;
				}
			}
		}
		.sub_wrap {
			width: 100%;
			position: fixed;
			left: 0;
			bottom: 0;
			background: #fff;
			padding: 20rpx 40rpx;
			.sub_btn {
				background: #ff9e36;
				color: #fff;
				width: 100%;
				height: 80rpx;
				line-height: 80rpx;
				border-radius: 10rpx;
				text-align: center;
				// line-height: ;
			}
			.end_btn {
				background: #aeaeae;
			}
		}
	}
	
</style>
