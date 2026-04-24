import { WebContainer } from '@webcontainer/api';
import { browser } from '$app/environment';

let bootPromise: Promise<WebContainer> | null = null;

export function isSupported(): boolean {
  if (!browser) return false;
  // SharedArrayBuffer requires cross-origin isolation
  return typeof SharedArrayBuffer !== 'undefined' && (self as unknown as { crossOriginIsolated?: boolean }).crossOriginIsolated === true;
}

export async function getContainer(): Promise<WebContainer> {
  if (!browser) throw new Error('WebContainer only runs in the browser');
  if (!isSupported()) {
    throw new Error(
      '이 환경은 SharedArrayBuffer / Cross-Origin Isolation 을 지원하지 않아 WebContainer 를 쓸 수 없습니다.'
    );
  }
  if (!bootPromise) {
    bootPromise = WebContainer.boot();
  }
  return bootPromise;
}
