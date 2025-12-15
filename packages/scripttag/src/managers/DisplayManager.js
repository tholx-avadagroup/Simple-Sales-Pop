import {insertAfter} from '../helpers/insertHelpers';
import {render} from 'preact';
import React from 'preact/compat';
import NotificationPopup from '../components/NotificationPopup/NotificationPopup';

export default class DisplayManager {
  constructor() {
    this.notifications = [];
    this.settings = {};
    this.intervalId = null;
    this.displayedCount = 0;
    this.currentIndex = 0;
  }
  async initialize({notifications, settings}) {
    this.notifications = notifications;
    this.settings = settings;
    if (!this.shouldShowForDevice() || this.isUrlExcluded()) {
      // return;
    }

    const container = this.insertContainer();
    this.applyPosition(container);

    const {firstDelay = 0, popsInterval = 0} = this.settings;
    setTimeout(() => {
      this.showNext();
      this.intervalId = setInterval(() => this.showNext(), popsInterval * 1000);
    }, firstDelay * 1000);
  }

  fadeOut() {
    const container = document.querySelector('#Avada-SalePop');
    container.innerHTML = '';
  }

  display({notification}) {
    const container = document.querySelector('#Avada-SalePop');
    const formattedNotification = this.formatNotification(notification);
    render(<NotificationPopup {...formattedNotification} />, container);

    const {displayDuration = 0} = this.settings;
    setTimeout(() => this.fadeOut(), displayDuration * 1000);
  }

  showNext() {
    const {maxPopsDisplay = 0} = this.settings;
    if (this.displayedCount >= maxPopsDisplay || !this.notifications.length) {
      clearInterval(this.intervalId);
      return;
    }

    const notification = this.notifications[this.currentIndex];
    this.display({notification});

    this.displayedCount += 1;
    this.currentIndex = (this.currentIndex + 1) % this.notifications.length;
  }

  insertContainer() {
    const popupEl = document.createElement('div');
    popupEl.id = `Avada-SalePop`;
    popupEl.classList.add('Avada-SalePop__OuterWrapper');
    const targetEl = document.querySelector('body').firstChild;
    if (targetEl) {
      insertAfter(popupEl, targetEl);
    }

    return popupEl;
  }

  applyPosition(container) {
    const {position = 'bottom-left'} = this.settings;
    container.classList.add(`Avada-SalePop__OuterWrapper--${position}`);
  }

  shouldShowForDevice() {
    const {allowShow = 'all'} = this.settings;
    const isMobile = window.innerWidth <= 768;
    if (allowShow === 'mobile') {
      return isMobile;
    }
    if (allowShow === 'desktop') {
      return !isMobile;
    }
    return true;
  }

  isUrlExcluded() {
    const {includedUrls, excludedUrls} = this.settings;
    const currentUrl = window.location.href;
    const currentPath = window.location.pathname;

    const normalizeList = value =>
      (value || '')
        .split(/[\n,\s]+/)
        .map(item => item.trim())
        .filter(Boolean);

    const included = normalizeList(includedUrls);
    if (included.length) {
      const matchesIncluded = included.some(
        url => currentUrl.includes(url) || currentPath.includes(url)
      );
      if (!matchesIncluded) return true;
    }

    const excluded = normalizeList(excludedUrls);
    return excluded.some(url => currentUrl.includes(url) || currentPath.includes(url));
  }

  formatNotification(notification) {
    const {hideTimeAgo, truncateProductName} = this.settings;
    const formatted = {...notification};

    if (hideTimeAgo) {
      formatted.relativeDate = '';
    }

    if (truncateProductName && formatted.productName) {
      formatted.productName = this.truncate(formatted.productName, 55);
    }

    return formatted;
  }

  truncate(value, maxLength) {
    if (!value || value.length <= maxLength) return value;
    return `${value.slice(0, maxLength - 3)}...`;
  }
}
