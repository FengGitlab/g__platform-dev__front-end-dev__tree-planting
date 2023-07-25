<template>
	<view>
		<web-view :src="link"></web-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				link: ''
			};
		},
		onLoad(p) {
			this.link = 'https://zhtree.zhrct.com/web/details.html?id='+p.id+'&token='+uni.getStorageSync('access_token')	
		}
	}
</script>

<style lang="scss">

</style>
