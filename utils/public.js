//返回
function goOut() {
	uni.navigateBack({
		delta: 1
	});
}

function setLocation(item) {
	var latitude = item.location.split(',')[0];
	var longitude = item.location.split(',')[1];
	uni.openLocation({
		latitude: Number(latitude),
		longitude: Number(longitude),
		name: item.title,
		scale: 18
	})
}
/*判断是否已经授权定位权限 */
function getSetting() {
	uni.getSetting({
		success(res) {
			if (res.authSetting['scope.userLocation']) {} else {
				// 自动授权
				uni.authorize({
					scope: 'scope.userLocation',
					success() {
						//  获取用户的地理位置，
					},
					// 授权失败
					fail(err) {

					}
				})
			}
		}
	})
}
function getDistance(lat1, lng1, lat2, lng2) {
	if (lat1 > 0 && lng1 > 0 && lat2 > 0 && lng2 > 0) {
		var radLat1 = lat1 * Math.PI / 180.0;
		var radLat2 = lat2 * Math.PI / 180.0;
		var a = radLat1 - radLat2;
		var b = lng1 * Math.PI / 180.0 - lng2 * Math.PI / 180.0;
		var s = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(a / 2), 2) +
			Math.cos(radLat1) * Math.cos(radLat2) * Math.pow(Math.sin(b / 2), 2)));
		s = s * 6378.137; // EARTH_RADIUS;
		s = Math.round(s * 10000) / 10000;
		s = parseInt(s * 1000);
		if (isNaN(s)) {
			return 0;
		}
		return s;
	} else {
		return 0;
	}
}
export default {
	goOut,
	setLocation,
	getSetting,
	getDistance
} //导出
