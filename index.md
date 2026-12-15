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
      <a href="https://blog.naver.com/ysw1mst" target="_blank" rel="noopener noreferrer">블로그</a>
    </nav>
  </header>

  <div class="hero__content">
    <p class="hero__tag"><span class="hero__tag-bracket" aria-hidden="true">[</span>Swimming's Page<span class="hero__tag-bracket" aria-hidden="true">]</span></p>
    <h1 id="hero-title" class="hero__title"><span class="hero__title-light">안녕하세요, </span>양수영입니다</h1>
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

  <svg class="hero__horizon" viewBox="0 0 1440 280" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path class="hero__horizon-fill" d="M0 280 L0 240 C 90 244 150 206 236 214 C 330 224 380 238 470 204 C 548 174 600 196 690 182 C 790 166 820 120 912 128 C 1000 136 1040 96 1110 78 C 1190 58 1220 92 1300 52 C 1360 22 1400 30 1440 8 L1440 280 Z"/>
    <path id="orbit-path" class="hero__horizon-orbit" d="M0 218 C 90 222 150 184 236 192 C 330 202 380 216 470 182 C 548 152 600 174 690 160 C 790 144 820 98 912 106 C 1000 114 1040 74 1110 56 C 1190 36 1220 70 1300 30 C 1360 0 1400 8 1440 -14"/>
    <g class="hero__satellite">
      <rect x="-9" y="-3" width="6" height="6" rx="1"/>
      <rect x="3" y="-3" width="6" height="6" rx="1"/>
      <circle r="3.2"/>
      <animateMotion dur="38s" repeatCount="indefinite" rotate="auto"><mpath href="#orbit-path"/></animateMotion>
    </g>
  </svg>

  <a class="hero__down" href="#about" aria-label="소개로 내려가기"></a>
</section>

<section class="about" id="about" aria-labelledby="about-title">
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
      <h3 class="about__heading">경력</h3>
      <ol class="trajectory">
        <li class="trajectory__item">
          <span class="trajectory__date">2018.03 – 2025.02</span>
          <strong>대전대학교 컴퓨터공학과</strong>
          <span>자료구조, 알고리즘, 객체지향, 소프트웨어 공학</span>
        </li>
        <li class="trajectory__item">
          <span class="trajectory__date">2023.03 – 2025.02</span>
          <strong>AIONE Lab 학부 연구생</strong>
          <span>AI 연구실에서 실험과 구현</span>
        </li>
        <li class="trajectory__item">
          <span class="trajectory__date">2025.07 – 2026.03</span>
          <strong>삼성청년SW AI아카데미 14기</strong>
          <span>알고리즘, 웹, 팀 프로젝트</span>
        </li>
        <li class="trajectory__item is-current">
          <span class="trajectory__date">2026.04 – 현재</span>
          <strong>솔탑</strong>
          <span>위성 분야 개발자</span>
        </li>
      </ol>
    </div>

    <div class="about__block about__split" data-reveal>
      <div>
        <h3 class="about__heading">기술</h3>
        <dl class="skills">
          <div><dt>C# / .NET</dt><dd>WPF, MVVM, 데스크톱 UI</dd></div>
          <div><dt>임베디드</dt><dd>C/C++, MCU, 시리얼 통신</dd></div>
          <div><dt>전기전자</dt><dd>회로, 신호, 하드웨어 이해</dd></div>
          <div><dt>CS</dt><dd>자료구조, 운영체제, 네트워크, 알고리즘</dd></div>
        </dl>
      </div>
      <div>
        <h3 class="about__heading">연락</h3>
        <ul class="contact">
          <li><a href="mailto:ysw1mst@naver.com">ysw1mst@naver.com</a></li>
          <li><a href="https://github.com/Swimming-Yang" target="_blank" rel="noopener noreferrer">github.com/Swimming-Yang</a></li>
          <li><a href="https://blog.naver.com/ysw1mst" target="_blank" rel="noopener noreferrer">blog.naver.com/ysw1mst</a></li>
        </ul>
      </div>
    </div>
  </div>
  <footer class="about__footer">&copy; {{ site.time | date: "%Y" }} Swimming-Yang</footer>
</section>
