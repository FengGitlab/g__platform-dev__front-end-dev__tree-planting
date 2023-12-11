<template>
	<view>
		<web-view :src="link"></web-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				link: '',
				id: '',
				type: '',
			};
		},
		onLoad(p) {
			if(p.type){
				this.link = 'https://zhtree.zhrct.com/web/p_content.html?id='+p.id+'&token='+uni.getStorageSync('access_token')+'&type='+p.type
			}else{
				this.link = 'https://zhtree.zhrct.com/web/content.html?id='+p.id+'&token='+uni.getStorageSync('access_token')
			}
			
		},
		onShareAppMessage() {
			return {
				imageUrl: '',
				title: '详情分享',
				path: 'pages/h5/content?id='+id+'&type='+type,
			}
		},
	}
</script>

<style lang="scss">

</style>
