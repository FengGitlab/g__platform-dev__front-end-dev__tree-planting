<template>
	<view class="ry_mo">
		<auth @finsh="handleOk" />
		<view class="empty_wrap" v-if="isNoData">
			<image style="width: 500rpx;" src="https://oss.zhrct.com/hdres/tree/emptyimg.png" mode="widthFix"></image>
		</view>
		<uni-swiper-dot :info="infoList" :current="current" field="content" :dotsStyles="dotsStyles" mode="round">
			<swiper class="swiper" @change="swiperchange">
				<swiper-item v-for="(item ,index) in infoList" :key="index" >
					<view class="card">
						<view class="title">认种一棵树 绿美珠海</view>
						<view class="info">
							<view>报名时间：{{item.book_time}}</view>
							<view v-if="item.state == 1">报名状态：成功</view>
							<view>真实姓名：{{item.name}}</view>
							<view>身份证号：{{item.sfz}}</view>
							<view>联系电话：{{item.phone}}</view>
							<view>认种区域：{{item.area.title}}</view>
							<view>种类选择：{{item.tree.title}}</view>
						</view>
					</view>
				</swiper-item>
			</swiper>
		</uni-swiper-dot>
		<view class="line"></view>
		<view>
			<view style="text-align: center; margin-bottom: 30rpx;">-树木近况-</view>
			<view class="smjk_wrap">
				<view class="smjk_item my_flex" v-for="(item,index) in allImgList" :key="index">
					<image :src="item.thumb" mode="aspectFill" @click="previewImg(index)"></image>
					<text>{{item.title}}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import auth from '../../../components/auth/auth.vue'
	export default {
		data() {
			return {
				current: 0,
				isNoData: false,
				infoList: [],
				dotsStyles: {
					bottom: "10",
					backgroundColor: "#ccc",
					border: "#ccc",
					selectedBackgroundColor: "#008518",
					selectedBorder: "#ccc"
				},
				allImgList: [],
				previewImageList: []
			};
		},
		onLoad() {
			this.GetTreeRecord()
			this.GetTreeImage()
		},
		components: {
			auth
		},
		methods: {
			handleOk(e){
			},
			previewImg(index) {
				uni.previewImage({
					current: index,
					urls: this.previewImageList
				})
			},
			swiperchange(e){
				this.current = e.detail.current
			},
			GetTreeRecord() {
				var that = this
				this.$api.GetTreeRecord({}).then(res => {
					that.isNoData = (res.data.list <= 0);
					that.infoList = res.data.list
				})
			},
			// 图集
			GetTreeImage() {
				var that = this
				this.$api.GetTreeImage({}).then(res => {
					that.allImgList = res.data.list
					that.previewImageList = res.data.list.map(item => {
						return item.thumb
					})
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.ry_mo {
		padding: 40rpx;
		.line {
			width: 100%;
			background: #dcdcdc;
			height: 1px;
			margin: 16rpx 0;
		}
		.swiper {
			height: 510rpx;
		}
		.card {
			background: #fff;
			padding: 30rpx;
			border-radius: 18rpx;
			box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.1);
			margin-bottom: 30rpx;
			.title {
				margin-bottom: 10rpx;
			}
			.info {
				font-size: 24rpx;
				color: #999;
				line-height: 48rpx;
			}
		}
		.smjk_wrap {
			display: flex;
			flex-wrap: wrap;
			.smjk_item {
				flex-direction: column;
				margin-bottom: 20rpx;
				margin-right: 35rpx;
				&:nth-child(3n) {
					margin-right: 0;
				}
				image {
					width: 200rpx;
					height: 265rpx;
					margin-bottom: 8rpx;
					border-radius: 12rpx;
				}
			}
		}
		
	}
</style>
