export default {
  async fetch(request, env, ctx) {
    // List: https://developers.cloudflare.com/workers/runtime-apis/request/#incomingrequestcfproperties
    const info = Object.assign({}, request.cf);

    delete info.pagesHostName;

    const pathname = new URL(request.url).pathname;
    const isFull = pathname === '/full' || pathname.startsWith('/full/');

    if (!isFull) {
      for (const k of Object.keys(info)) {
        if (/^(tls|request|verified)/.test(k)) {
          delete info[k];
        }
      }
    }

    const result = {
      hostname: request.headers.get('Host'),
      clientIp: request.headers.get('CF-Connecting-IP'),
      ...info
    };

    return new Response(JSON.stringify(result, null, 0), {
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      }
    });
  }
};
