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
			if(p.type){
				this.link = 'https://zhtree.zhrct.com/web/p_content.html?id='+p.id+'&token='+uni.getStorageSync('access_token')+'&type='+p.type
			}else{
				this.link = 'https://zhtree.zhrct.com/web/content.html?id='+p.id+'&token='+uni.getStorageSync('access_token')
			}
			
		}
	}
</script>

<style lang="scss">

</style>
