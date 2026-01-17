const crypto = require('crypto'); // 引入加密模块

// 你的配置信息
const config = {
    token: 'mySuperSecretToken123', // 必须与微信后台填写的Token一致
    appId: 'wx30eac4ae3bb2dd3c',   // 你的AppID
    appSecret: '7d8f2221e2f58aa4d6e847ed225b37e9' // 你的AppSecret
};

// 主处理函数 (假设是 Express 路由或云函数入口)
exports.main = async (req, res) => {
    // 1. 获取微信发送的参数
    // 注意：不同的云环境获取 query 的方式可能不同，这里以 Express/通用对象为例
    const { signature, timestamp, nonce, echostr } = req.query;

    // 2. 字典序排序
    const token = config.token;
    const tmpArr = [token, timestamp, nonce];
    tmpArr.sort();

    // 3. 拼接字符串并进行 SHA1 加密
    const tmpStr = tmpArr.join('');
    const shasum = crypto.createHash('sha1');
    shasum.update(tmpStr);
    const shaResult = shasum.digest('hex');

    // 4. 对比签名
    if (shaResult === signature) {
        // 验证成功，必须原样返回 echostr
        console.log('微信验证成功');
        // 注意：有些云函数需要 return echostr，有些需要 res.send(echostr)
        return echostr; 
        // 如果是 Express: res.send(echostr);
    } else {
        // 验证失败
        console.error('微信验证失败');
        return 'Error';
    }
};