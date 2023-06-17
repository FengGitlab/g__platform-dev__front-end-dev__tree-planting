<template>
	<view class="map_wrap">
		<view class="my_flex nav">
			<view @click="tapClick(index,item)" v-for="(item,index) in channel" :key="index"
				:class="[tabIndex == index ? 'active': '']">
				{{item.title}}
			</view>
		</view>
		<!-- 选择类别 -->
		<view class="type_wrap">
			<radio-group @change="radioChange">
				<label class="my_flex type_item" v-for="(item,index) in treeTypeList" :key="index">
					<view>
						<radio :value="item.id" :checked="index === radioCurrent" :color="item.back_color" />
					</view>
					<view :style="{color: item.back_color}">{{item.title}}</view>
				</label>
			</radio-group>
		</view>
		<!-- 介绍弹框 -->
		<view class="info_wrap" v-if="showInfo">
			<view class="info_top">
				<view class="title">{{detailsObj.title}}</view>
				<view class="close_i my_flex" @click="closeInfo">
					<image src="https://oss.zhrct.com/hdres/tree/c_i_icon.png"></image>
				</view>
			</view>
			<view class="info_in" v-html="detailsObj.introduce">
			</view>
			<view class="line"></view>
			<view class="info_buts my_flex">
				<view class="but dk" @click="getScenicCheckin(detailsObj)">
					打卡
				</view>
				<view class="but dh" @click="$utils.setLocation(detailsObj)">
					导航
				</view>
			</view>
		</view>
		<view class="map_wrap">
			<map scale="13" :latitude="latitude" :longitude="longitude" id="mapid" :markers="markersList"
				@labeltap="clickLabel" @markertap="clickMarker"></map>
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
				distance: 0,
				channel: [{
					id: 0,
					title: '全部',
					location: '22.270259,113.563906'
				}],
				radioCurrent: 0,
				selectType: 0,
				treeTypeList: [{
					title: '全部',
					id: 0,
					color: '#666'
				}],
				markersList: [],
				detailsObj: {},
				testmarkers: [{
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
							anchorX: 15,
							anchorY: -25,
						},
						iconPath: 'https://oss.zhrct.com/hdres/tree/blue_icon.png',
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
							anchorX: 15,
							anchorY: -25,
						},
						iconPath: 'https://oss.zhrct.com/hdres/tree/yellow_icon.png',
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
							anchorX: 15,
							anchorY: -25,
						},
						iconPath: 'https://oss.zhrct.com/hdres/tree/green_icon.png',
					}
				]
			};
		},
		onLoad(e) {
			this.latitude = this.channel[0].location.split(',')[0]
			this.longitude = this.channel[0].location.split(',')[1]
			this.GetMapPoint()
			this.getColumn()
			this.GetAreaTypeList()
			this.$utils.getSetting()
			if(e.name){
				uni.setNavigationBarTitle({
					title: e.name
				})
			}
		},
		methods: {
			// 切换子菜单
			tapClick(index, item) {
				this.markersList = []
				this.tabIndex = index
				this.latitude = Number(item.location.split(',')[0])
				this.longitude = Number(item.location.split(',')[1])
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
				this.$api.getTreeMapList(params).then(res => {
					that.markersList = res.data.data.list.map(item => {
						return {
							id: item.id,
							latitude: item.location.split(',')[0],
							longitude: item.location.split(',')[1],
							width: 16,
							height: 20,
							label: {
								bgColor: item.type.back_color,
								content: item.title,
								color: '#fff',
								padding: 6,
								borderRadius: 50,
								anchorX: 15,
								anchorY: -25,
							},
							iconPath: item.type.thumb,
						}
					})
					console.log(that.markersList);
				})
			},
			// 获取栏目详情
			getColumn() {
				var that = this
				that.$api.getTreeMapAreas({}).then(res => {
					if (res.data.code == 200) {
						that.channel = that.channel.concat(res.data.data)
					}
				}).catch(err => {
					console.log(err)
				})
			},
			// 植树类别
			GetAreaTypeList() {
				var that = this
				that.$api.getTreeMapTypes().then(res => {
					if (res.data.code == 200) {
						this.treeTypeList = this.treeTypeList.concat(res.data.data)
					}
				})
			},
			GetPointInfo(id) {
				var that = this
				this.$api.getTreeMapDetail({
					id
				}).then(res => {
					console.log('xq', res);
					that.detailsObj = res.data.data
				})
			},
			clickMarker(e) {
				this.showInfo = true
				this.GetPointInfo(e.detail.markerId)
				this.getScenicCheckinDistance(e.detail.markerId)
			},
			clickLabel(e) {
				this.showInfo = true
				this.GetPointInfo(e.detail.markerId)
				this.getScenicCheckinDistance(e.detail.markerId)
			},
			closeInfo() {
				this.showInfo = false
				this.detailsObj = null
			},
			//打卡距离
			getScenicCheckinDistance(id) {
				var that = this
				this.$api.getScenicCheckinDistance({
					id
				}).then(res => {
					console.log('距离', res);
					that.distance = res.data.data
				})
			},
			//打卡
			getScenicCheckin(item){
				uni.navigateTo({
					url: "/pages/map/clock/clock?id="+item.id
				})
				return
				var that = this
				wx.getLocation({
					type: 'gcj02',
					success(res) {
						var latAndLon = {
							mylog: res.longitude,
							mylat: res.latitude
						}
						var valueMap = that.$utils.getDistance(latAndLon.mylat, latAndLon.mylog, item.location.split(',')[0], item.location.split(',')[1])
						if (valueMap > that.distance) {
							uni.showModal({
								title: '温馨提示',
								content: '您不在打卡范围',
								showCancel: false,
								confirmText: "确定",
								success(res) {
								}
							})
							return
						}else{
							uni.navigateTo({
								url: "/pages/map/clock/clock?id="+item.id
							})
						}	
					},
					fail: (res) => {
					}
				})
				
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
					transform: scale(0.7)
				}
			}
		}

		.info_wrap {
			width: 86%;
			min-height: 200rpx;
			position: absolute;
			left: 7%;
			bottom: 80rpx;
			background: #fff;
			z-index: 1000;
			border-radius: 18rpx;
			padding: 30rpx 30rpx 20rpx;

			.info_top {
				width: 100%;
				display: flex;
				align-items: flex-start;
				justify-content: space-between;

				.title {
					width: calc(100% - 70rpx);
				}

				.close_i {
					justify-content: center;
					border-radius: 50%;
					width: 45rpx;
					height: 45rpx;

					image {
						width: 45rpx;
						height: 45rpx;
					}
				}
			}

			.info_in {
				font-size: 24rpx; 
				color: #7f7f7f;
			}

			.line {
				width: 100%;
				border-top: 1px dotted #7f7f7f;
				margin: 20rpx 0px;
			}

			.info_buts {
				width: 100%;
				justify-content: space-between;

				.but {
					width: 45%;
					height: 60rpx;
					text-align: center;
					line-height: 60rpx;
					color: #fff;
					border-radius: 10rpx;
				}

				.dk {
					background-color: #24a956;
				}

				.dh {
					background-color: #1e8fef;
				}
			}
		}
	}
</style>
