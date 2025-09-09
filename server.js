let http = require('http');
let url = require('url');


function start(route, handle){
    function onRequest(request, response) {
        let pathname = url.parse(request.url).pathname;
        let queryData = url.parse(request.url, true).query;

        route(pathname, handle, response,queryData.productId);  //루트한테 pathname을 넣어준다
    }

    http.createServer(onRequest).listen(8888); //서버만들기
}

exports.start = start;
