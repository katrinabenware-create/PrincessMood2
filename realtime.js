// GitHub Realtime hook (GitHub Next prototype) + BroadcastChannel fallback
let sendRealtime = () => {};
let subscribeRealtime = (fn) => {};

(function initRealtime(){
  if (window.RTGH && typeof window.RTGH.openChannel === 'function') {
    window.RTGH.openChannel('princess-mood').then((channel) => {
      channel.on('message', (data) => {
        try { subscriber(JSON.parse(data)); } catch {}
      });
      sendRealtime = (payload) => channel.send(JSON.stringify(payload));
      subscribeRealtime = (fn) => { subscriber = fn; };
    }).catch(() => setupBroadcast());
  } else {
    setupBroadcast();
  }

  function setupBroadcast(){
    const bc = new BroadcastChannel('princess-mood');
    bc.onmessage = (e) => subscriber(e.data);
    sendRealtime = (payload) => bc.postMessage(payload);
    subscribeRealtime = (fn) => { subscriber = fn; };
  }

  var subscriber = function(){};
})();
