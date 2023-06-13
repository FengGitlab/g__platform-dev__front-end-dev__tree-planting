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
			console.log('p.link',p.link)
			this.link = p.link
		}
	}
</script>

<style lang="scss">

</style>
