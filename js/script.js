// https://developer.mozilla.org/ja/docs/Web/JavaScript

const   drawerToggle        = document.querySelector('.menu-toggle');
const   drawer              = document.querySelector('.drawer');
const   galleryStage        = document.querySelector('.gallery__stage');
const   galleryNav          = document.querySelector('.gallery__nav');
const   galleryProgress     = document.querySelector('.gallery__progress');
const   galleryCouples      = document.querySelectorAll('[class*="gallery__couple--"]');

// const   isDesktop           = window.matchMedia('(min-width: 769px)');
// → GSAPを消したので未使用のmatchMedia。想定したbreakpointのpxを保存するためにコメントアウト

const   rootFontSize        = parseFloat(getComputedStyle(document.documentElement).fontSize);
// const   viewHeight          = window.innerHeight / 100;
// → parseOffset(スクロールオフセット)用の定義。GSAPを消したので未使用。

// スクロールのオフセット
const   scrollOffsets       = {
    '#faq':     '-4rem',
};

const   scrollBehavior      =   window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'      // TRUE : 一瞬で移動する
    : 'smooth';   // FALSE: 滑らかに移動する

function scrollToSection(targetID) {
    const target            =   document.querySelector(targetID);
    if (!target)            return;
    const offset            =   parseOffset(scrollOffsets[targetID] ?? '0');
    window.scrollTo({top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: scrollBehavior});
}

// window.scrollTo({top:})はpx単位で受け取るため、相対単位から絶対単位への変換用関数
function parseOffset(offsetString) {
//    if (offsetString.endsWith('vh'))  return parseFloat(offsetString) * viewHeight;
    if (offsetString.endsWith('rem')) return parseFloat(offsetString) * rootFontSize;
    return parseFloat(offsetString);
}

document.querySelectorAll('[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        scrollToSection(link.getAttribute('href'));
    });
});

// ドロワーナビゲーションの挙動
if (drawer) {
    const drawerAllLinks    =   drawer.querySelectorAll('a');

    function openDrawer() {
        drawer.classList.add('is-open');
        drawer.setAttribute('aria-hidden', false);
        drawerToggle.setAttribute('aria-expanded', true);
        drawerToggle.setAttribute('aria-label', 'メニューを閉じる');
    }

    function closeDrawer() {
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', true);
        drawerToggle.setAttribute('aria-expanded', false);
        drawerToggle.setAttribute('aria-label', 'メニューを開く');
    }

    function toggleDrawer() {
        drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
    }

    drawerToggle.addEventListener('click', toggleDrawer);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
            closeDrawer();
        }
    });

    // 条件 : ｢ドロワーのクラスにis-openが付与されている｣かつ、｢｢クリックした場所がドロワーの中にある｣ではない｣かつ、｢｢クリックした場所がメニューボタンの中にある｣ではない｣とき。
    // 目的 : ドロワーが開いているときにドロワーの外をクリックすると閉じる。
    document.addEventListener('click', (e) => {
        if (drawer.classList.contains('is-open')
            && !drawer.contains(e.target)
            && !drawerToggle.contains(e.target)) {
            closeDrawer();
        }
    });

    drawerAllLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            closeDrawer();
        });
    });
}

