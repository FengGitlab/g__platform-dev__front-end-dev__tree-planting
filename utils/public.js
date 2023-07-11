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
//获取时分秒
function getTime(type) {
	var date = new Date(); //获取当前时间
	var year = date.getFullYear(); //获取当前年份
	var month = date.getMonth() + 1; //获取当前月份
	var day = date.getDate(); //获取当前日期
	var hour = date.getHours(); //获取当前小时
	var minute = date.getMinutes(); //获取当前分钟
	var second = date.getSeconds(); //获取当前秒钟
	switch (type) {
		case 'year':
			return year
			break;
		case 'month':
			if (month < 10) {
				return year + '-0' + minute
			} else {
				return year + '-' + minute
			}
			break;
		case 'day':
			if (minute < 10) {
				if (second < 10) {
					return year + '-0' + month + '-0' + day
				} else {
					return year + '-0' + month + '-' + day
				}
			
			} else {
				if (second < 10) {
					return year + '-' + month + '-0' + day
				} else {
					return year + '-' + month + '-' + day
				}
			}
			return year + '-' + month + '-' + day
			break;
		case 'hour':
			return hour
			break;
		case 'minute':
			if (minute < 10) {
				return hour + ':0' + minute
			} else {
				return hour + ':' + minute
			}

			break;
		case 'second':
			if (minute < 10) {
				if (second < 10) {
					return hour + ':0' + minute + ':0' + second
				} else {
					return hour + ':0' + minute + ':' + second
				}

			} else {
				if (second < 10) {
					return hour + ':' + minute + ':0' + second
				} else {
					return hour + ':' + minute + ':' + second
				}
			}

			break;
		default:
			break;
	}
}
//转换字符串里的图片跟文字大小
function setImgAndText(text) {
	var newHtml = ''
	newHtml = text.replace(/(style=)/g, '')
	newHtml = newHtml ?
		newHtml.replace(
			/\<img/gi,
			'<img style="width:100%;height:auto;margin:10px auto;display:block; " class="so-img" '
		) :
		newHtml;
	console.log(newHtml)
	return newHtml
}

export default {
	goOut,
	setLocation,
	getSetting,
	getDistance,
	getTime,
	setImgAndText
} //导出
