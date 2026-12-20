"use strict";

// Illustration designed for this book: tile → exploded construction → Mầm-01.
function coverArt() {
  return `<svg class="cover-art" viewBox="0 0 360 272" aria-hidden="true" focusable="false">
  <defs>
    <pattern id="cover-grid" width="15" height="15" patternUnits="userSpaceOnUse">
      <path d="M15 0H0V15" fill="none" stroke="#91aaa6" stroke-width=".45" opacity=".7"/>
    </pattern>
  </defs>
  <rect x="11" y="11" width="338" height="241" rx="7" fill="url(#cover-grid)" stroke="#91aaa6" stroke-width=".8"/>
  <g fill="none" stroke="#8da39f" stroke-width="1">
    <path d="M26 221H332M50 38V216m-6-7 6 7 6-7M296 41h33m-5-4 5 4-5 4"/>
    <path d="M117 142h47m-8-5 8 5-8 5M194 51h102m-8-5 8 5-8 5" stroke-dasharray="3 4"/>
    <path d="m200 207 80 23 52-24-74-24Z" fill="#cadbd1" stroke="#6c8880"/>
    <path d="M210 211l49-20m-32 24 49-20m-31 25 49-20m-28 25 49-21m-98-4 79 25m-67-31 80 24m-67-29 80 23"/>
  </g>
  <g transform="translate(60 103)" shape-rendering="crispEdges">
    <path fill="#20383c" d="M8 0h40v8h8v32h-8v8H8v-8H0V8h8z"/>
    <path fill="#47887b" d="M8 8h40v24H8z"/><path fill="#a9dbbf" d="M8 8h32v8H8zm8 32h8v8h-8zm16 0h8v8h-8z"/>
    <path fill="#20383c" d="M16 16h24v16H16z"/><path fill="#f2ba6d" d="M16 20h8v8h-8zm16 0h8v8h-8z"/>
  </g>
  <g fill="#47887b"><rect x="127" y="119" width="7" height="7"/><rect x="145" y="109" width="10" height="10"/><rect x="158" y="95" width="12" height="12"/></g>
  <g stroke="#20383c" stroke-width="2.3" stroke-linejoin="round">
    <path fill="#273e48" d="M232 176l27 8v24l-27-8zm43-1 27 8v22l-27-7z"/>
    <path fill="#87c2ae" d="m225 197 26 8 11-4v10l-13 6-24-8zm47 1 25 8 11-5v10l-11 6-25-8z"/>
    <path fill="#438375" d="m220 129 53 15 29-14v48l-29 14-53-15z"/>
    <path fill="#8ac7ab" d="m220 129 28-12 54 13-29 14z"/>
    <path fill="#26655f" d="m273 144 29-14v48l-29 14z"/>
    <path fill="#20383c" d="m231 149 30 8v9l-30-8z"/>
    <path fill="#e6ae6c" d="m235 151 22 6v5l-22-6z" stroke="none"/>
    <path fill="#8ac7ab" d="m202 137 15 4v29l-15-4-8-10v-14zm103-4 15-7 7 4v27l-16 10-6-4z"/>
    <path fill="#20383c" d="m247 109 23 7v13l-23-6z"/>
    <path fill="#8ac7ab" d="m228 75 28-13 54 15-28 13z"/>
    <path fill="#68a794" d="m228 75 54 15v37l-54-16z"/>
    <path fill="#34786f" d="m282 90 28-13v36l-28 14z"/>
    <path fill="#213842" d="m236 87 38 11v19l-38-11z"/>
    <path fill="#f2ba6d" d="m244 94 7 2v7l-7-2zm15 4 7 2v7l-7-2z" stroke="none"/>
    <circle cx="303" cy="95" r="4" fill="#e6ae6c"/>
    <path d="m266 67 0-18m-6-1 12 3" stroke="#20383c" fill="none"/>
  </g>
  <g fill="#42615f" font-family="monospace" font-size="9" letter-spacing="1.1">
    <text x="21" y="26">FIG. 01</text><text x="60" y="180">SPRITE</text>
    <text x="232" y="244">MẦM-01</text><text x="289" y="27">2D → 3D</text>
  </g>
</svg>`;
}

function chapterGrid() {
  return `<svg class="chapter-grid" viewBox="0 0 360 220" aria-hidden="true" focusable="false">
    <g fill="none" stroke="#6b958e" stroke-width="1">
      <path d="M0 40h360M0 80h360M0 120h360M0 160h360M0 200h360M40 0v220M80 0v220M120 0v220M160 0v220M200 0v220M240 0v220M280 0v220M320 0v220" opacity=".35"/>
      <path d="m128 141 75-41 77 41-76 42zm0 0v41l76 41 76-41v-41m-76 42v40m-1-123V55m-6 7 6-7 6 7" opacity=".8"/>
    </g>
    <g fill="#487d73" opacity=".48"><rect x="144" y="26" width="12" height="12"/><rect x="176" y="49" width="22" height="22"/><rect x="231" y="22" width="34" height="34"/><rect x="306" y="76" width="14" height="14"/></g>
  </svg>`;
}

module.exports = { coverArt, chapterGrid };
