const axios = require("axios");
const express = require('express');
const crypto = require('crypto');

const router = express.Router();

router.post('/create_payment', async (req, res) => {
 //https://developers.momo.vn/#/docs/en/aiov2/?id=payment-method
//parameters
const { amount, orderInfo } = req.body;
if (!amount || !orderInfo) {
    return res.status(400).json({ 
        message: "Thiếu amount hoặc orderInfo. Vui lòng kiểm tra lại dữ liệu gửi lên." 
    });
}


var accessKey = 'F8BBA842ECF85';
var secretKey = 'K951B6PE1waDMi640xX08PD3vg6EkVlz';
//var orderInfo = 'pay with MoMo';
var partnerCode = 'MOMO';
var redirectUrl = 'http://localhost:3000/payment-success';
const ipnUrl = redirectUrl;
//var ipnUrl = 'https://webhook.site/b3088a6a-2d17-4f8d-a383-71389a6c600b';
var requestType = "payWithMethod";
//var amount = '50000';
var orderId = partnerCode + new Date().getTime();
var requestId = orderId;
var extraData ='';
var orderGroupId ='';
var autoCapture =true;
var lang = 'vi';

//before sign HMAC SHA256 with format
//accessKey=$accessKey&amount=$amount&extraData=$extraData&ipnUrl=$ipnUrl&orderId=$orderId&orderInfo=$orderInfo&partnerCode=$partnerCode&redirectUrl=$redirectUrl&requestId=$requestId&requestType=$requestType
const rawSignature = `accessKey=${accessKey}&amount=${amount}&extraData=${extraData}&ipnUrl=${ipnUrl}&orderId=${orderId}&orderInfo=${orderInfo}&partnerCode=${partnerCode}&redirectUrl=${redirectUrl}&requestId=${requestId}&requestType=${requestType}`;

//var rawSignature = "accessKey=" + accessKey + "&amount=" + amount + "&extraData=" + extraData + "&ipnUrl=" + ipnUrl + "&orderId=" + orderId + "&orderInfo=" + orderInfo + "&partnerCode=" + partnerCode + "&redirectUrl=" + redirectUrl + "&requestId=" + requestId + "&requestType=" + requestType;
//puts raw signature
console.log("--------------------RAW SIGNATURE----------------")
console.log(rawSignature)
//signature
var signature = crypto.createHmac('sha256', secretKey)
    .update(rawSignature)
    .digest('hex');
console.log("--------------------SIGNATURE----------------")
console.log(signature)

//json object send to MoMo endpoint
// const requestBody = JSON.stringify({
//     partnerCode : partnerCode,
//     partnerName : "Test",
//     storeId : "MomoTestStore",
//     requestId : requestId,
//     amount : amount,
//     orderId : orderId,
//     orderInfo : orderInfo,
//     redirectUrl : redirectUrl,
//     ipnUrl : ipnUrl,
//     lang : lang,
//     requestType: requestType,
//     autoCapture: autoCapture,
//     extraData : extraData,
//     orderGroupId: orderGroupId,
//     signature : signature
// });
const requestBody = {
    partnerCode,
    partnerName: "Test",
    storeId: "MomoTestStore",
    requestId,
    amount,
    orderId,
    orderInfo,
    redirectUrl,
    ipnUrl,
    lang,
    requestType,
    autoCapture,
    extraData,
    orderGroupId: '',
    signature
};
//opption axios 
const options = {
    method: "POST",
    url: "https://test-payment.momo.vn/v2/gateway/api/create",
    headers: { 'Content-Type': 'application/json' },
    data: {
        partnerCode,
        partnerName: "Test",
        storeId: "MomoTestStore",
        requestId,
        amount,
        orderId,
        orderInfo,
        redirectUrl,
        ipnUrl,
        lang,
        requestType,
        autoCapture,
        extraData,
        orderGroupId,
        signature
    }
};

// let result;
try {
    const result = await axios.post("https://test-payment.momo.vn/v2/gateway/api/create", requestBody, {
        headers: { 'Content-Type': 'application/json' }
    });

    if (result.data && result.data.payUrl) {
        return res.status(200).json({ payUrl: result.data.payUrl });
    } else {
        console.error("MoMo response không có payUrl:", result.data);
        return res.status(500).json({ message: "Lỗi khi nhận đường dẫn thanh toán từ MoMo." });
    }
} catch (error) {
    console.error("Lỗi gửi yêu cầu MoMo:", error.response ? error.response.data : error.message);
    return res.status(500).json({
        statusCode: 500,
        message: "Lỗi tạo thanh toán, không thể kết nối đến MoMo"
    });
}
// try{
//     result = await axios(options);
//     return res.status(200).json(result.data);
// }catch(error){
//     return res.status(500).json({
//         statusCode: 500,
//         message: "thua luon "
//     })
// }
})
module.exports = router;
