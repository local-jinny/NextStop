/* 랜덤 환승 버튼: 포스터 상세페이지 중 하나로 무작위 이동 */
(function () {
  var DEFAULT_TOTAL = 14; // data/posters.json 항목 수와 맞춰서 관리 (정적 페이지의 기본값)

  function init() {
    var btn = document.getElementById('random-poster-btn');
    if (!btn) return;

    var total = parseInt(btn.getAttribute('data-total'), 10) || DEFAULT_TOTAL;
    var inPosterDir = /\/poster\//.test(window.location.pathname);
    var currentMatch = window.location.pathname.match(/(\d{2})\.html$/);
    var currentId = inPosterDir && currentMatch ? currentMatch[1] : null;

    btn.addEventListener('click', function () {
      var id;
      do {
        id = String(Math.floor(Math.random() * total) + 1).padStart(2, '0');
      } while (total > 1 && id === currentId);

      window.location.href = (inPosterDir ? '' : 'poster/') + id + '.html';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
