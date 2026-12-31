import { router } from 'expo-router';

export type TabHref = '/menu' | '/cart' | '/orders' | '/profile';

// Closes any page open on top of the tabs, such as a dish or checkout, before switching tab
export const openTab = (href: TabHref) => {
  if (router.canDismiss()) {
    router.dismissTo(href);
  } else {
    router.navigate(href);
  }
};

// Pages opened directly from a link have nothing to go back to, so fall back to the menu
export const goBack = () => {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/menu');
  }
};
