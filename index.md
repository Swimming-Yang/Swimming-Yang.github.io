---
layout: home
title: 양수영 | Portfolio
keywords:
  - C#
  - WPF
  - 임베디드
  - C/C++
  - 전기전자
  - 위성 통신
---

<section class="hero" aria-labelledby="hero-title">
  <video class="hero__video" data-hero-video autoplay muted loop playsinline preload="auto" poster="{{ '/assets/images/home-hero-poster.jpg' | relative_url }}" aria-hidden="true">
    <source src="{{ '/assets/videos/home-hero.mp4' | relative_url }}" type="video/mp4">
  </video>
  <div class="hero__shade" aria-hidden="true"></div>

  <header class="hero__nav">
    <a class="hero__brand" href="{{ '/' | relative_url }}">Ysw1mst</a>
    <nav class="hero__links" aria-label="주요 메뉴">
      <a href="#about">소개</a>
      <a href="https://github.com/Swimming-Yang" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://ysw1mst.tistory.com/" target="_blank" rel="noopener noreferrer">블로그</a>
    </nav>
  </header>

  <div class="hero__content">
    <div class="hero__heading">
      <p class="hero__tag"><span class="hero__tag-bracket" aria-hidden="true">[</span>Swimming's Page<span class="hero__tag-bracket" aria-hidden="true">]</span></p>
      <h1 id="hero-title" class="hero__title"><span class="hero__title-light">안녕하세요, </span>양수영입니다</h1>
    </div>
    <p class="hero__study">
      요즘은
      <span class="slot">
        <span class="slot__bracket" aria-hidden="true">[</span>
        <span class="slot__window" data-slot>
          <span class="slot__strip"><span class="slot__word">{{ page.keywords | first }}</span></span>
        </span>
        <span class="slot__bracket" aria-hidden="true">]</span>
      </span>
      공부 중입니다
    </p>
    <script type="application/json" data-slot-words>{{ page.keywords | jsonify }}</script>
    <p class="hero__visits" data-visitor-endpoint="{{ site.visitor_api_endpoint | default: '' }}">
      <span>Today<b data-visitor-today>-</b></span>
      <span class="hero__visits-sep" aria-hidden="true"></span>
      <span>Total<b data-visitor-total>-</b></span>
    </p>
  </div>

  <div class="hero__meteors" aria-hidden="true">
    <span style="--top:6%;--left:78%;--delay:1s;--dur:7s"></span>
    <span style="--top:22%;--left:96%;--delay:4.5s;--dur:9s"></span>
    <span style="--top:0%;--left:62%;--delay:7s;--dur:11s"></span>
  </div>

  <svg class="hero__horizon" viewBox="0 0 1440 280" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path class="hero__horizon-glow" d="M520 280 C 760 280 900 262 1040 230 C 1160 202 1220 210 1300 168 C 1360 136 1400 118 1440 104"/>
    <path class="hero__horizon-fill" d="M0 280 L520 280 C 760 280 900 262 1040 230 C 1160 202 1220 210 1300 168 C 1360 136 1400 118 1440 104 L1440 280 Z"/>
    <path id="orbit-path" class="hero__horizon-orbit" d="M520 276 C 760 260 900 242 1040 210 C 1160 182 1220 190 1300 148 C 1360 116 1400 98 1440 84"/>
    <g class="hero__satellite">
      <rect x="-9" y="-3" width="6" height="6" rx="1"/>
      <rect x="3" y="-3" width="6" height="6" rx="1"/>
      <circle r="3.2"/>
      <animateMotion dur="16s" repeatCount="indefinite" rotate="auto"><mpath href="#orbit-path"/></animateMotion>
    </g>
  </svg>

</section>

<section class="about" id="about" aria-labelledby="about-title">
  <div class="about__stars" aria-hidden="true"><span style="--x:8%;--y:14%;--d:0s;--s:3px"></span><span style="--x:21%;--y:46%;--d:1.6s;--s:2px"></span><span style="--x:34%;--y:9%;--d:3.1s;--s:3px"></span><span style="--x:46%;--y:62%;--d:0.8s;--s:2px"></span><span style="--x:58%;--y:24%;--d:2.4s;--s:4px"></span><span style="--x:69%;--y:71%;--d:4.0s;--s:2px"></span><span style="--x:77%;--y:12%;--d:1.1s;--s:3px"></span><span style="--x:86%;--y:40%;--d:3.6s;--s:2px"></span><span style="--x:93%;--y:78%;--d:0.4s;--s:3px"></span><span style="--x:15%;--y:84%;--d:2.8s;--s:2px"></span><span style="--x:52%;--y:90%;--d:1.9s;--s:3px"></span><span style="--x:40%;--y:33%;--d:4.6s;--s:2px"></span></div>
  <div class="about__inner">
    <div class="about__intro" data-reveal>
      <img class="about__photo" src="{{ '/assets/images/profile-swimming-yang.jpg' | relative_url }}" alt="양수영 프로필 사진" loading="lazy" width="220" height="220">
      <div>
        <p class="about__label">About</p>
        <h2 id="about-title" class="about__title">작은 기능도 왜 필요한지부터<br>고민하는 개발자입니다.</h2>
        <p class="about__copy">C#, WPF, Unity와 컴퓨터공학 기초를 바탕으로 문제를 정리하고 구현해 왔습니다. 지금은 세종의 위성 분야 회사 솔탑에서 개발자로 일하며 임베디드와 전기전자 쪽으로 시야를 넓히고 있습니다.</p>
      </div>
    </div>

    <div class="about__block" data-reveal>
      <h3 class="about__heading">Experience</h3>
      <div class="launch">
        <svg class="launch__path" viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="launch-gradient" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stop-color="rgba(167, 176, 207, .15)"/>
              <stop offset="1" stop-color="#06c755"/>
            </linearGradient>
          </defs>
          <path d="M0 228 C 280 224 480 190 650 128 C 790 76 900 40 1000 18"/>
        </svg>
        <ol class="trajectory">
        <li class="trajectory__item" style="--x:10;--y:225">
          <span class="trajectory__date">2018.03 – 2025.02</span>
          <strong>대전대학교 컴퓨터공학과</strong>
          <span>자료구조, 알고리즘, 객체지향, 소프트웨어 공학</span>
        </li>
        <li class="trajectory__item" style="--x:38;--y:198">
          <span class="trajectory__date">2023.03 – 2025.02</span>
          <strong>AIONE Lab 학부 연구생</strong>
          <span>AI 연구실에서 실험과 구현</span>
        </li>
        <li class="trajectory__item" style="--x:64;--y:132">
          <span class="trajectory__date">2025.07 – 2026.03</span>
          <strong>삼성청년SW AI아카데미 14기</strong>
          <span>알고리즘, 웹, 팀 프로젝트</span>
        </li>
        <li class="trajectory__item is-current" style="--x:90;--y:44">
          <span class="trajectory__date">2026.04 – 현재</span>
          <strong>솔탑</strong>
          <span>위성 분야 개발자</span>
        </li>
        </ol>
      </div>
    </div>

    <div class="about__block about__split" data-reveal>
      <div>
        <h3 class="about__heading">Skills</h3>
        <dl class="skills">
          <div><dt>C# / .NET</dt><dd>WPF, MVVM, 데스크톱 UI</dd></div>
          <div><dt>임베디드</dt><dd>C/C++, MCU, 시리얼 통신</dd></div>
          <div><dt>전기전자</dt><dd>회로, 신호, 하드웨어 이해</dd></div>
          <div><dt>CS</dt><dd>자료구조, 운영체제, 네트워크, 알고리즘</dd></div>
        </dl>
      </div>
      <div>
        <h3 class="about__heading">Contact</h3>
        <ul class="contact">
          <li><a href="mailto:ysw1mst@naver.com">ysw1mst@naver.com</a></li>
          <li><a href="https://github.com/Swimming-Yang" target="_blank" rel="noopener noreferrer">github.com/Swimming-Yang</a></li>
          <li><a href="https://ysw1mst.tistory.com/" target="_blank" rel="noopener noreferrer">ysw1mst.tistory.com</a></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<footer class="site-credit">Designed by <strong>Swimming</strong> &copy; {{ site.time | date: "%Y" }}</footer>
