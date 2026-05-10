let activeScrollAnimation: number | null = null;

export function scrollToSection(hash: string) {
    const target = document.querySelector(hash) as HTMLElement | null;
    const header = document.querySelector('header') as HTMLElement | null;

    if (!target) {
        console.warn(`Missing section target: ${hash}`);
        return;
    }

    if (activeScrollAnimation !== null) {
        cancelAnimationFrame(activeScrollAnimation);
        activeScrollAnimation = null;
    }

    const SCALE = 0.67;

    const getTargetTop = () => {
        const headerHeight = header?.getBoundingClientRect().height || 0;
        const extraOffset = 12;

        // target.offsetTop is in unscaled wrapper coordinates.
        // Walk up offsetParents to get total offset within .zoom-wrapper,
        // then multiply by SCALE to get document (scaled) coordinates.
        let offsetTop = 0;
        let el: HTMLElement | null = target;
        while (el && !el.classList.contains('zoom-wrapper')) {
            offsetTop += el.offsetTop;
            el = el.offsetParent as HTMLElement | null;
        }

        return offsetTop * SCALE - headerHeight - extraOffset;
    };

    const startTop = window.scrollY;
    const finalTop = getTargetTop();
    const distance = finalTop - startTop;
    const duration = 900;
    const startTime = performance.now();

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const animateScroll = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutCubic(progress);

    window.scrollTo(0, startTop + distance * eased);

    if (progress < 1) {
        activeScrollAnimation = requestAnimationFrame(animateScroll);
    } else {
        window.scrollTo(0, getTargetTop());
        window.history.replaceState(null, '', hash);
        activeScrollAnimation = null;
    }
    };

    activeScrollAnimation = requestAnimationFrame(animateScroll);
}