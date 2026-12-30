import '@testing-library/jest-dom/vitest';

import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(cleanup);

// What jsdom leaves out and the components reach for: Radix Select measures and captures the pointer, the
// error summary scrolls itself into view, and a picked photo gets an object URL for its preview.
Element.prototype.hasPointerCapture ??= () => false;
Element.prototype.releasePointerCapture ??= () => {};
Element.prototype.scrollIntoView ??= () => {};
// Assigned, not ??=: Vitest installs its own, which cannot read a jsdom File.
URL.createObjectURL = (blob: Blob | MediaSource) => `blob:${(blob as File).name ?? 'file'}`;
URL.revokeObjectURL = () => {};
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
