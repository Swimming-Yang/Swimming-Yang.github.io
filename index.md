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
      <a href="{{ '/portfolio/' | relative_url }}">소개</a>
      <a href="https://github.com/Swimming-Yang" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://blog.naver.com/ysw1mst" target="_blank" rel="noopener noreferrer">블로그</a>
    </nav>
  </header>

  <div class="hero__content">
    <span class="hero__badge">SWIMMING IN CODE</span>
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

  <a class="hero__down" href="{{ '/portfolio/' | relative_url }}" aria-label="소개 보러 가기"></a>
</section>