// ギャラリーの挙動
// スクロールはCSSのoverflow/scroll-snapで制御。
if (galleryStage) {
    const   [prevButton, nextButton] = galleryNav.querySelectorAll('button');
    galleryStage.classList.add('js-reveal');                                            // .js-reveal: CSSのopacity: 0;を付与

    // if() return;で否定条件の否定条件を含むので｢先に進む条件｣を書き下している
    const observer          =   new IntersectionObserver((entries) => {
        // ｢状態が変わったimgが、範囲に入ったものを含まないとき｣ではないとき
        if (!entries.some(entry => entry.isIntersecting)) return;

        const   stageRect   =   galleryStage.getBoundingClientRect();
        let     order       =   0;
        galleryCouples.forEach((couple) => {
            const   rect    =   couple.getBoundingClientRect();
            // ｢すでにis-inview｣でもなく、｢左端が領域の右端より右にある、または右端が領域の左端より左にあるとき｣でもないとき
            if (couple.classList.contains('is-inview')) return;
            if (rect.left >= stageRect.right || rect.right <= stageRect.left) return;
            couple.style.setProperty('--reveal-order', order++);                        // --reveal-order: CSSアニメーション(transition)用の変数
            couple.classList.add('is-inview');                                          // .is-inview: CSSのopacity: 0;を解除
            observer.unobserve(couple.querySelector('img'));
        });
    }, {rootMargin: '0px 0px -25% 0px'});                                               // 画面の下端から約25vhを除外

    galleryCouples.forEach(couple => observer.observe(couple.querySelector('img')));

    function updateControls() {
        const   max         =   galleryStage.scrollWidth - galleryStage.clientWidth;
        const   scrollable  =   max > 1;        // 1px未満の端数をはみ出しとして扱わないように

        // 要素.hidden = !scrollable => maxが1以下ならhiddenをつける(1より大きければ外す)
        galleryNav.hidden       =   !scrollable;
        galleryProgress.hidden  =   !scrollable;
        galleryStage.classList.toggle('is-scrollable', scrollable);
        if (!scrollable) return;

        prevButton.disabled =   galleryStage.scrollLeft <= 1;
        nextButton.disabled =   galleryStage.scrollLeft >= max - 1;
        galleryProgress.style.setProperty('--visible',  galleryStage.clientWidth / galleryStage.scrollWidth);   // --visible: プログレスバー(横スクロール)の長さ用の変数
        galleryProgress.style.setProperty('--progress', galleryStage.scrollLeft / max);                         // --progress: プログレスバーの位置用の変数
    }

    // ヘディング直下のカルーセルコントロール(arrow)の制御
    galleryNav.addEventListener('click', (e) => {
        const   direction   =   Number(e.target.dataset.direction);
        if (!direction) return;
        const   step        =   galleryCouples[0].offsetWidth + parseFloat(getComputedStyle(galleryStage).columnGap);   // カード一枚分(gap込)の広さ
        galleryStage.scrollBy({left: direction * step, behavior: scrollBehavior});
    });

    // カーソルを操作するデバイスでのドラッグの制御。
    // タッチ、スタイラスの操作は扱わず、本来の操作機能に任せる。
    let dragStartX      =   0;      // dragStartX: ドラッグ開始時のカーソルのx座標
    let dragStartScroll =   0;      // dragStartScroll: ドラッグ開始時のスクロール量(右へ送るほど増える)

    galleryStage.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;    // pointerType = 'mouse'はトラックボールやトラックパッドを含む
        dragStartX      =   e.clientX;
        dragStartScroll =   galleryStage.scrollLeft;
        galleryStage.classList.add('is-dragging');
        window.addEventListener(    'pointermove',      handleDragMove);
        window.addEventListener(    'pointerup',        handleDragEnd);
        window.addEventListener(    'pointercancel',    handleDragEnd);
    });

    function handleDragMove(e) {
        galleryStage.scrollLeft = dragStartScroll - (e.clientX - dragStartX);
    }

    function handleDragEnd() {
        galleryStage.classList.remove('is-dragging');
        window.removeEventListener( 'pointermove',      handleDragMove);
        window.removeEventListener( 'pointerup',        handleDragEnd);
        window.removeEventListener( 'pointercancel',    handleDragEnd);
    }

    // Firefox用
    galleryStage.addEventListener('dragstart', e => e.preventDefault());

    // updateControlsの再実行タイミング
    galleryStage.addEventListener(  'scroll',   updateControls);
    window.addEventListener(        'resize',   updateControls);
    new ResizeObserver(updateControls).observe(galleryStage);
    window.addEventListener(        'load',     updateControls);
    updateControls();
}
