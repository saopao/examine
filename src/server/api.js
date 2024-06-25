import request from './request';

// 登录
export function login(data) {
    return request({
        'url': '/user/public/login',
        'method': 'post',
        data,
    });
}

// 商家列表
export function merchantList(data) {
    return request({
        'url': '/merchant/page',
        'method': 'post',
        data,
    });
}

// 筛选列表 
export function searchList(data) {
    return request({
        'url': '/merchant/search/list',
        'method': 'get',
        data,
    });
}

// 商家详情
export function merchantDetail(data) {
    return request({
        'url': '/merchant/detail',
        'method': 'get',
        data,
    });
}

// 商家图片列表 
export function merchantImages(data) {
    return request({
        'url': '/merchant/images/list',
        'method': 'get',
        data,
    });
}

// 上传图片
export function uploadFile(data) {
    return request({
        'url': '/file/upload',
        'method': 'post',
        data,
    });
}