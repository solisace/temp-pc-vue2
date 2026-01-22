import JSEncrypt from 'jsencrypt';

// 全局加密实例（避免重复创建，提升性能）

let encryptInstance = null;
/**
* 初始化加密实例（加载公钥）
* @param {string} publicKey - RSA 公钥
*/

export function initEncrypt(publicKey) {
    if (!publicKey) {
        console.error('RSA 公钥为空，加密初始化失败！');
        return false;
    }

    encryptInstance = new JSEncrypt();
    encryptInstance.setPublicKey(publicKey); // 加载公钥
    return true;
}

/**
* RSA 加密方法
* @param {string} data - 需要加密的数据（如密码）
* @returns {string} 加密后的字符串（失败返回空）
*/

export function rsaEncrypt(data) {
    if (!encryptInstance || !data) {
        console.error('加密实例未初始化或数据为空！');
        return '';
    }
    // 加密（jsencrypt 自动处理长字符串分段加密）
    return encryptInstance.encrypt(data) || '';
}