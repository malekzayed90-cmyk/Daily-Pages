/* Progressive enhancement only: the page reads fully without JavaScript.
   Adds a thin reading-progress bar along the top of the window. */
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var bar = document.createElement('div');
    bar.className = 'dp-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    var queued = false;

    function paint() {
        queued = false;
        var doc = document.documentElement;
        var span = doc.scrollHeight - window.innerHeight;
        var progress = span > 0 ? Math.min(1, Math.max(0, window.pageYOffset / span)) : 0;
        bar.style.transform = 'scaleX(' + progress + ')';
    }

    function queue() {
        if (queued) return;
        queued = true;
        window.requestAnimationFrame(paint);
    }

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    paint();
})();
