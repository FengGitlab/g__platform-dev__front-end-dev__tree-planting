import store from '../store/index.js'
let baseURL = ''
// 	根据环境变量改变请求接口统一前缀
if (process.env.NODE_ENV === 'development') {
	baseURL = 'https://zhtree.zhrct.com' //	测试环境
} else {
	baseURL = 'https://zhtree.zhrct.com' //	开发环境
}

/** 
 * post方法，对应post请求 
 * @param {String} url [请求的url地址] 
 * @param {Object} params [请求时携带的参数] 
 */
export function how(url, params, method) {
	return new Promise((resolve, reject) => {
		const token = uni.getStorageSync('access_token');
		var headerTop = {}
		if (token) {
			headerTop = {
				'Accept': 'application/json',
				'Authorization': 'Bearer ' + token
			}
		} else {
			headerTop = {
				'Accept': 'application/json',
			}
		}
		uni.request({
			url: baseURL + url,
			data: params,
			header: headerTop,
			method: method,
			success: (response) => {
				if (response.statusCode === 200) {
					switch (response.data.code) {
						case 1:
							resolve(response)
							break
						case 0:
							uni.showToast({
								title: response.data.msg,
								icon: 'none',
								duration: 3000,
							});
							break
						case 3:
							store.commit('setAccessToken', '')
							uni.clearStorage();
							uni.showModal({
								title: '提示',
								content: '未授权，请登录',
								confirmText:'授权登录',
								success: function(res) {
									if (res.confirm) {
										uni.navigateTo({
											url: "/pages/login/login"
										})
									} else if (res.cancel) {
										// console.log('用户点击取消');
										uni.navigateBack({
											delta: 1
										});
									}
								}
							});
						default:
							resolve(response)
							break
					}

				} else {
					reject(response)
					showError(response.statusCode, response.data.message);
				}
				console.log('postresponse', response)
			},
			fail: (error) => {
				// if (error && error.response) {
				//     reject(error.response)
				//     showError(error.response);
				// }
				console.log('posterr', error)
				reject(error)
			},
		});
	})
}

/**
 * get方法，对应get请求
 * @param {String} url [请求的url地址]
 * @param {Object} params [请求时携带的参数]
 */
// export function get(url, params) {
//     return new Promise((resolve, reject) => {
// 		const token =  uni.getStorageSync('access_token');
//         uni.request({
//             url: baseURL + url,
//             data: params,
//             header: {
//                 'Accept': 'application/json',
//                 'Authorization': 'Bearer ' + token
//             },
//             method: "GET",
//             success: (response) => {
//                 if (response.statusCode === 200) {
//                     resolve(response)
//                 } else {
//                     reject(response)
//                     showError(response.statusCode, response.data.message);
//                 }
// 				console.log('getresponse',response)
//             },
//             fail: (error) => {
//                 // if (error && error.response) {
//                 //     reject(error.response)
//                 //     showError(error.response);
//                 // }
// 				console.log('geterr',error)
// 				reject(error)
//             }
//         });
//     })
// }

const showError = (error, message) => {
	let errorMsg = ''
	switch (error) {
		case 401:
			store.commit('setAccessToken', '')
			uni.clearStorage();
			uni.showModal({
				title: '提示',
				content: '未授权，请登录',
				confirmText:'授权登录',
				success: function(res) {
					if (res.confirm) {
						uni.navigateTo({
							url: "/pages/login/login"
						})
					} else if (res.cancel) {
						// console.log('用户点击取消');
						uni.navigateBack({
							delta: 1
						});
					}
				}
			});
			break
		case 400:
			errorMsg = '请求参数错误'
			break
		case 403:
			errorMsg = '跨域拒绝访问'
			break
		case 404:
			errorMsg = '请求地址不存在'
			break
		case 500:
			errorMsg = '服务器内部错误'
			break
		case 504:
			errorMsg = '请求超时'
			break
		default:
			errorMsg = message
			break
	}
	if (error !== 401) {
		setTimeout(function() {
			uni.showToast({
				title: errorMsg,
				icon: 'none',
				duration: 3000,
				// complete: function() {
				//     setTimeout(function() {
				//         uni.hideToast();
				//     }, 3000);
				// }
			});
		}, 0)
	}

}
