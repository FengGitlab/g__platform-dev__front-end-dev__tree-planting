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
				id:''
			};
		},
		onLoad(p) {
			this.link = 'https://zhtree.zhrct.com/web/details.html?id='+p.id+'&token='+uni.getStorageSync('access_token')	
		},
		onShareAppMessage() {
			return {
				imageUrl: '',
				title: '详情分享',
				path: 'pages/h5/details?id='+id,
			}
		},
	}
</script>

<style lang="scss">

</style>
