import { useEffect } from 'react';

export function useContentProtection() {
  useEffect(() => {
    const D = document;
    const W = window;

    const isEditableTarget = (target) => {
      if (!target || typeof target !== 'object') return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(target.isContentEditable);
    };

    const onContextMenu = (e) => {
      if (isEditableTarget(e.target)) return true;
      e.preventDefault();
      return false;
    };

    const onKeyDown = (e) => {
      const key = e.key;
      const code = e.keyCode || e.which;
      const ctrl = e.ctrlKey || e.metaKey;

      if (code >= 112 && code <= 123) {
        e.preventDefault();
        return false;
      }

      if (isEditableTarget(e.target)) {
        const keyLower = typeof key === 'string' ? key.toLowerCase() : '';
        if (ctrl && ['a', 'c', 'v', 'x', 'z', 'y'].includes(keyLower)) {
          return true;
        }
      }

      if (ctrl && typeof key === 'string' && /^[a-zA-Z]$/.test(key)) {
        e.preventDefault();
        return false;
      }

      const blockedExtras = ['c', 'v', 'x', 'a', 'k', 'j', 'i', 'u', 's', 'p', 'f', 'printscreen', 'insert'];
      if (ctrl && typeof key === 'string' && blockedExtras.includes(key.toLowerCase())) {
        e.preventDefault();
        return false;
      }

      if (ctrl && e.shiftKey && /^[ijckIJK]$/.test(key)) {
        e.preventDefault();
        return false;
      }

      if (e.altKey && typeof key === 'string' && /^[a-zA-Z]$/.test(key)) {
        e.preventDefault();
        return false;
      }
    };

    const preventEvent = (e) => {
      if (isEditableTarget(e.target)) return true;
      e.preventDefault();
      return false;
    };

    const onSelectStart = (e) => {
      if (isEditableTarget(e.target)) return true;
      e.preventDefault();
      return false;
    };

    const onMouseDown = (e) => {
      if (e.button === 1) {
        e.preventDefault();
        return false;
      }
    };

    const onBlur = () => {
      D.body.style.filter = 'blur(8px)';
    };

    const onFocus = () => {
      D.body.style.filter = '';
    };

    const onVisibilityChange = () => {
      if (!D.hidden) D.body.style.filter = '';
    };

    D.addEventListener('contextmenu', onContextMenu, false);
    D.addEventListener('keydown', onKeyDown, false);
    ['copy', 'cut', 'paste'].forEach((evt) => D.addEventListener(evt, preventEvent, false));
    D.addEventListener('selectstart', onSelectStart, false);
    D.addEventListener('dragstart', preventEvent, false);
    D.addEventListener('mousedown', onMouseDown, false);
    W.addEventListener('blur', onBlur);
    W.addEventListener('focus', onFocus);
    D.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      D.removeEventListener('contextmenu', onContextMenu, false);
      D.removeEventListener('keydown', onKeyDown, false);
      ['copy', 'cut', 'paste'].forEach((evt) => D.removeEventListener(evt, preventEvent, false));
      D.removeEventListener('selectstart', onSelectStart, false);
      D.removeEventListener('dragstart', preventEvent, false);
      D.removeEventListener('mousedown', onMouseDown, false);
      W.removeEventListener('blur', onBlur);
      W.removeEventListener('focus', onFocus);
      D.removeEventListener('visibilitychange', onVisibilityChange);
      D.body.style.filter = '';
    };
  }, []);
}
