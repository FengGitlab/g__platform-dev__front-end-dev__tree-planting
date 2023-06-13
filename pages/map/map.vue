<template>
	<view class="map_wrap">
		<view class="my_flex nav">
			<view @click="tapClick(index,item)" v-for="(item,index) in channel" :key="index"  :class="[tabIndex == index ? 'active': '']">
				{{item.title}}
			</view>
		</view>
		<!-- 选择类别 -->
		<view class="type_wrap">
			<radio-group @change="radioChange">
				<label class="my_flex type_item" v-for="(item,index) in treeTypeList" :key="index">
					<view>
						<radio :value="item.id" :checked="index === radioCurrent" :color="item.color" />
					</view>
					<view :style="{color: item.color}">{{item.title}}</view>
				</label>
			</radio-group>
		</view>
		<!-- 介绍弹框 -->
		<view class="info_wrap" v-if="showInfo">
			<view class="close_i my_flex" @click="closeInfo">
				<image src="../../static/c_i_icon.png"></image>
			</view>
			<view class="line"></view>
			<view class="info_body">
				<view class="title">{{detailsObj.title}}</view>
				<view v-html="detailsObj.content"></view>
			</view>
		</view>
		<view class="map_wrap">
			<map scale="13" :latitude="latitude" :longitude="longitude" id="mapid" :markers="markersList" @labeltap="clickLabel" @markertap="clickMarker"></map>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				zoneId: 0,
				typeId: 0,
				showInfo: false,
				tabIndex: 0,
				latitude: null,
				longitude: null,
				channel: [{
					id: 0,
					title: '全部',
					latitude: 22.270259,
					longitude: 113.563906
				}],
				radioCurrent: 0,
				selectType: 0,
				treeTypeList: [
					{title: '全部',id: 0, color: '#666'}
				],
				markersList: [],
				detailsObj: {},
				testmarkers: [
					{
						id: 1,
						latitude: 22.280262,
						longitude: 113.534924,
						width: 16,
						height: 20,
						label: {
							bgColor: '#2E52DC',
							content: '梅华城市公园',
							color: '#fff',
							padding: 6,
							borderRadius: 50,
							anchorX:  15,
							anchorY:  -25,
						},
						iconPath: '../../static/blue_icon.png',
					},
					{
						id: 2,
						latitude: 22.281157,
						longitude: 113.530902,
						width: 16,
						height: 20,
						label: {
							bgColor: '#FF6C2F',
							content: '香山湖公园',
							color: '#fff',
							padding: 6,
							borderRadius: 50,
							anchorX:  15,
							anchorY:  -25,
						},
						iconPath: '../../static/yellow_icon.png',
					},
					{
						id: 3,
						latitude: 22.279791,
						longitude: 113.532379,
						width: 16,
						height: 20,
						label: {
							bgColor: '#72C43E',
							content: '海滨公园',
							color: '#fff',
							padding: 6,
							borderRadius: 50,
							anchorX:  15,
							anchorY:  -25,
						},
						iconPath: '../../static/green_icon.png',
					}
				]
			};
		},
		onLoad() {
			this.latitude = this.channel[0].latitude
			this.longitude = this.channel[0].longitude
			this.GetMapPoint()
			this.getColumn()
			this.GetAreaTypeList()
		},
		methods: {
			// 切换子菜单
			tapClick(index,item) {
				this.markersList = []
				this.tabIndex = index
				this.latitude = Number(item.latitude)
				this.longitude = Number(item.longitude)
				this.zoneId = item.id
				this.GetMapPoint()
			},
			// 类别切换
			radioChange(e) {
				this.markersList = []
				// this.selectType = e.detail.value
				this.typeId = e.detail.value
				this.GetMapPoint()
			},
			// 获取点位
			GetMapPoint() {
				var that = this
				var params = {
					zone_id: this.zoneId,
					type_id: this.typeId,
				}
				this.$api.GetMapPoint(params).then(res => {
					that.markersList = res.data.lists.map(item => {
						return {
							id: item.id,
							latitude: item.latitude,
							longitude: item.longitude,
							width: 16,
							height: 20,
							label: {
								bgColor: item.color,
								content: item.title,
								color: '#fff',
								padding: 6,
								borderRadius: 50,
								anchorX:  15,
								anchorY:  -25,
							},
							iconPath: item.thumb,
						}
					})
					console.log(that.markersList);
				})
			},
			// 获取栏目详情
			getColumn() {
				var that = this
				that.$api.GetAreaZoneList({}).then(res => {
					if (res.data.status == 200) {
						this.channel =  this.channel.concat(res.data.list)
					}
				}).catch(err=>{
			        console.log(err)
			    })
			},
			// 植树类别
			GetAreaTypeList() {
				var that = this
				that.$api.GetAreaTypeList().then(res => {
					if (res.data.status == 200) {
						this.treeTypeList =  this.treeTypeList.concat(res.data.list)
					}
				})
			},
			GetPointInfo(id) {
				var that = this
				this.$api.GetPointInfo({id}).then(res => {
					console.log('xq',res);
					that.detailsObj = res.data.info
				})
			},
			clickMarker(e) {
				this.showInfo = true
				this.GetPointInfo(e.detail.markerId)
			},
			clickLabel(e) {
				this.showInfo = true
				this.GetPointInfo(e.detail.markerId)
			},
			closeInfo() {
				this.showInfo = false
				this.detailsObj = null
			}
		}
	}
</script>

<style lang="scss" scoped>
	.map_wrap {
		width: 100%;
		height: 100vh;
		.map_wrap {
			height: calc(100% - 80rpx);
		}
		#mapid {
			width: 100%;
			height: 100%;
		}
		.type_wrap {
			background: rgba(255, 255, 255, 0.9);
			padding: 20rpx;
			border-top-left-radius: 20rpx;
			border-bottom-left-radius: 20rpx;
			position: absolute;
			right: 0;
			top: 110rpx;
			z-index: 999;
			.type_item {
				font-size: 24rpx;
				radio {
					transform:scale(0.7)
				}
			}
		}
		.info_wrap {
			width: 86%;
			height: 84%;
			position: absolute;
			left: 7%;
			top: 160rpx;
			background: #fff;
			z-index: 1000;
			border-radius: 18rpx;
			.close_i {
				position: absolute;
				right: -8rpx;
				top: -20rpx;
				background: #fff;
				border-radius: 50%;
				justify-content: center;
				image {
					width: 45rpx;
					height: 45rpx;
				}
			}
			.line {
				width: 100%;
				background-image: linear-gradient(to right, #81dec3, #57c3a9);
				height: 50rpx;
				border-top-left-radius: 18rpx;
				border-top-right-radius: 18rpx;
			}
			.info_body {
				height: calc(100% - 50rpx);
				padding: 26rpx;
				overflow-y: auto;
				p {
					font-size: 26rpx;
					img {
						max-width: 100%;
						margin: 20rpx auto;
					}
				}
				.title {
					font-weight: bold;
					text-align: center;
					margin-bottom: 26rpx;
				}
			}
		}
	}
</style>
