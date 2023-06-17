<template>
	<view class="grzl">
		<view class="g_item my_flex">
			<text>头像</text>
			<button class="avatar-wrapper" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
			  <image class="avatar" :src="avatarUrl" mode="aspectFill"></image>
			</button> 
		</view>
		<view class="g_item my_flex">
			<text>昵称</text>
			<input type="nickname" class="weui-input" placeholder="请输入昵称" v-model="nickName" @blur="setName"/>
		</view>
		<view class="g_btn" @click="confirm">提交</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				upLoadImgPath: '',
				nickName: '',
				avatarUrl: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'
			};
		},
		onLoad() {
			this.GetUserInfo()
		},
		methods: {
			onChooseAvatar(e) {
				console.log(e)
				var that = this
			    const { avatarUrl } = e.detail 
			    this.avatarUrl = avatarUrl
				
				uni.uploadFile({
				  url: 'https://zhtree.zhrct.com/api/upload/upload',
				  filePath: e.detail.avatarUrl,
				  name: 'file',
				  header: {
				  	"Content-Type": "multipart/form-data",
				  	"Authorization": 'Bearer ' + wx.getStorageSync('access_token')
				  },
				  success(res) {
					  console.log(res)
					  let data = JSON.parse(res.data)
					that.upLoadImgPath = data.data
				  }
				});
			},
			setName(e){
				this.nickName = e.detail.value
			},
			GetUserInfo() {
				var that = this
				this.$api.GetUserInfo({}).then(res => {
					that.nickName = res.data.data.nick_name
					that.avatarUrl = res.data.data.avatar_url
					that.upLoadImgPath = res.data.data.avatar_url
				})
			},
			confirm() {
				var that = this
				var json = {}
				json["nick_name"] = that.nickName
				json["avatar_url"] = that.upLoadImgPath
				this.$api.UpdateUserInfo(json).then(res => {
					if (res.data.code == 200) {
						uni.showModal({
							title: '提示',
							showCancel: false,
							content: '更新成功',
							success: function (res) {
								if (res.confirm) {
									uni.redirectTo({
										url: '/pages/user/user'
									})
								}
							}
						});
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.grzl {
		padding: 40rpx;
		.g_item {
			justify-content: space-between;
			border-bottom: 1px solid #e5e5e5;
			padding: 30rpx 0;
			text {
				font-weight: bold;
			}
			input {
				text-align: right;
			}
			.avatar-wrapper {
				width: 90rpx;
				height: 90rpx;
				margin: 0;
				padding: 0;
			}
			.avatar {
				width: 100%;
				height: 100%;
				border-radius: 8rpx;
			}
		}
		.g_btn {
			position: absolute;
			left: 7%;
			bottom: 60rpx;
			width: 84%;
			height: 80rpx;
			line-height: 80rpx;
			background: #24aa56;
			color: #fff;
			text-align: center;
			border-radius: 10rpx;
		}
	}
</style>
