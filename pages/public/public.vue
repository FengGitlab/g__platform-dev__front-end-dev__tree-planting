<template>
	<view class="science_wrap">
		<view class="my_flex nav" v-if="type == 'famous_tree'||type == 'natural'||type == 'animal'||type == 'red_green'">
			<view @click="tapClick(index,item)" v-for="(item,index) in allItem" :key="index"
				:class="[tabIndex == index ? 'active': '']">
				{{type == 'clockin_activity'?item.name:item.title}}
			</view>
		</view>
		<view class="in_litem my_flex" v-for="(item,index) in pageList" :key="index" :class="item.is_end&&item.is_end==1?'show_in':''" @click="subBtn(item)">
			<image :src="item.thumb" mode="aspectFill"></image>
			<view class="in_info">
				<view class="title ov2">{{item.title}}</view>
				<view class="time" v-if="catid != 50">{{type == 'clockin_activity'||type == 'donation'?item.start_time:item.inputtime}}</view>
			</view>
		</view>
		<view class="empty_wrap" v-if="isNoData">
			<image style="width: 500rpx;" src="https://oss.zhrct.com/hdres/tree/emptyimg.png" mode="widthFix"></image>
		</view>
		<uni-load-more :status="status" :content-text="contentText" />
	</view>
</template>

<script>
	import auth from '../../components/auth/auth.vue'
	export default {
		data() {
			return {
				tabIndex: 0,
				pageList: [], //列表子组件集合
				channel: [],
				isNoData: false,
				pageIndex: 1,
				type: 'famous_tree',
				typeId: 0,
				title: '',
				catid:'',
				allItem: [{
					id: 0,
					title: '全部'
				}],
				contentText: {
					contentdown: '点击加载更多',
					contentrefresh: '加载中',
					contentnomore: '没有更多'
				},
				status: 'more'
			}
		},
		onLoad(e) {
			this.type = e.type
			console.log(e)
			if (e.title) {
				uni.setNavigationBarTitle({
					title: e.title
				})
			}
			if (e.catid) {
				this.catid = e.catid
			}
			switch (this.type) {
				case 'famous_tree':
					this.getTreeType()
					break;
				case 'natural':
					this.getNaturalTree()
					break;
				case 'animal':
					this.getAnimalType()
					break;
				case 'red_green':
					this.getRedGreenType()
					break;
				default:
					break;
			}
			this.myPublicList()
		},
		onReachBottom() {
			this.moreNews()
		},
		methods: {
			handleOk(e) {},
			subBtn(item) {
				if (item.link) {
					uni.navigateTo({
						url: '/pages/h5/h5?link=' + item.link
					})
				}else if(this.type == 'clockin_activity'){
					this.$api.getCheckEnroll({id:item.id}).then(res=>{
						console.log(res)
						if(res.data.data == 0){
							uni.navigateTo({
								url: "/pages/species/species?id=" + item.id
							})
						}else{
							uni.navigateTo({
								url: "/pages/species/clock?id="+res.data.data
							})
						}
					})
				}else if(this.type == 'donation'){
					uni.navigateTo({
						url: "/pages/contribution/contribution?id="+item.id
					})
				} else {
					uni.navigateTo({
						url: "/pages/h5/content?id=" + item.id+'&type='+this.type
					})
					// uni.navigateTo({
					// 	url: '/pages/public/content/content?type=' + this.type + '&id=' + item.id + '&title='+item.title
					// })
				}
			},
			// 切换子菜单
			tapClick(index, item) {
				this.pageList = []
				this.tabIndex = index
				this.typeId = item.id
				this.myPublicList()
			},
			// 古树名木分类
			getTreeType() {
				var that = this
				this.$api.getTreeType({}).then(res => {
					that.allItem = that.allItem.concat(res.data.data)
				})
			},
			// 自然保护地分类
			getNaturalTree() {
				var that = this
				this.$api.getNaturalTree({}).then(res => {
					that.allItem = that.allItem.concat(res.data.data)
				})
			},
		    // 野生动物分类
			getAnimalType(){
				var that = this
				this.$api.getAnimalType({}).then(res => {
					that.allItem = that.allItem.concat(res.data.data)
				})
			},
			// 红绿迳分类
			getRedGreenType(){
				var that = this
				this.$api.getRedGreenType({}).then(res => {
					that.allItem = that.allItem.concat(res.data.data)
				})
			},
			// 加载更多
			moreNews() {
				if (this.status == 'nomore') {
					return false
				}
				this.pageIndex++
				this.myPublicList()
			},
			myPublicList() {
				var that = this
				var params = {}
				if (this.type == 'famous_tree'||this.type == 'natural'||this.type == 'animal'||this.type == 'red_green') {
					params = {
						limit: 20,
						page: that.pageIndex,
						type_id: this.typeId
					}
				}else if(this.type == 'baituandazhan'){
					params = {
						limit: 20,
						page: that.pageIndex,
						catid: that.catid
					}
				} else {
					params = {
						limit: 20,
						page: that.pageIndex
					}
				}
				this.$api.myPublicList(that.type, params).then(res => {
					console.log('eeeeee', res);
					var list = res.data.data.list
					// 获取活动列表
					that.pageList = that.pageList.concat(list)
					that.isNoData = (that.pageList.length <= 0);
					if (list.length < 20) {
						this.status = 'nomore'
					} else {
						this.status = 'more'
					}
					uni.hideLoading()
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.science_wrap {
		height: 100vh;
		.nav {
			justify-content: space-between;
			margin-bottom: 30rpx;
		}

		.in_litem {
			width: 670rpx;
			background: #fff;
			padding: 20rpx;
			align-items: center;
			margin: 0px auto;
			margin-bottom: 20rpx;
			border-radius: 12rpx;
			box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.1);

			image {
				min-width: 210rpx;
				width: 210rpx;
				height: 140rpx;
				object-fit: cover;
				margin-right: 20rpx;
			}

			.title {
				margin-bottom: 16rpx;
			}

			.time {
				font-size: 24rpx;
				color: #999;
			}

			.in_info {
				min-width: calc(100% - 230rpx);
				height: 100%;
			}
		}
		.show_in{
			background: #d8d8d8;
		}
	}
</style>
