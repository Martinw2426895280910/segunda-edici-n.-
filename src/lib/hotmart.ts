export const HOTMART_OFFER_ID = '2o78hypo';
const HOTMART_SCRIPT_SRC =
  'https://checkout.hotmart.com/lib/hotmart-checkout-elements.js';

interface HotmartCheckoutElements {
  init: (
    type: 'overlayCheckout',
    config: { off: string }
  ) => {
    attach: (selector: string) => void;
  };
}

declare global {
  interface Window {
    checkoutElements?: HotmartCheckoutElements;
  }
}

let scriptPromise: Promise<HotmartCheckoutElements | null> | null = null;
let initializedElements: ReturnType<HotmartCheckoutElements['init']> | null =
  null;

export function loadHotmartCheckout(): Promise<HotmartCheckoutElements | null> {
  if (typeof window === 'undefined') {
    return Promise.resolve(null);
  }

  if (window.checkoutElements) {
    return Promise.resolve(window.checkoutElements);
  }

  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${HOTMART_SCRIPT_SRC}"]`
    );

    if (existing) {
      if (window.checkoutElements) {
        resolve(window.checkoutElements);
        return;
      }
      existing.addEventListener('load', () => {
        resolve(window.checkoutElements ?? null);
      });
      existing.addEventListener('error', () => {
        scriptPromise = null;
        resolve(null);
      });
      return;
    }

    const script = document.createElement('script');
    script.src = HOTMART_SCRIPT_SRC;
    script.async = true;
    script.onload = () => {
      resolve(window.checkoutElements ?? null);
    };
    script.onerror = () => {
      scriptPromise = null;
      resolve(null);
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}

export async function attachHotmartButton(
  selector: string,
  offerId: string = HOTMART_OFFER_ID
): Promise<boolean> {
  const sdk = await loadHotmartCheckout();
  if (!sdk) {
    return false;
  }

  try {
    if (!initializedElements) {
      initializedElements = sdk.init('overlayCheckout', { off: offerId });
    }
    initializedElements.attach(selector);
    return true;
  } catch {
    try {
      const elements = sdk.init('overlayCheckout', { off: offerId });
      elements.attach(selector);
      return true;
    } catch {
      return false;
    }
  }
}
