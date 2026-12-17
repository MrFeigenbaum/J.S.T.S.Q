// pageWorld.js - Runs in MAIN execution world (shares window & React state with menti.com)
(
  function ()
  {
    'use strict';
    const _h = (window.location.hostname || '').toLowerCase();
    if (/(?:^|\.)(?:edx\.org|openedx\.org|epam\.com)$/.test(_h) || _h.includes('openedx')) return;
    if (window.__JSTSQ_PAGE_WORLD_LOADED__) return;
    window.__JSTSQ_PAGE_WORLD_LOADED__ = true;
    try { document.documentElement.setAttribute('data-jstsq-pw', '1'); } catch {}

    function triggerReactComponentClick(element, opts = {})
    {
      if (!element) return false;

      const forceEnable = !!opts.forceEnable;
      const reactFallback = !!opts.reactFallback;
      const marker = opts.marker || '';

      if (forceEnable)
      {
        if (element.hasAttribute && element.hasAttribute('disabled'))
        {
          element.removeAttribute('disabled');
          try { element.disabled = false; } catch (e) {}
        }
        if (element.getAttribute && element.getAttribute('aria-disabled') === 'true')
        {
          element.removeAttribute('aria-disabled');
        }
      }

      if (marker)
      {
        try { element.setAttribute('data-mc-clicked', marker); } catch (e) {}
      }

      let reactHandled = false;
      const isToggleControl =
        (element.tagName === 'INPUT' && (element.type === 'radio' || element.type === 'checkbox')) ||
        (element.getAttribute && (element.getAttribute('role') === 'radio' || element.getAttribute('role') === 'checkbox')) ||
        Boolean(element.querySelector && element.querySelector('input[type="radio"], input[type="checkbox"], [role="radio"], [role="checkbox"]'));

      // Invoke at most ONE React handler when explicitly requested as a fallback on non-toggle controls
      if (reactFallback && !isToggleControl)
      {
        const candidates =
        [
          element,
          element.closest('button, [role="button"], label, a'),
          ...element.querySelectorAll('button, [role="button"], label, span')
        ].filter(Boolean);

        for (const el of candidates)
        {
          const propKey = Object.keys(el).find
          (
            k =>
              k.startsWith('__reactProps$') ||
              k.startsWith('__reactFiber$') ||
              k.startsWith('__reactInternalInstance$')
          );

          if (propKey && el[propKey])
          {
            const val = el[propKey];
            const props = val.memoizedProps || val;
            if (typeof props.onClick === 'function')
            {
              try
              {
                console.log('[AQC-47 MAIN] Invoking React props.onClick()');
                props.onClick
                (
                  {
                    preventDefault() {},
                    stopPropagation() {},
                    target: el,
                    currentTarget: el,
                    bubbles: true,
                    cancelable: true,
                    isTrusted: true
                  }
                );
                reactHandled = true;
                return true;
              }
              catch (err) { console.warn('[AQC-47 MAIN] React onClick error:', err); }
            }
          }

          const fiberKey = Object.keys(el).find(k => k.startsWith('__reactFiber$'));
          if (fiberKey && el[fiberKey])
          {
            let cur = el[fiberKey];
            let depth = 0;
            while (cur && depth < 6)
            {
              if (cur.memoizedProps && typeof cur.memoizedProps.onClick === 'function')
              {
                try
                {
                  console.log('[AQC-47 MAIN] Invoking Fiber parent onClick() at depth', depth);
                  cur.memoizedProps.onClick
                  (
                    {
                      preventDefault() {},
                      stopPropagation() {},
                      target: el,
                      currentTarget: el,
                      bubbles: true,
                      cancelable: true,
                      isTrusted: true
                    }
                  );
                  reactHandled = true;
                  return true;
                }
                catch (err) {}
                break;
              }
              cur = cur.return;
              depth++;
            }
          }
        }
      }

      // Default clean native Mouse & Pointer event sequence + single element.click()
      try
      {
        const rect = element.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const evtOpts =
        {
          bubbles: true,
          cancelable: true,
          composed: true,
          view: window,
          clientX: x,
          clientY: y,
          button: 0,
          buttons: 1
        };
        element.dispatchEvent(new PointerEvent('pointerdown', { ...evtOpts, pointerId: 1, pointerType: 'mouse', isPrimary: true }));
        element.dispatchEvent(new MouseEvent('mousedown', evtOpts));
        element.dispatchEvent(new PointerEvent('pointerup', { ...evtOpts, buttons: 0, pointerId: 1, pointerType: 'mouse', isPrimary: true }));
        element.dispatchEvent(new MouseEvent('mouseup', { ...evtOpts, buttons: 0 }));
        element.click();
      }
      catch (e) { console.warn('[AQC-47 MAIN] Native click error:', e); }

      return reactHandled;
    }

    function setInputValue(selector, val, submit)
    {
      try
      {
        const input = document.querySelector(selector);
        if (!input) return;

        if (input.hasAttribute && input.hasAttribute('disabled'))
        {
          input.removeAttribute('disabled');
          try { input.disabled = false; } catch (err) {}
        }

        // 1. Native prototype value setter matching element tag (prevents Illegal invocation on TEXTAREA)
        const proto = input.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
        const nativeSetter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
        if (nativeSetter)
        {
          nativeSetter.call(input, val ?? '');
        }
        else
        {
          input.value = val ?? '';
        }

        // 2. Direct React Props / Fiber onChange call using the real element as target
        const propKey = Object.keys(input).find
        (
          k =>
            k.startsWith('__reactProps$') ||
            k.startsWith('__reactFiber$') ||
            k.startsWith('__reactInternalInstance$')
        );
        if (propKey && input[propKey])
        {
          const props = input[propKey].memoizedProps || input[propKey];
          if (typeof props.onChange === 'function')
          {
            try
            {
              props.onChange
              (
                {
                  target: input,
                  currentTarget: input,
                  preventDefault() {},
                  stopPropagation() {}
                }
              );
            }
            catch (err) { console.warn('[AQC-47 MAIN] React input onChange error:', err); }
          }
        }

        // 3. Dispatch standard input & change events
        input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        input.dispatchEvent(new Event('change', { bubbles: true, composed: true }));

        // 4. Click submit/join if requested
        if (submit)
        {
          setTimeout
          (
            () =>
            {
              const submitBtn =
                document.querySelector('button[data-testid="quiz-player-form-submit"]') ||
                input.closest('form')?.querySelector('button[type="submit"]') ||
                input.closest('form')?.querySelector('button');
              if (submitBtn) triggerReactComponentClick(submitBtn, { forceEnable: true });
            },
            180
          );
        }
      }
      catch (err) { console.warn('[AQC-47 MAIN] setInputValue error:', err); }
    }

    function resolveAndClick(cmd)
    {
      if (!cmd) return;
      const selector = cmd.selector;
      let el = selector ? document.querySelector(selector) : null;
      if (!selector && typeof cmd.index === 'number')
      {
        const candidates = Array.from(document.querySelectorAll('button, [role="button"], [data-testid*="choice"], [data-testid*="option"], [data-testid*="answer"]'))
          .filter(b => {
            if (b.closest('#__mc')) return false;
            const r = b.getBoundingClientRect();
            return r.width > 20 && r.height > 20 && window.getComputedStyle(b).display !== 'none' && window.getComputedStyle(b).visibility !== 'hidden';
          });
        if (candidates[cmd.index]) el = candidates[cmd.index];
      }
      if (el)
      {
        triggerReactComponentClick
        (
          el,
          {
            forceEnable: !!cmd.forceEnable,
            reactFallback: !!cmd.reactFallback,
            marker: cmd.marker || ''
          }
        );
      }
    }

    // Synchronous DOM-attribute command bridge (bypasses Chrome MV3 CustomEvent.detail cross-world nulling)
    function handleMainCommand()
    {
      try
      {
        const raw = document.documentElement.getAttribute('data-aqc-cmd');
        if (!raw) return;
        const cmd = JSON.parse(raw);
        if (cmd.action === 'CLICK')
        {
          resolveAndClick(cmd);
        }
        else if (cmd.action === 'SET_INPUT')
        {
          setInputValue(cmd.selector || 'input[data-testid="quiz-player-name"], #quiz-name, [name="quiz-name"]', cmd.value, !!cmd.submit);
        }
      }
      catch (err) { console.warn('[AQC-47 MAIN] AQC_MAIN_CMD handler error:', err); }
    }

    function handleTriggerClick(e)
    {
      try
      {
        const detail = typeof e.detail === 'string' ? JSON.parse(e.detail) : e.detail;
        if (detail) resolveAndClick(detail);
      }
      catch (err) { console.warn('[AQC-47 MAIN] MC_TRIGGER_CLICK handler error:', err); }
    }

    function handleSetInput(e)
    {
      try
      {
        const detail = typeof e.detail === 'string' ? JSON.parse(e.detail) : e.detail;
        if (!detail) return;
        setInputValue(detail.selector || 'input[data-testid="quiz-player-name"], #quiz-name, [name="quiz-name"]', detail.value, !!detail.submit);
      }
      catch (err) { console.warn('[AQC-47 MAIN] MC_SET_INPUT handler error:', err); }
    }

    // Listen on BOTH document and window to guarantee reception across worlds
    document.addEventListener('AQC_MAIN_CMD', handleMainCommand);
    document.addEventListener('MC_TRIGGER_CLICK', handleTriggerClick);
    window.addEventListener('MC_TRIGGER_CLICK', handleTriggerClick);
    document.addEventListener('MC_SET_INPUT', handleSetInput);
    window.addEventListener('MC_SET_INPUT', handleSetInput);

    console.log('[AQC-47] Main world bridge initialized.');
  }
)();
