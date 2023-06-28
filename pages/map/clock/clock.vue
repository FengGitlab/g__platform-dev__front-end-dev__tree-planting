<template>
	<view class="body">
		<view class="dk-image">
			<view class="avatar-wrapper" v-html=""  @click="onChooseAvatar">
			  <image  class="avatar" :src="avatarUrl" mode="aspectFill"></image>
			</view> 
		</view>
		<view class="text-content">
			评分 <view class="t-stars">
				<view class="star" v-for="n in 5" :key="n" :style="{backgroundImage: n < points?'url(https://oss.zhrct.com/hdres/tree/star.png)':''}" @click="setPoints(n)">
				</view>
			</view>
		</view>
		<view class="f-but" @click="submitComment">
			<view class="but-text">
				旅途打卡
			</view>
			<view class="but-time">
				{{time}}
			</view>
			<view class="but-day">
				{{day}}
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				points: 5,
				avatarUrl:'https://oss.zhrct.com/hdres/tree/tp.png',
				upLoadImgPath:'',
				id:'',
				time:'',
				day:''
			}
		},
		onLoad(option) {
			this.id = option.id
			setInterval(()=>{
				this.time = this.$utils.getTime('second')
				this.day = this.$utils.getTime('day')
				console.log(this.day,this.time)
			},1000)
		},
		methods: {
			setPoints(n){
				this.points = n+1
			},
			onChooseAvatar() {
				var that = this
				wx.chooseMedia({
					count:1,
					mediaType:['image'],
					sourceType: ['album', 'camera'],
					success(res) {
						that.avatarUrl = res.tempFiles[0].tempFilePath
						uni.uploadFile({
						  url: 'https://zhtree.zhrct.com/api/upload/upload',
						  filePath: res.tempFiles[0].tempFilePath,
						  name: 'file',
						  header: {
						  	"Content-Type": "multipart/form-data",
						  	"Authorization": 'Bearer ' + wx.getStorageSync('access_token')
						  },
						  success(res) {
							  let data = JSON.parse(res.data)
							that.upLoadImgPath = data.data
						  }
						});
					  }
				})
				
			},
			submitComment(){
				var that = this
				this.$api.getScenicCheckin({
					id:this.id,
					points:this.points,
					img:this.upLoadImgPath
				}).then(res => {
					if(res.data.code == 200 ){
						uni.showModal({
							title: '温馨提示',
							content: '打卡成功！',
							showCancel: false,
							confirmText: "返回地图",
							success(res) {
								that.$utils.goOut()
							}
						})
					}else if(res.data.code == 4){
						uni.clearStorage();
					}else{
						uni.showToast({
							title: res.data.msg,
							icon: 'none',
							duration: 3000,
						});
					}
					
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.dk-image{
		width: 750rpx;
		height: 400rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		background-color: #fff;
		padding-top: 30rpx;
		.avatar-wrapper{
			width: 400rpx;
			height: 400rpx;
			border: 1px solid #a3a3a3;
			border-radius: 10rpx;
			overflow: hidden;
			image{
				width: 100%;
				height: 100%;
			}
		}
	}
	
	.text-content{
		width: 100%;
		min-height: 100rpx;
		background-color: #fff;
		padding: 50rpx;
		margin-bottom: 30rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		.t-stars{
			display: flex;
			align-items: center;
			justify-content: center;
			margin-left: 20rpx;
			.star{
				width: 74rpx;
				height: 72rpx;
				margin-right: 20rpx;
				background-image: url('https://oss.zhrct.com/hdres/tree/star1.png');
				background-position: center;
				background-repeat: no-repeat;
				background-size: 100%;
			}
		}
	}

	.f-but {
		width: 465rpx;
		height: 465rpx;
		border-radius: 50rpx;
		margin: auto;
		background-image: url('https://oss.zhrct.com/hdres/tree/round.png');
		background-position: center;
		background-repeat: no-repeat;
		background-size: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		color: #fff;
		.but-text{
			font-size: 14px;
		}
		.but-time{
			font-size: 16px;
		}
		.but-day{
			font-size: 12px;
		}
	}
</style>
