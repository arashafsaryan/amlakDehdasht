export default function IconSprite() {
  return (
    <svg aria-hidden="true" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }} focusable="false">
      <defs>
        <linearGradient id="logoGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8054ef" />
          <stop offset="1" stopColor="#458bd6" />
        </linearGradient>
        <linearGradient id="roofGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8db4fa" />
          <stop offset=".55" stopColor="#688fe7" />
          <stop offset="1" stopColor="#566fd3" />
        </linearGradient>
        <linearGradient id="pinGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9470ff" />
          <stop offset="1" stopColor="#4d2bc8" />
        </linearGradient>
        <linearGradient id="platformGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9dcf6" />
        </linearGradient>
        <linearGradient id="wallGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dedfff" />
        </linearGradient>

        <symbol id="cute-house-scene" viewBox="0 0 350 300">
          <ellipse cx="172" cy="263" rx="132" ry="23" fill="#7574c8" opacity=".12" />
          <path
            d="M25 128C-1 88 21 40 66 44c25-40 91-36 106-2 40-13 82 15 73 51 35 20 26 66-12 75L49 193C17 186 4 157 25 128Z"
            fill="#dcd4ff"
            opacity=".62"
          />
          <circle cx="39" cy="117" r="34" fill="#b99df9" opacity=".34" />
          <path d="M27 207 144 155 312 203 188 268 27 225Z" fill="url(#platformGradient)" />
          <path d="M27 207v18l160 54 125-64v-12l-124 65Z" fill="#d5d9f2" />
          <path d="m49 205 98-41 140 41-101 50Z" fill="#98d99e" opacity=".7" />
          <path d="m61 204 88-35 126 37-91 44Z" fill="#c7ecc0" />
          <ellipse cx="80" cy="211" rx="25" ry="8" fill="#5c9e69" opacity=".22" />
          <path d="M80 153v49" stroke="#705344" strokeWidth="5" strokeLinecap="round" />
          <circle cx="78" cy="149" r="25" fill="#66c77d" />
          <circle cx="68" cy="157" r="18" fill="#52b66e" />
          <circle cx="91" cy="143" r="17" fill="#83d892" />
          <path d="m107 206 94 28 52-31-95-24Z" fill="#514c95" opacity=".13" />
          <path d="M114 135 193 153v69l-79-22Z" fill="url(#wallGradient)" />
          <path d="m193 153 53-25v68l-53 26Z" fill="#d6dcff" />
          <path d="M104 132 170 85l91 34-68 39Z" fill="url(#roofGradient)" />
          <path d="m104 132 89 26 68-39-5 13-62 37-91-27Z" fill="#597cd5" opacity=".65" />
          <path d="M169 86 260 119l-19 9-80-31Z" fill="#a3c4ff" opacity=".65" />
          <path d="m191 137 55-25 8 7-55 27Z" fill="#6d91e8" />
          <path d="M146 164 167 169v38l-21-6Z" fill="#6578d9" />
          <path d="M150 168 164 171v32l-14-4Z" fill="#8e9ef0" />
          <circle cx="161" cy="185" r="1.7" fill="#fff" />
          <path d="m121 151 17 4v21l-17-5Z" fill="#778de0" />
          <path d="m125 155 10 2v15l-10-3Z" fill="#d9e8ff" />
          <path d="m207 161 27-12v25l-27 12Z" fill="#778de0" />
          <path d="m211 162 20-9v18l-20 9Z" fill="#e3ecff" />
          <path d="m221 157 1 20M211 170l20-9" stroke="#7b8bd5" strokeWidth="1.5" />
          <path d="m215 88 13 5v19l-13-5Z" fill="#d9d7f7" />
          <path d="m213 86 14 5 6-3-14-5Z" fill="#fff" />
          <ellipse cx="282" cy="222" rx="22" ry="7" fill="#538e60" opacity=".2" />
          <path d="M282 173v43" stroke="#715343" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="281" cy="167" r="22" fill="#5abb73" />
          <circle cx="290" cy="161" r="17" fill="#7cd58b" />
          <circle cx="272" cy="175" r="14" fill="#48aa67" />
          <circle cx="109" cy="216" r="10" fill="#7dcc85" />
          <circle cx="118" cy="219" r="8" fill="#65bb76" />
          <g transform="translate(152 19)">
            <ellipse cx="40" cy="92" rx="23" ry="7" fill="#6758b9" opacity=".17" />
            <path
              d="M39 5C18 5 4 21 4 41c0 24 27 48 35 54 8-6 35-30 35-54C74 21 60 5 39 5Z"
              fill="url(#pinGradient)"
            />
            <path d="M18 15C8 26 8 43 14 55" fill="none" stroke="#b9a4ff" strokeWidth="4" strokeLinecap="round" opacity=".6" />
            <ellipse cx="39" cy="38" rx="14" ry="18" fill="#f4f1ff" />
            <ellipse cx="39" cy="38" rx="7" ry="11" fill="#6945d8" opacity=".8" />
          </g>
        </symbol>
      </defs>

      <symbol id="i-user" viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c.7-4 3.2-6 7-6s6.3 2 7 6" />
      </symbol>
      <symbol id="i-plus" viewBox="0 0 24 24">
        <path d="M12 5v14M5 12h14" />
      </symbol>
      <symbol id="i-search" viewBox="0 0 24 24">
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.5 4.5" />
      </symbol>
      <symbol id="i-arrow-left" viewBox="0 0 24 24">
        <path d="M20 12H4m6-6-6 6 6 6" />
      </symbol>
      <symbol id="i-arrow-up" viewBox="0 0 24 24">
        <path d="m6 12 6-6 6 6M12 6v13" />
      </symbol>
      <symbol id="i-expand" viewBox="0 0 24 24">
        <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
      </symbol>
      <symbol id="i-chevron-down" viewBox="0 0 24 24">
        <path d="m7 9.5 5 5 5-5" />
      </symbol>
      <symbol id="i-chevron-left" viewBox="0 0 24 24">
        <path d="m14.5 6-6 6 6 6" />
      </symbol>
      <symbol id="i-chevron-right" viewBox="0 0 24 24">
        <path d="m9.5 6 6 6-6 6" />
      </symbol>
      <symbol id="i-pin" viewBox="0 0 24 24">
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </symbol>
      <symbol id="i-home" viewBox="0 0 24 24">
        <path d="m3 11 9-8 9 8M5.5 9.5V21h13V9.5M9 21v-7h6v7" />
      </symbol>
      <symbol id="i-ruler" viewBox="0 0 24 24">
        <path d="M4 17 17 4l3 3L7 20H4v-3Z" />
        <path d="m14 7 3 3m-6 0 2 2m-5 1 2 2" />
      </symbol>
      <symbol id="i-layers" viewBox="0 0 24 24">
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </symbol>
      <symbol id="i-clock" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </symbol>
      <symbol id="i-shield" viewBox="0 0 24 24">
        <path d="M12 3 4.5 6v5.5c0 4.7 3.2 8 7.5 9.5 4.3-1.5 7.5-4.8 7.5-9.5V6L12 3Z" />
        <path d="m9 12 2 2 4-4" />
      </symbol>
      <symbol id="i-headset" viewBox="0 0 24 24">
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="13" width="4" height="7" rx="2" />
        <rect x="17" y="13" width="4" height="7" rx="2" />
        <path d="M19 20c-1 1.5-3 2-5 2" />
      </symbol>
      <symbol id="i-heart" viewBox="0 0 24 24">
        <path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z" />
      </symbol>
      <symbol id="i-bed" viewBox="0 0 24 24">
        <path d="M3 18V8m0 6h18v4M3 14h5v-3h4a3 3 0 0 1 3 3v1m0-1h4a2 2 0 0 1 2 2M6 18v2m12-2v2" />
      </symbol>
      <symbol id="i-bath" viewBox="0 0 24 24">
        <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3ZM6 12V5.5A1.5 1.5 0 0 1 7.5 4h1A1.5 1.5 0 0 1 10 5.5V6M6 19l-1 2m14-2 1 2" />
      </symbol>
      <symbol id="i-car" viewBox="0 0 24 24">
        <path d="M4 16v-3l2-5h12l2 5v3M4 13h16M6 16v2m12-2v2" />
        <circle cx="7.5" cy="16" r="1.6" />
        <circle cx="16.5" cy="16" r="1.6" />
      </symbol>
      <symbol id="i-building" viewBox="0 0 24 24">
        <path d="M5 21V4h10v17M15 9h4v12M3 21h18M8 8h4m-4 4h4m-4 4h4" />
      </symbol>
      <symbol id="i-users" viewBox="0 0 24 24">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c.5-4 2.5-6 6-6s5.5 2 6 6M16 5.5a3 3 0 0 1 0 5.5m1 3c2.5.5 3.7 2.5 4 5" />
      </symbol>
      <symbol id="i-award" viewBox="0 0 24 24">
        <circle cx="12" cy="9" r="6" />
        <path d="m8.5 14-1 7 4.5-2 4.5 2-1-7M12 6.5l.8 1.6 1.8.2-1.3 1.3.3 1.8L12 10.6l-1.6.8.3-1.8-1.3-1.3 1.8-.2.8-1.6Z" />
      </symbol>
      <symbol id="i-phone" viewBox="0 0 24 24">
        <path d="M6.5 3h3l1.5 5-2 1.5a15 15 0 0 0 5.5 5.5l1.5-2 5 1.5v3c0 2-1.5 3.5-3.5 3.5C9.5 21 3 14.5 3 6.5 3 4.5 4.5 3 6.5 3Z" />
      </symbol>
      <symbol id="i-mail" viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
      </symbol>
      <symbol id="i-menu" viewBox="0 0 24 24">
        <path d="M4 7h16M4 12h16M4 17h16" />
      </symbol>
      <symbol id="i-x" viewBox="0 0 24 24">
        <path d="m6 6 12 12M18 6 6 18" />
      </symbol>
      <symbol id="i-check" viewBox="0 0 24 24">
        <path d="m5 12 4.5 4.5L19 7" />
      </symbol>
      <symbol id="i-key" viewBox="0 0 24 24">
        <circle cx="8" cy="15" r="4" />
        <path d="m11 12 9-9m-4 4 3 3m-6 0 2 2" />
      </symbol>
      <symbol id="i-calculator" viewBox="0 0 24 24">
        <rect x="4" y="2.5" width="16" height="19" rx="3" />
        <path d="M7 6h10v4H7zM8 14h1m3 0h1m3 0h1M8 18h1m3 0h1m3 0h1" />
      </symbol>
      <symbol id="i-chart" viewBox="0 0 24 24">
        <path d="M4 20V10m6 10V4m6 16v-7m4 7H2" />
      </symbol>
      <symbol id="i-doc" viewBox="0 0 24 24">
        <path d="M6 3h8l4 4v14H6V3Z" />
        <path d="M14 3v5h4M9 12h6m-6 4h6" />
      </symbol>
      <symbol id="i-sparkles" viewBox="0 0 24 24">
        <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Zm7 11 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z" />
      </symbol>
      <symbol id="i-star" viewBox="0 0 24 24">
        <path d="m12 3.5 2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6L3.3 9.9l6-.9L12 3.5Z" />
      </symbol>
      <symbol id="i-send" viewBox="0 0 24 24">
        <path d="M21 3 3 10.5l7 3 3 7L21 3Zm0 0-11 10.5" />
      </symbol>
      <symbol id="i-logout" viewBox="0 0 24 24">
        <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4m5-4 4-4-4-4m4 4H9" />
      </symbol>
      <symbol id="i-whatsapp" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          stroke="none"
          d="M12.1 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12.1 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12.1 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.5 7.5 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.5.3-.4c.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.5 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3Z"
        />
      </symbol>
    </svg>
  );
}
