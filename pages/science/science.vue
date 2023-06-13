<template>
	<view class="science_wrap">
		<view class="my_flex nav">
			<view @click="tapClick(index)" v-for="(item,index) in channel" :key="index"  :class="[tabIndex == index ? 'active': '']">
				{{item.name}}
			</view>
		</view>
		<!-- 列表 -->
		<swiper :autoplay="false" :current="tabIndex" :interval="7000" style="flex: 1;" @change="onswiperchange">
			<swiper-item v-for="(item,index) in channel" :key="index">
				<view style="flex: 1; position: absolute;left: 0;top: 0;right: 0;bottom: 0;">
					<scroll-view @scrolltolower="scrolltolower" class="listview" scroll-y="true" style="flex: 1;">
						<scienceList :typeid="item.id" :ref="'page' + index" />
					</scroll-view>
				</view>
			</swiper-item>
		</swiper>
	</view>
</template>

<script>
	import scienceList from '../science/science-list.vue'
	export default {
		data() {
			return {
				tabIndex: 0,
				pageList: [], //列表子组件集合
				channel: [],
				allItem: [{
					id: 0,
					name: '全部'
				}]
			}
		},
		components: {
			scienceList
		},
		onLoad() {
			this.getColumn()
		},
		methods: {
			// 滑动切换列表
			onswiperchange (e) {
				let index = e.target.current || e.detail.current;
				// 防止点击tab执行两次列表接口
				if (this.tabIndex === index) {
				  return;
				}
				this.switchTab(index);
			},
			// 切换子菜单
			tapClick(index) {
				this.switchTab(index)
			},
			switchTab(index) {
				if (this.pageList[index].newsList.length === 0) {
				  this.loadTabData(index);
				}
				this.tabIndex = index;
			},
			loadTabData(index) {
			  this.pageList[index].getList();
			},
			// 获取栏目详情
			getColumn() {
				var that = this
				that.$api.getChannelList({}).then(res => {
					if (res.data.status == 200) {
						this.channel =  this.allItem.concat(res.data.data)
						// 列表子组件集合
						this.$nextTick(() => {
							for (let i = 0; i < this.channel.length; i++) {
								let item = this.$refs['page' + i]
								if (Array.isArray(item)) {
									this.pageList.push(item[0])
								} else {
									this.pageList.push(item)
								}
							}
							this.switchTab(this.tabIndex)
						})
					}
				}).catch(err=>{
                    console.log(err)
                })
			},
			// 触底事件 用于scroll-view组件
			scrolltolower() {
				this.pageList[this.tabIndex].moreNews();
			},
		}
	}
</script>

<style lang="scss" scoped>
	.science_wrap {
		height: 100vh;
		display: flex;
		flex-direction: column;
		.listview {
			position: absolute;
			left: 0;
			top: 0;
			right: 0;
			bottom: 0;
			display: flex;
		}
	}
</style>
