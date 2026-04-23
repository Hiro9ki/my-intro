document.addEventListener('DOMContentLoaded', () => {
    // スクロールアニメーションのためのIntersection Observerの設定
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // 要素が15%見えたら発火
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 要素が画面内に入ったら 'active' クラスを付与
                entry.target.classList.add('active');
                // 一度アニメーションしたら監視を解除する場合（今回は解除する）
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // .reveal クラスを持つすべての要素を監視対象にする
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => {
        observer.observe(el);
    });

    // グリッチエフェクトの補助（ランダムなタイミングでテキストを一瞬ずらすなど）
    const glitchElement = document.querySelector('.glitch');
    if (glitchElement) {
        setInterval(() => {
            const isGlitch = Math.random() > 0.95; // 5%の確率でグリッチ発生
            if (isGlitch) {
                glitchElement.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
                glitchElement.style.textShadow = `${Math.random() * 10 - 5}px 0 rgba(255,255,255,0.8), ${Math.random() * -10 + 5}px 0 rgba(200,200,200,0.5)`;
                
                setTimeout(() => {
                    glitchElement.style.transform = 'none';
                    glitchElement.style.textShadow = '0 0 10px rgba(255, 255, 255, 0.5)';
                }, 50);
            }
        }, 100);
    }
});
