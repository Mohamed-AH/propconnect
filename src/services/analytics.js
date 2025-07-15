// Google Analytics tracking functions

export const trackEvent = (action, category, label, value) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

export const trackPageView = (url) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'YOUR_GA_ID', {
      page_path: url,
    });
  }
};

export const trackFormSubmission = (formName) => {
  trackEvent('form_submit', 'engagement', formName);
};

export const trackButtonClick = (buttonName) => {
  trackEvent('click', 'button', buttonName);
};