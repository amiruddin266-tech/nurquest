import type { ReactNode } from 'react';
import type { IllustrationProps } from '@/types/game';

const common = { stroke: '#17324D', strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

function SceneContent({ type }: Pick<IllustrationProps, 'type'>): ReactNode {
  switch (type) {
    case 'elephant':
      return (
        <>
          <circle cx="70" cy="41" r="26" fill="#FFD166" opacity=".65" />
          <path d="M0 170c44-29 79-18 111 3s70 17 129-9v56H0z" fill="#F0B86E" />
          <path d="M113 126c1-32 19-51 48-51 27 0 46 19 46 49v34h-17v-27h-57v27h-17z" fill="#A8BED0" {...common} />
          <ellipse cx="191" cy="101" rx="25" ry="30" fill="#BDD0DC" {...common} />
          <path d="M207 109c19 13 15 43-1 50-10 4-15-5-6-10 10-6 8-20 1-25" fill="none" {...common} />
          <circle cx="199" cy="94" r="2.8" fill="#17324D" />
          <path d="M179 91c-20-16-30 4-18 22 8 11 23 3 18-22z" fill="#93B0C5" {...common} />
          <path d="M40 72q10-14 20 0M61 62q10-14 20 0M84 77q9-13 18 0" fill="none" {...common} strokeWidth="2" />
          <path d="M22 159l20-48 20 48M29 142h26M75 164l15-37 15 37M81 149h18" fill="#45A585" {...common} />
        </>
      );
    case 'whale':
      return (
        <>
          <circle cx="189" cy="45" r="24" fill="#FFD166" />
          <path d="M0 108c35-18 57 15 91 0s58 12 87-2 48-5 62 4v110H0z" fill="#51B7C7" />
          <path d="M0 139c34-17 63 10 94-2s62 16 96-2 46-4 50 1" fill="none" stroke="#D7F5F4" strokeWidth="5" />
          <path d="M55 161c24-40 91-40 119 0 14 0 24-9 33-18 4 17-2 28-15 34 11 3 17 10 20 19-14 0-27-4-38-14-34 27-97 19-119-21z" fill="#265B7F" {...common} />
          <circle cx="80" cy="153" r="3" fill="#FFF9E9" />
          <path d="M60 142c-8-19 1-31 11-37-1 11 4 17 12 21 0-13 7-22 16-25 1 15-5 28-19 38" fill="#A9E2DF" {...common} />
          <circle cx="34" cy="181" r="5" fill="none" stroke="#D7F5F4" strokeWidth="3" />
          <circle cx="42" cy="162" r="3" fill="none" stroke="#D7F5F4" strokeWidth="2" />
          <circle cx="211" cy="122" r="4" fill="none" stroke="#D7F5F4" strokeWidth="2" />
        </>
      );
    case 'ark':
      return (
        <>
          <circle cx="49" cy="44" r="25" fill="#FFD166" />
          <path d="M0 145c38-25 64 14 101-4s68 16 103-4c13-8 25-7 36 0v83H0z" fill="#3DA9B7" />
          <path d="M0 178c39-24 69 13 108-6s69 20 108-3c9-5 17-5 24-2" fill="none" stroke="#CFF3EE" strokeWidth="5" />
          <path d="M48 107h151l-22 58H70z" fill="#A96042" {...common} />
          <path d="M71 106V71h104v35" fill="#F1C47B" {...common} />
          <path d="M112 71V42h48v29M136 42V22" fill="none" {...common} />
          <path d="M137 23q26 6 34 21h-34z" fill="#FF7A68" {...common} />
          <rect x="88" y="84" width="22" height="22" rx="11" fill="#5CB8C9" {...common} />
          <rect x="136" y="84" width="22" height="22" rx="11" fill="#5CB8C9" {...common} />
          <path d="M26 90q10-15 21 0M191 66q10-15 21 0" fill="none" {...common} strokeWidth="2" />
        </>
      );
    case 'hoopoe':
      return (
        <>
          <circle cx="180" cy="48" r="26" fill="#FFD166" />
          <path d="M0 172c39-26 72-17 105 4s76 12 135-13v57H0z" fill="#F2C680" />
          <path d="M49 181c19-51 30-81 65-104" fill="none" stroke="#6C8651" strokeWidth="8" strokeLinecap="round" />
          <path d="M103 100c11-33 45-40 67-20 18 16 14 49-11 61-31 15-67-8-56-41z" fill="#D89555" {...common} />
          <path d="M158 84c20-12 38-4 40 9-15 2-23 0-38-4" fill="#F4B664" {...common} />
          <path d="M112 92c-5-22-1-39 13-53M121 82c1-24 9-41 23-50M132 78c7-21 18-33 34-36" fill="none" {...common} />
          <path d="M103 103c10 5 20 5 31 0-2 23-14 34-33 33" fill="#213A59" {...common} />
          <path d="M111 116l24 9M115 104l28 13" stroke="#FFF4D8" strokeWidth="4" />
          <circle cx="171" cy="81" r="3" fill="#17324D" />
          <path d="M137 140l-4 20M151 139l6 19M127 161h12M153 159h12" fill="none" {...common} />
          <path d="M32 68q10-15 21 0M55 53q10-15 21 0" fill="none" {...common} strokeWidth="2" />
        </>
      );
    case 'cave':
      return (
        <>
          <circle cx="196" cy="44" r="25" fill="#FFD166" />
          <path d="M0 196C21 117 48 46 112 35c64-11 110 63 128 161v24H0z" fill="#C9845D" />
          <path d="M54 199c5-74 26-111 70-111s65 39 68 111" fill="#203451" {...common} />
          <path d="M105 199c1-37 9-57 26-57s27 22 27 57" fill="#FFD166" opacity=".65" />
          <path d="M15 197c26-19 47-11 70 0s49 8 80-3 53-8 75 2v24H0z" fill="#E4A56F" />
          <path d="M80 58l11 15 18-8M168 67l-10 16 14 10" fill="none" stroke="#9D5F4A" strokeWidth="6" />
          <circle cx="33" cy="50" r="3" fill="#FFF9E9" />
          <circle cx="54" cy="31" r="2" fill="#FFF9E9" />
          <circle cx="150" cy="28" r="3" fill="#FFF9E9" />
        </>
      );
    case 'staff':
      return (
        <>
          <circle cx="190" cy="42" r="24" fill="#FFD166" />
          <path d="M0 90c39-23 76 19 120-2s81 13 120-4v136H0z" fill="#49AFC3" />
          <path d="M93 220c10-53 15-104 26-137 13 33 20 84 30 137z" fill="#F2C678" />
          <path d="M0 115c36-25 70 13 103-1M139 113c39-24 69 10 101-7M0 156c37-20 64 14 97-5M149 153c35-19 62 9 91-3" fill="none" stroke="#D9F7F5" strokeWidth="5" />
          <path d="M91 192c12-36 27-86 29-138 2-20-3-28-15-26-14 2-12 19 1 18" fill="none" stroke="#76513E" strokeWidth="7" strokeLinecap="round" />
          <path d="M38 50q10-14 20 0M62 66q10-14 20 0" fill="none" {...common} strokeWidth="2" />
          <path d="M183 177l9-22 9 22M196 188l10-23 10 23" fill="#3C8C71" {...common} />
        </>
      );
    case 'lantern':
      return (
        <>
          <circle cx="120" cy="93" r="61" fill="#FFD166" opacity=".28" />
          <path d="M0 185c38-21 75-12 111 6s77 13 129-7v36H0z" fill="#725A78" />
          <path d="M102 46h36M111 46c0-14 18-14 18 0M95 72h50l-7 92H102z" fill="#FFB95C" {...common} />
          <path d="M104 82h32l-5 67h-22z" fill="#FFF1A8" {...common} />
          <path d="M109 117c11-8 18-16 19-26 11 16 7 34-5 45-8 7-17-8-14-19z" fill="#FF7A68" />
          <path d="M95 72l-13 15M145 72l13 15M102 164h36M110 164l-8 18M130 164l8 18" fill="none" {...common} />
          <circle cx="47" cy="46" r="3" fill="#FFF9E9" />
          <circle cx="187" cy="67" r="3" fill="#FFF9E9" />
          <circle cx="202" cy="35" r="2" fill="#FFF9E9" />
          <path d="M53 101q10-15 21 0M176 121q10-15 21 0" fill="none" stroke="#FFD166" strokeWidth="3" />
        </>
      );
    case 'stars':
      return (
        <>
          <path d="M0 174c37-31 74-33 109-8 33 24 76 24 131-10v64H0z" fill="#C17C59" />
          <path d="M0 190c35-20 68-18 98 2s75 16 142-13v41H0z" fill="#E8A96F" />
          <path d="M177 27c-17 9-18 34-3 45 11 9 29 4 35-9-19 4-31-17-19-34-4-3-8-3-13-2z" fill="#FFD166" {...common} />
          <path d="M48 34l4 9 10 1-8 6 2 10-8-5-9 5 3-10-8-6 10-1zM113 57l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1zM77 95l3 6 7 1-5 5 1 7-6-4-6 4 2-7-6-5 7-1z" fill="#FFF1A8" />
          <circle cx="27" cy="82" r="3" fill="#FFF9E9" />
          <circle cx="145" cy="25" r="3" fill="#FFF9E9" />
          <circle cx="219" cy="103" r="2" fill="#FFF9E9" />
          <path d="M34 174l17-43 17 43M42 154h18M181 169l12-32 13 32M187 153h13" fill="#3B735D" {...common} />
        </>
      );
    case 'quran':
      return (
        <>
          <circle cx="120" cy="91" r="65" fill="#FFD166" opacity=".25" />
          <path d="M0 182c41-24 76-10 111 8 36 18 77 12 129-9v39H0z" fill="#3C8F7C" />
          <path d="M35 87c33-13 59-4 85 17 26-21 52-30 85-17v83c-33-10-59-2-85 20-26-22-52-30-85-20z" fill="#FFF7D6" {...common} />
          <path d="M120 105v85M45 103c25-5 46 2 62 14M45 124c25-5 46 2 62 14M133 117c17-12 38-19 62-14M133 138c17-12 38-19 62-14" fill="none" stroke="#D5A65A" strokeWidth="3" strokeLinecap="round" />
          <path d="M120 70l5 11 12 2-9 8 2 12-10-6-11 6 3-12-9-8 12-2z" fill="#FFD166" {...common} />
          <path d="M63 63q8-12 17 0M172 57q8-12 17 0" fill="none" stroke="#FFD166" strokeWidth="3" />
        </>
      );
    case 'camel':
      return (
        <>
          <circle cx="190" cy="45" r="27" fill="#FFD166" />
          <path d="M0 168c37-26 69-27 101-9 38 21 78 20 139-9v70H0z" fill="#E6A86A" />
          <path d="M56 143c4-35 23-54 49-54 16 0 26 8 34 21 1-24 13-36 29-38 16-2 30 10 32 29l4 43h-19l-4-37c-2-10-9-16-18-15-12 1-13 20-10 52H79c1-16-3-24-12-24-8 0-13 8-11 23z" fill="#C88850" {...common} />
          <path d="M187 75c6-21 24-25 37-17l-8 19-17 7z" fill="#C88850" {...common} />
          <circle cx="211" cy="65" r="2.5" fill="#17324D" />
          <path d="M84 143v37M104 143l4 37M166 142l-2 38M184 141l6 39M77 181h15M103 181h15M157 181h15M184 181h15" fill="none" {...common} />
          <path d="M27 158l15-40 16 40M34 142h17M209 160l10-29 10 29" fill="#46856C" {...common} />
        </>
      );
    default:
      return null;
  }
}

export function Illustration({ type, className = '', label = 'Quran story illustration' }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 220"
      role="img"
      aria-label={label}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="240" height="220" rx="30" fill="#263A64" />
      <SceneContent type={type} />
    </svg>
  );
}
