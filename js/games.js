(function () {
  'use strict';

  var symbols = ['π', '∑', '∞', '√', 'Δ', '∫', 'α', 'β'];
  var memoryBoard = document.getElementById('memory-board');
  var memoryStatus = document.getElementById('memory-status');
  var memoryMoves = 0;
  var flipped = [];
  var lock = false;
  var matched = 0;

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function initMemory() {
    if (!memoryBoard) return;
    memoryMoves = 0;
    matched = 0;
    flipped = [];
    lock = false;
    if (memoryStatus) memoryStatus.textContent = 'Moves: 0';
    var deck = shuffle(symbols.concat(symbols));
    memoryBoard.innerHTML = '';
    deck.forEach(function (sym) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'mem-card';
      card.dataset.sym = sym;
      card.innerHTML = '<span class="mem-back"></span><span class="mem-front">' + sym + '</span>';
      card.addEventListener('click', onMemClick);
      memoryBoard.appendChild(card);
    });
  }

  function onMemClick(e) {
    var card = e.currentTarget;
    if (lock || card.classList.contains('flipped') || card.classList.contains('matched')) return;
    card.classList.add('flipped');
    flipped.push(card);
    if (flipped.length < 2) return;
    memoryMoves++;
    if (memoryStatus) memoryStatus.textContent = 'Moves: ' + memoryMoves;
    lock = true;
    var a = flipped[0], b = flipped[1];
    if (a.dataset.sym === b.dataset.sym) {
      a.classList.add('matched');
      b.classList.add('matched');
      matched += 2;
      flipped = [];
      lock = false;
      if (matched === symbols.length * 2 && memoryStatus) {
        memoryStatus.textContent = 'Done in ' + memoryMoves + ' moves!';
      }
    } else {
      setTimeout(function () {
        a.classList.remove('flipped');
        b.classList.remove('flipped');
        flipped = [];
        lock = false;
      }, 650);
    }
  }

  var memReset = document.getElementById('memory-reset');
  if (memReset) memReset.addEventListener('click', initMemory);
  initMemory();

  var quizData = [
    { q: 'Қостанай БИЛ қай жылы тіркелді?', a: ['1994', '2001', '2016', '1992'], c: 0 },
    { q: 'Қабылдау қай сыныпқа?', a: ['5', '7', '9', '10'], c: 1 },
    { q: 'Тіркелу сайты?', a: ['bil.edu.kz', 'bilemtihan.kz', 'gov.kz', 'nis.edu.kz'], c: 1 },
    { q: 'Мекенжай?', a: ['Абай 1', 'Қобыланды батыр 31', 'Гоголь 75', 'Алтынсарин 10'], c: 1 },
    { q: 'Желі қанша лицей?', a: ['~10', '~20', '32+', '5'], c: 2 }
  ];
  var quizIdx = 0, quizScore = 0;
  var quizQ = document.getElementById('quiz-q');
  var quizOpts = document.getElementById('quiz-opts');
  var quizScoreEl = document.getElementById('quiz-score');

  function renderQuiz() {
    if (!quizQ || !quizOpts) return;
    if (quizIdx >= quizData.length) {
      quizQ.textContent = 'Score: ' + quizScore + ' / ' + quizData.length;
      quizOpts.innerHTML = '<button type="button" class="btn btn-primary" id="quiz-restart">Again</button>';
      var r = document.getElementById('quiz-restart');
      if (r) r.addEventListener('click', function () {
        quizIdx = 0; quizScore = 0; renderQuiz();
      });
      return;
    }
    var item = quizData[quizIdx];
    quizQ.textContent = item.q;
    quizOpts.innerHTML = '';
    item.a.forEach(function (text, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-opt';
      b.textContent = text;
      b.addEventListener('click', function () {
        if (i === item.c) quizScore++;
        quizIdx++;
        if (quizScoreEl) quizScoreEl.textContent = quizScore + ' / ' + quizData.length;
        renderQuiz();
      });
      quizOpts.appendChild(b);
    });
    if (quizScoreEl) quizScoreEl.textContent = quizScore + ' / ' + quizData.length;
  }
  renderQuiz();

  var mathQ = document.getElementById('math-q');
  var mathInput = document.getElementById('math-input');
  var mathScore = document.getElementById('math-score');
  var mathTimer = document.getElementById('math-timer');
  var mScore = 0, mLeft = 30, mAns = 0, mTimerId = null, mRunning = false;

  function nextMath() {
    var a = 2 + Math.floor(Math.random() * 12);
    var b = 2 + Math.floor(Math.random() * 12);
    var op = Math.random() > 0.5 ? '+' : '×';
    mAns = op === '+' ? a + b : a * b;
    if (mathQ) mathQ.textContent = a + ' ' + op + ' ' + b + ' = ?';
    if (mathInput) { mathInput.value = ''; mathInput.focus(); }
  }

  function startMath() {
    if (mRunning) return;
    mRunning = true;
    mScore = 0;
    mLeft = 30;
    if (mathScore) mathScore.textContent = '0';
    if (mathTimer) mathTimer.textContent = '30';
    nextMath();
    mTimerId = setInterval(function () {
      mLeft--;
      if (mathTimer) mathTimer.textContent = String(mLeft);
      if (mLeft <= 0) {
        clearInterval(mTimerId);
        mRunning = false;
        if (mathQ) mathQ.textContent = 'Time! Score: ' + mScore;
      }
    }, 1000);
  }

  var mathStart = document.getElementById('math-start');
  if (mathStart) mathStart.addEventListener('click', startMath);
  if (mathInput) {
    mathInput.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || !mRunning) return;
      if (parseInt(mathInput.value, 10) === mAns) {
        mScore++;
        if (mathScore) mathScore.textContent = String(mScore);
        nextMath();
      } else {
        mathInput.classList.add('wrong');
        setTimeout(function () { mathInput.classList.remove('wrong'); }, 300);
      }
    });
  }
})();
