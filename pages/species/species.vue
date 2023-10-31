<template>
	<view class="application">

		<!-- <view class="my_flex info_box">
			<text>文字描述</text>
			<textarea :value="infoData.description" auto-height></textarea>
		</view> -->
		<view class="my_flex info_box i_box">
			<text>图片</text>
			<button class="avatar-wrapper" @click="onChooseAvatar">
				<image class="avatar" :src="avatarUrl" mode="aspectFill"></image>
			</button>
		</view>
		<!-- <view class="my_flex info_box">
			<text>标题</text>
			<input type="text" v-model="infoData.title" placeholder="请输入标题">
		</view> -->
		<view class="my_flex info_box">
			<text>位置</text>
			<p v-if="type == 'clock'">{{enroll_info.address}}</p>
			<input v-else type="text" @click="getLocation" v-model="infoData.address" placeholder="请输入位置">
		</view>
		<view class="my_flex info_box">
			<text>名称</text>
			<p v-if="type == 'clock'">{{enroll_info.plant}}</p>
			<input v-else type="text" v-model="infoData.plant" placeholder="请输入名称">

		</view>
		<view class="my_flex info_box">
			<text>认养人</text>
			<p v-if="type == 'clock'">{{enroll_info.name}}</p>
			<input v-else type="text" v-model="infoData.name" placeholder="请输入认养人">
		</view>
		<view class="my_flex info_box">
			<text>联系电话</text>
			<p v-if="type == 'clock'">{{enroll_info.phone}}</p>
			<input v-else type="number" v-model="infoData.phone" maxlength="11" placeholder="请输入手机号">
		</view>
		<view class="my_flex info_box">
			<text>种类</text>
			<p v-if="type == 'clock'">{{enroll_info.type==1?'认养':'认种'}}</p>
			<radio-group v-else @change="PickerChange" class="my_flex">
				<label class="weui-cell weui-check__label" v-for="(item,index) in allItem" :key="index">
					<view class="weui-cell__hd">
						<radio :value="item.id" :checked="infoData.type==item.id?true:false" />{{item.name}}
					</view>
				</label>
			</radio-group>
			<!-- <picker  @change="PickerChange" mode='selector' range-key="name" :range="allItem"
				:value="enroll_info.type||infoData.type">
				<view class="uni-input">
					{{allItem[infoData.type].name}}
				</view>
			</picker> -->
		</view>
		<view class="my_flex info_box">
			<text>类型</text>
			<p v-if="type == 'clock'">{{enroll_info.unit=='棵'?'乔木':enroll_info.unit=='株'?'灌木':'草皮'}}</p>
			<radio-group v-else @change="plantChange" class="my_flex">
				<label class="weui-cell weui-check__label" v-for="(item,index) in typeList" :key="index">
					<view class="weui-cell__hd">
						<radio :value="index" :checked="changIndex==index?true:false" />{{item}}
					</view>
				</label>
			</radio-group>
			<!-- <picker v-else @change="plantChange" mode='selector' :range="typeList" :value="changIndex">
				<view class="uni-input">
					{{typeList[changIndex]}}
				</view>
			</picker> -->
		</view>
		<view class="my_flex info_box">
			<text>数量</text>
			<p v-if="type == 'clock'">{{enroll_info.count}}</p>
			<input v-else type="number" v-model="infoData.count" placeholder="请输入数量">
		</view>
		<view class="sub_btn" @click="operate">{{type == 'clock'?'打卡':'开始'}}</view>
	</view>
</template>

