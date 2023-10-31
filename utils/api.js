import { how } from "./request.js"
export default {
	// 登录接口 
	wxAppLogin(params) {
		return how('/api/index/mp_login', params, "get")
	},
	// 栏目列表
	getCatsList(params) {
		return how('/api/cats/list', params, "get")
	},
	// 责任介绍
	getIntroduce(params) {
		return how('/api/jinzexingshi/list', params, "get")
	},
	// 活动列表
	getActivityList(params) {
		return how('/api/activity/list', params, "get")
	},
	// 活动详情
	getActivityDetail(params) {
		return how('/api/activity/detail', params, "get")
	},
	// 活动报名 
	CreateActivityEnroll(params) {
		return how('/api/activity/enroll', params, "post")
	},
	// 我的报名
	GetMyBookRecord(params) {
		return how('/api/book/GetMyBookRecord', params, "get")
	},
	// 取消报名
	cancelEnroll(params) {
		return how('/api/activity/cancel_enroll', params, "get")
	},
	// 我的报名列表
	myEnrollList(params) {
		return how('/api/activity/my_enroll_list', params, "get")
	},
	// 报名详情
	myEnrollDetail(params) {
		return how('/api/activity/my_enroll_detail', params, "get")
	},
	// 尽责排行榜
	rankingList(params) {
		return how('/api/activity/ranking_list', params, "get")
	},
	// 申请核销员
	bindAdmin(params) {
		return how('/api/activity/bind_admin', params, "get")
	},
	// 扫码后获取券码信息
	codeInfo(params) {
		return how('/api/activity/code_info', params, "get")
	},
	// 校验是否是活动管理员
	checkAdminRole(params) {
		return how('/api/activity/check_admin_role', params, "get")
	},
	// 核销/签到
	verify(params) {
		return how('/api/activity/verify', params, "get")
	},
	// 更新信息
	UpdateUserInfo(params) {
		return how('/api/my/update_info', params, "post")
	},
	// 个人信息
	GetUserInfo(params) {
		return how('/api/my/index', params, "get")
	},
	// 上传文件 
	UploadFile(params) {
		return how('/api/upload/upload', params, "post")
	},
	// 景点列表
	getScenicList(params) {
		return how('/api/scenic/list', params, "get")
	},
	// 景点详情
	getScenicDetail(params) {
		return how('/api/scenic/detail', params, "get")
	},
	// 景点打卡范围
	getScenicCheckinDistance(params) {
		return how('/api/scenic/checkin_distance', params, "get")
	},
	// 景点打卡
	getScenicCheckin(params) {
		return how('/api/scenic/checkin', params, "post")
	},
	// 植树地图点列表
	getTreeMapList(params) {
		return how('/api/tree_map/list', params, "get")
	},
	// 植树地图点详情
	getTreeMapDetail(params) {
		return how('/api/tree_map/detail', params, "get")
	},
	// 植树地图点类型
	getTreeMapTypes(params) {
		return how('/api/tree_map/types', params, "get")
	},
	// 植树地图区域
	getTreeMapAreas(params) {
		return how('/api/tree_map/areas', params, "get")
	},
	// 我的打卡列表
	myCheckinList(params) {
		return how('/api/scenic/my_checkin_list', params, "get")
	},
	// 通用详情请求
	myPublicDetail(type,params) {
		return how('/api/'+type+'/detail', params, "get")
	},
	// 通用列表请求
	myPublicList(type,params) {
		return how('/api/'+type+'/list', params, "get")
	},
	// 古树名木分类
	getTreeType(params){
		return how('/api/famous_tree/types', params, "get")
	},
	// 自然保护地分类
	getNaturalTree(params){
		return how('/api/natural/types', params, "get")
	},
	// 野生动物分类
	getAnimalType(params){
		return how('/api/animal/types', params, "get")
	},
	// 百团大战区域
	getBtdzAreas(params){
		return how('/api/baituandazhan/areas', params, "get")
	},
	// 大家说提交数据
	djsSubmit(params){
		return how('/api/dajiashuo/submit', params, "post")
	},
	// 大家说统计数据
	getDjsInfo(params){
		return how('/api/dajiashuo/info', params, "get")
	},
	// 野生动物分类
	getRedGreenType(params){
		return how('/api/red_green/types ', params, "get")
	},
	// 认养分类
	getClockinType(params){
		return how('/api/clockin_activity/type', params, "get")
	},
	// 认种认养报名
	clockinActivityEnroll(params) {
		return how('/api/clockin_activity/enroll', params, "post")
	},
	// 我的认养详情
	getMyEnrollDetail(params){
		return how('/api/clockin_activity/my_enroll_detail', params, "get")
	},
	// 认养是否报名
	getCheckEnroll(params){
		return how('/api/clockin_activity/check_enroll', params, "get")
	},
	// 认种认养打卡
	clockinActivityClockin(params) {
		return how('/api/clockin_activity/clockin', params, "post")
	},
	// 检查今天认种认养是否打卡打卡
	checkClockin(params) {
		return how('/api/clockin_activity/check_clockin', params, "get")
	},
	// 打卡列表
	getClockinList(params) {
		return how('/api/clockin_activity/clockin_list', params, "get")
	},
	// 我的认种认养报名列表
	myClockinEnrollList(params) {
		return how('/api/clockin_activity/my_enroll_list', params, "get")
	},
	// 认中认养详情
	getDetail(params){
		return how('/api/clockin_activity/detail', params, "get")
	},
}