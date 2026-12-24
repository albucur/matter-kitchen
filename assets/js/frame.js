/* Matter Kitchen · fixed-frame shell for every page except THE KITCHEN home (which has its own kitchen.js).
   Adds the full back trail: every in-app link records the page it leaves; BACK walks that trail back, and falls back to the
   page's own return link (?from=) when the trail is empty. Also fills the BENCH INSTRUCTIONS prompt and the scroll keys. */
(function () {
  var KEY = 'mk.navtrail';
  function read() { try { return JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function write(a) { try { sessionStorage.setItem(KEY, JSON.stringify(a.slice(-40))); } catch (e) {} }
  function here() { return location.pathname + location.search + location.hash; }
  function samePage(u) { try { var x = new URL(u, location.href); return x.pathname === location.pathname && x.search === location.search; } catch (e) { return false; } }
  var promptEl = document.getElementById('mkPrompt');
  function setPrompt(t) { if (promptEl && t) promptEl.textContent = t; }

  // Bench File tabs: the instructions follow the open tab.
  var TAB_PROMPT = { story: 'Read the story, then step to the Bench Run', toy: 'Take the Bench Run order: reach the goal within par', code: 'Open the Recipe Card and file it when the Bench Run is won', field: 'Sit the Batch Test: work it out, then check', log: 'Review what this Bench File filed in the Lab Notebook' };
  function lessonPrompt() {
    if (!document.body.classList.contains('mk-lesson')) return;
    var t = (location.hash || '#story').slice(1).split('/')[0];
    setPrompt(TAB_PROMPT[t] || TAB_PROMPT.story);
  }
  window.addEventListener('hashchange', lessonPrompt);
  lessonPrompt();

  document.addEventListener('click', function (e) {
    var back = e.target.closest && e.target.closest('[data-trail-back]');
    if (back) {
      var a = read();
      while (a.length && samePage(a[a.length - 1])) a.pop();
      if (a.length) { var prev = a.pop(); write(a); e.preventDefault(); location.href = prev; }
      return;   // empty trail: the return link's own href is followed
    }
    var link = e.target.closest && e.target.closest('a[href]');
    if (!link || link.hasAttribute('data-trail-back') || link.target === '_blank' || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey) return;
    var u; try { u = new URL(link.getAttribute('href'), location.href); } catch (x) { return; }
    if (u.origin !== location.origin || samePage(u.href)) return;
    var t = read(); t.push(here()); write(t);
  }, true);

  // Scroll keys for framed pages whose body scrolls inside the frame.
  document.addEventListener('click', function (e) {
    var k = e.target.closest && e.target.closest('[data-scroll]'); if (!k) return;
    var box = document.querySelector('.mk-fscroll'); if (!box) return;
    box.scrollBy({ top: (k.getAttribute('data-scroll') === 'up' ? -1 : 1) * box.clientHeight * 0.7, behavior: 'smooth' });
  });
  // Framed landscape pages never scroll as a whole: a #hash jump (for example #field) must not push the top bar away.
  function unscroll() {
    if (!document.querySelector('.mk-frame.mk-page')) return;
    if (!window.matchMedia('(orientation: landscape) and (min-width: 901px)').matches) return;
    if (window.scrollY || window.scrollX || document.documentElement.scrollTop) window.scrollTo(0, 0);
    var f = document.querySelector('.mk-frame.mk-page'); if (f && f.scrollTop) f.scrollTop = 0;
  }
  window.addEventListener('scroll', unscroll);
  window.addEventListener('hashchange', function () { setTimeout(unscroll, 0); setTimeout(unscroll, 80); });
  window.addEventListener('load', function () { setTimeout(unscroll, 0); setTimeout(unscroll, 120); });
  setTimeout(unscroll, 150);
  window.MKFrame = { setPrompt: setPrompt, trail: read };
})();
