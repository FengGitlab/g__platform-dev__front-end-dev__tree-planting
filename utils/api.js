import { how } from "./request.js"
export default {
	// 登录接口 
	wxAppLogin(params) {
		return how('/api/miniprogram/wxAppLogin', params, "post")
	},
	// 栏目
	getChannelList(params) {
		return how('/api/common/getChannelList', params, "get")
	},
	// 文章列表
	getContentList(params) {
		return how('/api/common/getContentList', params, "get")
	},
	// 文章详情
	getContent(params) {
		return how('/api/common/getContent', params, "get")
	},
	// 首页轮播
	getCarouselImage(params) {
		return how('/api/common/getCarouselImage', params, "get")
	},
	// 责任介绍
	getIntroduce(params) {
		return how('/api/common/getIntroduce', params, "get")
	},
	// 线下活动列表
	GetBookItemList(params) {
		return how('/api/book/GetBookItemList', params, "get")
	},
	// 活动详情
	GetBookItemDetail(params) {
		return how('/api/book/GetBookItemDetail', params, "get")
	},
	// 活动报名 
	CreateBookRecord(params) {
		return how('/api/book/CreateBookRecord', params, "post")
	},
	// 我的报名
	GetMyBookRecord(params) {
		return how('/api/book/GetMyBookRecord', params, "get")
	},
	// 我的报名详情 
	GetMyBookCode(params) {
		return how('/api/book/GetMyBookCode', params, "post")
	},
	// 区域
	GetArea(params) {
		return how('/api/book/GetArea', params, "get")
	},
	// 树木种类
	GetTreeType(params) {
		return how('/api/book/GetTreeType', params, "get")
	},
	// 云植树报名
	CreateTreeRecord(params) {
		return how('/api/book/CreateTreeRecord', params, "post")
	},
	// 云植树报名详情
	GetTreeRecord(params) {
		return how('/api/book/GetTreeRecord', params, "post")
	},
	// 图集
	GetTreeImage(params) {
		return how('/api/book/GetTreeImage', params, "post")
	},
	// 申请核销员
	ApplyHx(params) {
		return how('/api/book/ApplyHx', params, "post")
	},
	// 核销
	Hx(params) {
		return how('/api/book/Hx', params, "post")
	},
	// 更新信息
	UpdateUserInfo(params) {
		return how('/api/miniprogram/UpdateUserInfo', params, "post")
	},
	// 个人信息
	GetUserInfo(params) {
		return how('/api/miniprogram/GetUserInfo', params, "post")
	},
	// 上传文件 
	UploadFile(params) {
		return how('/api/miniprogram/UploadFile', params, "post")
	},
	// 地图地区
	GetAreaZoneList(params) {
		return how('/api/map/GetAreaZoneList', params, "get")
	},
	// 植树类型
	GetAreaTypeList(params) {
		return how('/api/map/GetAreaTypeList', params, "get")
	},
	// 地图点集合
	GetMapPoint(params) {
		return how('/api/map/GetMapPoint', params, "get")
	},
	// 地图点详情
	GetPointInfo(params) {
		return how('/api/map/GetPointInfo', params, "get")
	},
	// 取消报名
	CancelBooking(params) {
		return how('/api/book/CancelBooking', params, "post")
	},
}