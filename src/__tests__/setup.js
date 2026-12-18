// jsdom não implementa IntersectionObserver
class IO {
  observe() {}
  disconnect() {}
  unobserve() {}
}
window.IntersectionObserver = window.IntersectionObserver || IO;

import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(cleanup);

// jsdom não implementa scrollIntoView
window.HTMLElement.prototype.scrollIntoView = function scrollIntoView() {};
