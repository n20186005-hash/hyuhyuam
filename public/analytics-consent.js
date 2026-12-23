(() => {
  const key = 'hyuhyuam-analytics-consent';
  const measurementId = 'G-HXM22WWPKP';
  const origin = window.location.origin;
  let frame;
  let frameReady = false;
  let pageRecorded = false;
  let pageActive = true;
  let storageFailed = false;

  function consentGranted() {
    if (storageFailed) return false;
    try {
      return localStorage.getItem(key) === 'granted';
    } catch {
      return false;
    }
  }

  function removeFrame() {
    if (!frame) return;
    const child = frame.contentWindow;
    try {
      if (child) child['ga-disable-' + measurementId] = true;
    } catch {
      // Removal still drops a frame that has changed origin.
    }
    frame.remove();
    frame = undefined;
    frameReady = false;
  }

  function clearAnalyticsCookies() {
    for (const name of ['_ga', '_ga_' + measurementId.slice(2)]) {
      const expired = name + '=; Max-Age=0; Path=/';
      document.cookie = expired;
      if (location.hostname === 'hyuhyuam.com' || location.hostname.endsWith('.hyuhyuam.com')) {
        document.cookie = expired + '; Domain=hyuhyuam.com';
      }
    }
  }

  function reconcile() {
    if (!consentGranted()) {
      removeFrame();
      clearAnalyticsCookies();
      return;
    }
    if (!pageActive || document.hidden || !document.body.hasAttribute('data-analytics-page') || frame) return;
    frame = document.createElement('iframe');
    frame.hidden = true;
    frame.tabIndex = -1;
    frame.title = 'Analytics';
    frame.setAttribute('aria-hidden', 'true');
    frame.referrerPolicy = 'no-referrer';
    frame.src = '/analytics-frame/';
    document.body.append(frame);
  }

  window.addEventListener('message', (event) => {
    if (!frame || event.origin !== origin || event.source !== frame.contentWindow ||
        event.data !== 'hyuhyuam:analytics-ready') return;
    if (!pageActive || !consentGranted()) {
      reconcile();
      return;
    }
    frameReady = true;
    event.source.postMessage({ type: 'hyuhyuam:analytics-start', recordPage: !pageRecorded }, origin);
    pageRecorded = true;
  });
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) reconcile();
  });
  window.addEventListener('hyuhyuam:analytics-consent', (event) => {
    storageFailed = event.detail === 'storage-error';
    reconcile();
  });
  window.addEventListener('pagehide', () => {
    pageActive = false;
    removeFrame();
  });
  window.addEventListener('pageshow', () => {
    pageActive = true;
    reconcile();
  });
  window.addEventListener('online', () => {
    if (!frameReady) removeFrame();
    reconcile();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) reconcile();
  });
  reconcile();
})();
