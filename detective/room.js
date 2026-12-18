// Button centres in percent of the full, uncropped 720 × 450 illustration.
export const hotspots = [
  { id: 'fridge', label: '冷藏櫃', x: 19, y: 62 },
  { id: 'window', label: '窗框', x: 72, y: 32 },
  { id: 'chair', label: '木椅', x: 45, y: 57 },
  { id: 'lamp', label: '吊燈', x: 34, y: 11.5 },
];

export const roomArt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 450" role="img" aria-label="海邊街屋的交屋現場，左側是薄荷綠冷藏櫃，拱門通往庭院，右側的窗戶面海。" stroke-linecap="round" stroke-linejoin="round">
  <defs>
    <linearGradient id="tgRoomWall" x2=".95" y2=".35">
      <stop stop-color="#e9b777"/><stop offset=".5" stop-color="#ffdf9f"/><stop offset="1" stop-color="#ffe9ba"/>
    </linearGradient>
    <linearGradient id="tgRoomFloor" x2=".16" y2="1">
      <stop stop-color="#ad6548"/><stop offset="1" stop-color="#eea268"/>
    </linearGradient>
    <linearGradient id="tgRoomEnamel" x2=".85" y2=".45">
      <stop stop-color="#d4f6ce"/><stop offset=".43" stop-color="#8edfbf"/><stop offset="1" stop-color="#5abfa9"/>
    </linearGradient>
    <linearGradient id="tgRoomSky" x2="0" y2="1">
      <stop stop-color="#7ccfd4"/><stop offset=".49" stop-color="#ffe3a4"/><stop offset="1" stop-color="#ff9a66"/>
    </linearGradient>
    <radialGradient id="tgRoomHalo">
      <stop stop-color="#fffac3"/><stop offset="1" stop-color="#ffed88" stop-opacity="0"/>
    </radialGradient>
    <pattern id="tgRoomTile" width="48" height="48" patternUnits="userSpaceOnUse" y="266">
      <path d="M0 0H48V48H0Z" fill="#e8e9c2" stroke="#709885" stroke-width="2"/>
      <path d="M24 4Q11 15 21 21Q15 11 4 24Q15 37 21 27Q11 33 24 44Q37 33 27 27Q33 37 44 24Q33 11 27 21Q37 15 24 4" fill="#468982"/>
      <path d="M5 5q8 0 8 8q-8 0-8-8M43 5q-8 0-8 8q8 0 8-8M5 43q8 0 8-8q-8 0-8 8M43 43q-8 0-8-8q8 0 8 8" fill="#87b197"/>
      <circle cx="24" cy="24" r="5" fill="#db8158" stroke="#faf0cd" stroke-width="2"/>
    </pattern>
    <clipPath id="tgRoomArch"><path d="M280 335V160a83 83 0 0 1 166 0v175Z"/></clipPath>
    <clipPath id="tgRoomView"><path d="M497 91H662V220H497Z"/></clipPath>
  </defs>

  <path fill="url(#tgRoomWall)" d="M0 0H720V344H0Z"/>
  <path fill="#ffefbd" d="M450 0H517L201 334H133ZM557 0H720V82L485 334H244Z" opacity=".5"/>
  <path d="M0 0H720V21H0Z" fill="#764133"/>
  <path d="M0 6H720M0 18H720" stroke="#ac6043" stroke-width="5"/>
  <path d="M0 23H720V29H0Z" fill="#855133" opacity=".2"/>
  <path d="M0 265H720V315H0Z" fill="url(#tgRoomTile)"/>
  <path d="M0 261H720M0 317H720" stroke="#387570" stroke-width="7"/>
  <path d="M0 320H720V340H0Z" fill="#864b35"/>
  <path d="M0 324H720" stroke="#b06a47" stroke-width="4"/>
  <path d="M0 337H720V450H0Z" fill="url(#tgRoomFloor)"/>
  <path fill="#ffd687" d="M297 335H443L381 450H106ZM510 337H657L631 367H482ZM476 374H625L558 450H399Z"/>
  <g stroke="#86472f" stroke-width="2" opacity=".41">
    <path d="M0 358H720M0 393H720M0 442H720M65 337L-121 450M161 337L31 450M260 337L193 450M357 337V450M455 337L517 450M554 337L681 450M652 337L842 450"/>
  </g>
  <path d="M138 388l45-27h50l-29 27ZM381 445l-10 5h-23v-5ZM450 439l39-42h-35l-44 42Z" fill="#ffe7a5" opacity=".53"/>

  <!-- A shallow brick arch, an open panelled door and the sunlit courtyard. -->
  <path d="M267 333V160a96 96 0 0 1 192 0v173" fill="none" stroke="#a05238" stroke-width="21"/>
  <path d="M267 331V160a96 96 0 0 1 192 0v171" fill="none" stroke="#da8358" stroke-width="14" stroke-dasharray="26 3"/>
  <path d="M278 335V160a85 85 0 0 1 170 0v175Z" fill="#ffedc7" stroke="#733d2a" stroke-width="5"/>
  <g clip-path="url(#tgRoomArch)">
    <path fill="url(#tgRoomSky)" d="M276 74H451V207H276Z"/>
    <path fill="#fffae1" d="M319 128q1-12 18-11q9-18 23-3q18-3 21 14Z"/>
    <path d="M287 212V175L391 136L452 159V210Z" fill="#b75536"/>
    <path d="M287 178L391 136L452 159M380 149L360 168M393 147L389 166M404 149L418 165" stroke="#e9894c" stroke-width="5" fill="none"/>
    <path d="M279 179H448V298H279Z" fill="#ffe1a3"/>
    <path d="M277 173H449V182H277Z" fill="#904b30"/>
    <path d="M287 184H450L407 199H287Z" fill="#e79b5d"/>
    <path d="M293 204H357V233H293Z" fill="#c47147"/>
    <path d="M309 213h10v10h-10ZM335 213h10v10h-10Z" fill="#fff2bb"/>
    <path d="M276 288H459V339H276Z" fill="#f9bc71"/>
    <path d="M280 306H452M280 328H452M358 288L331 334M408 288L421 334" stroke="#e99254" stroke-width="2"/>
    <path d="M452 254Q423 221 432 174L409 134M431 185L464 133" fill="none" stroke="#775339" stroke-width="9"/>
    <path d="M408 88q-14 7-9 18q-29 1-22 24q-8 15 15 18q6 20 25 9q8 17 22 4q8 12 21 6V88Z" fill="#46836a"/>
    <path d="M403 97q-18 3-11 20q-18 3-13 17q12 8 21-5q11 12 20-2q13 11 26-4L423 91Z" fill="#92b953"/>
    <g fill="#fc9770"><circle cx="401" cy="139" r="6"/><circle cx="428" cy="125" r="5"/><circle cx="415" cy="112" r="5"/></g>
    <path d="M268 291V237q25-16 36 6q15-14 23 4q21-4 21 17q19-7 24 27ZM405 291q-2-28 19-29q-2-23 19-25l15 6v48Z" fill="#609265"/>
    <path d="M280 165L324 184V315L280 334Z" fill="#267e79" stroke="#254c47" stroke-width="5"/>
    <path d="M289 183L313 192V242L289 239ZM289 251L313 252V303L289 312Z" fill="#53ad97" stroke="#195e5b" stroke-width="4"/>
    <circle cx="316" cy="251" r="5" fill="#fed06f" stroke="#71482c" stroke-width="2"/>
    <ellipse cx="378" cy="308" rx="55" ry="9" fill="#9c4a31" opacity=".34"/>
    <g stroke="#653c2c" stroke-width="5">
      <path d="M361 265L356 309M414 264L419 311M384 256L381 293M429 254L432 292" fill="none" stroke-width="9"/>
      <path d="M377 257L371 199M428 255L426 196" fill="none" stroke-width="10"/>
      <path d="M368 198L430 195L431 213L370 216Z" fill="#dc7d38"/>
      <path d="M389 217L391 252M409 216L410 252" stroke="#955024" stroke-width="7"/>
      <path d="M351 265L376 249H430L418 265L351 267Z" fill="#ffc76b"/>
      <path d="M352 265H418V275H352Z" fill="#c36736"/>
    </g>
    <path d="M375 203l48-3M364 260l48-1" stroke="#f6b865" stroke-width="3"/>
  </g>
  <path d="M278 159H448M363 79V157M302 105L363 159L423 105" fill="none" stroke="#774532" stroke-width="6"/>
  <path d="M332 159a31 31 0 0 1 62 0" stroke="#774532" stroke-width="6" fill="#f6b85b"/>
  <path d="M264 336H464L471 344H254Z" fill="#9d5d43" stroke="#653927" stroke-width="3"/>
  <path d="M270 337H459" stroke="#f3b479" stroke-width="4"/>

  <!-- A west-facing wooden window over the sea. -->
  <path d="M477 74H673V237H477Z" fill="#a45b37" opacity=".38" transform="translate(-6 7)"/>
  <path d="M484 77H676V233H484Z" fill="#cd814c" stroke="#683e2e" stroke-width="5"/>
  <g clip-path="url(#tgRoomView)">
    <path fill="url(#tgRoomSky)" d="M497 91H662V183H497Z"/>
    <path d="M499 123h48q-1-9-13-9q-6-15-19-3q-13-3-16 12M606 119H674V99q-19-8-27 7q-8-3-14 5q-21-2-27 8" fill="#fff6ce"/>
    <circle cx="612" cy="168" r="29" fill="#ffdf83"/>
    <circle cx="612" cy="168" r="23" fill="#fff9cb"/>
    <path d="M496 180q28-17 50-10l27 9h44q32-5 49-15v22H496Z" fill="#749a94"/>
    <path d="M492 179H668V225H492Z" fill="#379a9d"/>
    <path d="M492 186L550 190L571 187L590 190L664 183V196L629 199L592 198L546 204L492 199Z" fill="#69c9be"/>
    <path d="M592 182H633M601 187H622M598 193H626M589 199H616M607 205H635M646 190H655M502 211H525M560 200H578" stroke="#ffe29b" stroke-width="3.5"/>
    <g stroke="#374e4a" stroke-width="3.5" fill="none">
      <path d="M563 117q10-5 15 3q3-9 14-9M591 131q7-2 11 4q3-6 10-6M632 149q8-4 12 3q4-7 10-6"/>
    </g>
    <path d="M516 193H552L544 201H524Z" fill="#8e4639"/>
    <path d="M535 191V154L518 191ZM539 166V191H552Z" fill="#fffbe4"/>
  </g>
  <path d="M497 91H662V220H497ZM557 91V220" fill="none" stroke="#693e2e" stroke-width="7"/>
  <path d="M488 83H671M489 87V225M557 94V215" stroke="#f5ac6d" stroke-width="3"/>
  <path d="M526 234H629q0 24-15 24q-1 18-11 17q-8 0-10 9q-4 28-14 22q-9-1-8-23q-10 2-11-11q-14 3-14-15q-18 3-20-23Z" fill="#98552e" opacity=".64"/>
  <path d="M550 236H614q-1 17-11 16q-11-2-13 14q-1 10-6 8q-5-1-5-15q-11 8-14-4q-11-1-15-19Z" fill="#8f4928"/>
  <path d="M542 251q5 14 10 11M599 277q-8 0-10 14M625 255l-2 7" fill="none" stroke="#ae693a" stroke-width="4"/>
  <path d="M473 225H687V238H473Z" fill="#bc7447" stroke="#643e30" stroke-width="4"/>
  <path d="M477 228H683" stroke="#ffbf74" stroke-width="4"/>

  <!-- Enamel cabinet and its inspection label. -->
  <ellipse cx="119" cy="377" rx="119" ry="15" fill="#7b392c" opacity=".34"/>
  <path d="M32 353V127Q32 101 61 101H157Q186 101 188 128V353Z" fill="#a45f37" opacity=".24"/>
  <path d="M66 354V378H84V354M185 354V378H203V354" fill="#503c33" stroke="#2a4942" stroke-width="4"/>
  <g stroke="#214c46" stroke-width="5">
    <path d="M51 129Q51 96 86 96H180Q226 96 226 128V348Q226 368 205 368H72Q51 368 51 348Z" fill="#358e83"/>
    <path d="M51 128Q51 96 84 96H169Q201 96 201 128V206H51Z" fill="url(#tgRoomEnamel)"/>
    <path d="M51 214H201V345Q201 368 178 368H72Q51 368 51 346Z" fill="url(#tgRoomEnamel)"/>
    <path d="M52 206H224V214H52Z" fill="#38685c"/>
  </g>
  <path d="M62 166V126Q62 107 85 107H163M62 225V336Q62 356 78 356H94" stroke="#e1ffdf" stroke-width="6" fill="none"/>
  <path d="M214 132V194M214 227V339" stroke="#58bca5" stroke-width="5"/>
  <path d="M183 155V191M183 230V291" stroke="#2f756b" stroke-width="14"/>
  <path d="M180 151V187M180 226V287" stroke="#554537" stroke-width="13"/>
  <path d="M180 151V187M180 226V287" stroke="#ffe6a8" stroke-width="7"/>
  <g transform="rotate(-4 117 156)">
    <rect x="75" y="130" width="88" height="59" rx="6" fill="#398071" opacity=".55"/>
    <rect x="73" y="125" width="88" height="59" rx="6" fill="#fffae1" stroke="#8a4b32" stroke-width="3"/>
    <path d="M96 120H137L135 132H94Z" fill="#f3ae50"/>
    <text x="117" y="172" fill="#173d3b" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="900">371</text>
  </g>
  <path d="M87 344H160M87 335H160" stroke="#37796c" stroke-width="4"/>

  <!-- Brass pendant and a pleated, amber glass shade. -->
  <circle cx="245" cy="119" r="99" fill="url(#tgRoomHalo)"/>
  <path d="M245 10V93" stroke="#513932" stroke-width="5"/>
  <path d="M225 9H265L256 22H234Z" fill="#41554d" stroke="#45362a" stroke-width="4"/>
  <path d="M233 99V87Q245 76 257 87V99Z" fill="#c67a35" stroke="#68432c" stroke-width="4"/>
  <path d="M197 127Q201 95 245 93Q289 95 293 127Z" fill="#ffb32f" stroke="#754528" stroke-width="4"/>
  <path d="M218 125Q222 104 239 98M271 125Q267 104 251 98" stroke="#ffe88e" stroke-width="6" fill="none"/>
  <ellipse cx="245" cy="128" rx="48" ry="8" fill="#ffea88" stroke="#784027" stroke-width="4"/>
  <path d="M231 127a14 14 0 0 0 28 0" fill="#fffbd4" stroke="#eda93c" stroke-width="3"/>
  <path d="M216 144L209 154M245 152V164M274 144L281 154" stroke="#fff7c6" stroke-width="5"/>

  <!-- Potted leaves in the foreground and a basket of mangoes. -->
  <ellipse cx="646" cy="384" rx="78" ry="12" fill="#7b392c" opacity=".3"/>
  <path d="M665 337Q626 288 648 266Q673 283 665 337M673 337Q659 262 709 239Q731 281 673 337" fill="#277666" stroke="#205848" stroke-width="3"/>
  <path d="M674 339Q675 291 722 288Q722 327 674 339M661 340Q611 342 604 301Q648 294 661 340" fill="#68a451" stroke="#336c45" stroke-width="3"/>
  <path d="M666 342L647 280M665 342Q677 291 704 258M667 347Q645 317 618 309M677 341L712 298" fill="none" stroke="#c3d275" stroke-width="3"/>
  <path d="M636 336H698L689 381Q666 388 646 381Z" fill="#c3623e" stroke="#743e2e" stroke-width="4"/>
  <path d="M644 344H658L662 380H649Z" fill="#ed9461"/>
  <rect x="630" y="331" width="74" height="14" rx="4" fill="#ec8c54" stroke="#723f2e" stroke-width="4"/>
  <ellipse cx="520" cy="406" rx="91" ry="12" fill="#78392d" opacity=".3"/>
  <path d="M455 359Q461 303 521 303Q581 303 585 359" fill="none" stroke="#835132" stroke-width="9"/>
  <path d="M455 359Q461 303 521 303Q581 303 585 359" fill="none" stroke="#ebb262" stroke-width="4"/>
  <ellipse cx="521" cy="361" rx="75" ry="15" fill="#9b5232" stroke="#673d28" stroke-width="4"/>
  <g stroke="#8a4a28" stroke-width="3">
    <path d="M470 352q-3-25 20-27q28 1 24 30q-21 17-44-3Z" fill="#f9813f"/>
    <path d="M512 351q-3-26 19-30q28-3 27 28q-21 18-46 2Z" fill="#ffb52f"/>
    <path d="M536 364q4-25 26-27q19 1 19 22q-23 20-45 5Z" fill="#ed6742"/>
    <path d="M488 366q0-24 26-24q24 0 25 25q-23 14-51-1Z" fill="#ffcb47"/>
    <path d="M454 361q2-21 25-18q16 4 14 22q-22 12-39-4Z" fill="#ffae2c"/>
  </g>
  <path d="M495 327q-15-22-41-9q19 15 41 9M528 321q17-18 40-6q-12 11-40 6" fill="#478353"/>
  <path d="M501 352l8-4M547 351l7-5M465 353l5-3" stroke="#ffe395" stroke-width="4"/>
  <path d="M447 360Q519 377 595 360L578 396Q518 414 464 396Z" fill="#ce8040" stroke="#76432b" stroke-width="4"/>
  <path d="M451 366Q515 383 592 366M461 384Q516 401 582 384M470 371L481 398M495 376L500 402M523 378V402M552 375L547 399M576 371L567 395" stroke="#f6be70" stroke-width="5" fill="none"/>
</svg>`;