<script>
	import {
		mapState
	} from "vuex";
	import IdentityCodeValid from '../../utils/idcard.js'
	export default {
		data() {
			return {
				details: null,
				avatarUrl: 'https://oss.zhrct.com/hdres/tree/tp.jpg',
				infoData: {
					id: 1,
					description: '',
					title: '',
					name: '',
					thumb: '',
					type: 0,
					phone: '',
					address: '',
					plant: '第一颗树',
					unit: '棵',
				},
				type: 'neck',
				allItem: [],
				changIndex: 0,
				typeList: ['乔木', '灌木', '草皮'],
			};
		},
		onShow() {
			this.getClockinType()
		},
		computed: {
			...mapState(["enroll_info"]),
		},
		onLoad(p) {
			this.type = p.type
			console.log(this.enroll_info)
			
			if (this.type == 'clock') {
				this.infoData.plant = this.enroll_info.plant
				this.infoData.id = this.enroll_info.id
				this.infoData.type = this.enroll_info.type
				this.infoData.unit = this.enroll_info.unit
				this.infoData.count = this.enroll_info.count
			}
			
			if (p.id) {
				this.infoData.id = p.id
			}
		},
		methods: {
			onChooseAvatar() {
				var that = this
				wx.chooseMedia({
					count: 1,
					mediaType: ['image'],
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
								that.infoData.thumb = data.data
							}
						});
					}
				})
			},
			PickerChange(e) {
				this.infoData.type = e.detail.value
			},
			plantChange(e) {
				console.log(e)
				this.changIndex = e.detail.value
				switch (this.typeList[this.changIndex]) {
					case '乔木':
						this.infoData.unit = '棵'
						break;
					case '灌木':
						this.infoData.unit = '株'
						break;
					case '草皮':
						this.infoData.unit = '平方米'
						break;
					default:
						break;
				}

			},
			//授权选择地址
			getLocation() {
				const _this = this
				uni.getSystemInfo({
					success(res) {
						console.log(res)
						let locationEnabled = res.locationEnabled; //判断手机定位服务是否开启
						let locationAuthorized = res.locationAuthorized; //判断定位服务是否允许微信授权
						if (locationEnabled == false || locationAuthorized == false) {
							//手机定位服务（GPS）未授权
							uni.showModal({
								title: '授权',
								content: '获取授权失败，是否前往授权？',
								success: function(result) {
									if (result.confirm) {
										uni.openAppAuthorizeSetting()
									}
								},
								fail: function() {
									uni.showToast({
										title: '请前往设置中授权位置信息',
										icon: 'none'
									})
								}
							})
						} else {

							uni.chooseLocation({
								success: function(response) {
									console.log('位置名称:', response);
									_this.infoData.address = response.address
								},
								fail: function(err) {
									console.log('错误:', err);
								}
							})
						}
					}
				})
			},
			// 认养分类
			getClockinType() {
				var that = this
				this.$api.getClockinType({}).then(res => {
					that.allItem = res.data.data
				})
			},
			judgePhone(e) {
				var rule2 = /^(?:(?:\+|00)86)?1[3-9]\d{9}$/
				if (!rule2.test(e)) {
					uni.showToast({
						title: '户手机号格式不正确',
						icon: "none"
					})
					return false
				} else {
					return true
				}
			},
			operate() {
				if (this.type == 'clock') {
					this.clockinActivityClockin()
				} else {
					this.confirm()
				}
			},
			clockinActivityClockin() {
				this.$api.clockinActivityClockin({
					id: this.infoData.id,
					thumb: this.infoData.thumb,
					description: this.infoData.plant
				}).then(res => {
					if (res.data.code == 200) {
						uni.showModal({
							title: '提示',
							content: '打卡成功',
							showCancel: false,
							success: function(res1) {
								if (res1.confirm) {
									uni.redirectTo({
										url: "/pages/species/clock"
									})
								}
							}
						})
					} else {
						uni.showToast({
							mask: true,
							icon: "none",
							duration: 2000,
							title: res.data.msg
						})

					}
				})
			},
			confirm() {
				if (this.infoData.thumb == '' || this.infoData.address == ''||this.infoData.name==''||!this.judgePhone(this.infoData.phone)) {
					uni.showToast({
						title: '请继续完善信息',
						icon: "none"
					})
					return false
				}
				uni.showLoading({
					title: '提交中',
					mask: true
				});
				this.$api.clockinActivityEnroll(this.infoData).then(res => {
					if (res.data.code == 200) {
						uni.showModal({
							title: '提示',
							content: '报名成功',
							showCancel: false,
							success: function(res1) {
								if (res1.confirm) {
									uni.redirectTo({
										url: "/pages/species/clock"
									})
								}
							}
						})
					} else {
						uni.showToast({
							mask: true,
							icon: "none",
							duration: 2000,
							title: res.data.msg
						})

					}
				}).finally(res => {
					uni.hideLoading()
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.application {
		min-height: 100vh;
		padding: 40rpx;
		background-color: rgba(239, 239, 239, 1);
		padding-bottom: 150rpx;


		.info_box {
			margin-bottom: 30rpx;
			align-items: center;


			text {
				width: 20%;
				text-align: right;
				margin-right: 15rpx;
				margin-top: 15rpx;
			}

			input {
				background-color: #fff;
				border: 1px solid #ccc;
				flex: 1;
				height: 70rpx;
				border-radius: 50rpx;
				padding: 0 26rpx;
				color: #000;
			}

			textarea {
				min-height: 200rpx;
				background-color: #fff;
				border-radius: 20rpx;
				padding: 20rpx;
			}

			picker {
				background-color: #fff;
				border: 1px solid #ccc;
				flex: 1;
				height: 70rpx;
				border-radius: 50rpx;
				padding: 0 26rpx;
				line-height: 70rpx;
				width: 100%;
			}

			.avatar-wrapper {
				width: 300rpx;
				height: 300rpx;
				margin: 0;
				padding: 0;

				.avatar {
					width: 100%;
					height: 100%;
					border-radius: 8rpx;
				}
			}
		}

		.i_box {
			align-items: flex-start;
		}

		.addUser {
			background: #e8e8e8;
			width: 260rpx;
			height: 80rpx;
			border-radius: 50rpx;
			justify-content: center;
			border: 1px solid #ccc;
			margin: 30rpx auto;
			margin-bottom: 110rpx;
		}

		.sub_btn {
			width: 88%;
			height: 80rpx;
			line-height: 80rpx;
			color: #fff;
			text-align: center;
			border-radius: 10rpx;
			background: #ff9e36;
			position: fixed;
			left: 6%;
			bottom: 30rpx;
			z-index: 100;
		}
	}
</style>
