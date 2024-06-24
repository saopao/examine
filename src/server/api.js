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