<script>
	export default {
		onLaunch: function() {
			//更新版本
			const that = this
			const updateManager = wx.getUpdateManager()
			updateManager.onCheckForUpdate(function(res) {
				if (res.hasUpdate) {

				}
			})
			updateManager.onUpdateReady(function() {
				wx.showModal({
					title: '更新提示',
					showCancel: false,
					content: '新版本已经准备好，是否重启应用？',
					success: function(res) {
						if (res.confirm) {
							// 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
							updateManager.applyUpdate()
						}
					}
				})
			})
			updateManager.onUpdateFailed(function() {
				wx.showModal({
					title: '新版本下载失败',
					showCancel: false,
					content: '新版本已经上线啦~，请您删除当前小程序，重新搜索打开哟~',
					success: function(res) {
					}
				})
			})
		},
		onShow: function() {
			console.log('App Show')
			uni.hideTabBar()
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	/*每个页面公共css */
	html, body {
		overflow-x: hidden;
		background: #fff;
		font-family: Microsoft Yahei,sans-serif;
		color: #333;
		font-size: 28rpx;
	}
	view {
		box-sizing: border-box;
	}
	uni-page-body {
		max-width: 480px;
		margin: 0 auto;
	}
	.my_flex {
		display: flex;
		align-items: center;
	}
	.ov2 {
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp:2;
		-webkit-box-orient: vertical;
	}
	.timeIcon {
		width: 24rpx;
		height: 24rpx;
		margin-right: 10rpx;
	}
	.empty_wrap {
		display: flex;
		justify-content: center;
	}
	.nav {
		width: 100%;
		height: 100rpx;
		border-top: 1px solid #ccc;
		border-bottom: 1px solid #dedede;
		padding: 0 40rpx;
		background: #fff;
		overflow-x: auto;
		box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.1);
	}
	.nav  view {
		min-width: 110rpx;
		text-align: center;
		flex-shrink: 0
	}
	.nav .active {
		color: #24aa56;
	}
</style>
