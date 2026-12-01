(() => {
  function addGameCard() {
    const grid = document.querySelector('#__next [class*="styled__CardGrid"]');
    if (!grid || grid.querySelector('a[href="/p/"]')) return;

    const model = grid.querySelector(':scope > a[href="/a"]');
    if (!model) return;

    const card = model.cloneNode(true);
    card.href = "/p/";
    card.querySelector('[class*="styled__CardIcon"]').textContent = "🦉";
    card.querySelector('[class*="styled__CardTitle"]').textContent = "십분의 평화";
    card.querySelector('[class*="styled__CardDesc"]').textContent = "동물을 색칠하고 3D 놀이 공간에서 만나요";
    grid.prepend(card);
  }

  window.addEventListener("load", () => {
    const root = document.getElementById("__next");
    if (!root) return;
    // 운영 중인 홈의 렌더링이 끝난 뒤 기존 카드 스타일을 재사용한다.
    const observer = new MutationObserver(addGameCard);
    observer.observe(root, { childList: true, subtree: true });
    requestAnimationFrame(addGameCard);
  }, { once: true });
})();
