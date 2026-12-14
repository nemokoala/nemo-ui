import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{P as t,i as n,n as r,r as i}from"./iframe-CfjgpBIg.js";import{at as a,ct as o,ft as s,it as c,mt as l,nt as u,ot as d,rt as f,st as p,t as m,ut as h}from"./src-CYDNgiow.js";var g,_,v,y,b,x;function S(){return(S=e((()=>{g=`세 서비스가 같은 이름으로 정의하는 의미(sys)·컴포넌트(comp) 토큰 목록. 원시(ref) 이름은 서비스마다 다르다. tests/contract.test.mjs가 각 테마의 tokens.css와 비교한다.`,_=[`imagen`,`nemodrop`,`jukeroom`],v={color:`background.foreground.card.card-foreground.media.popover.popover-foreground.primary.primary-foreground.primary-hover.primary-soft.primary-soft-foreground.primary-soft-hover.secondary.secondary-foreground.muted.muted-foreground.subtle-foreground.accent.accent-foreground.border.border-subtle.border-strong.input.ring.destructive.destructive-foreground.destructive-hover.destructive-soft.success.warning.on-media`.split(`.`),radius:[`xs`,`sm`,`control`,`tile`,`panel`],text:[`caption`,`caption-leading`,`label`,`label-leading`,`body`,`body-leading`],shadow:[`xs`,`raised`,`overlay`,`brand`],motion:[`fast`]},y={control:[`h-xs`,`h-sm`,`h-md`,`h-lg`,`radius`,`radius-xs`],focus:[`ring-width`,`ring-color`,`ring-offset`,`ring-offset-color`],button:`font-weight.font-size-xs.font-size-sm.font-size-md.font-size-lg.leading-xs.leading-sm.leading-md.leading-lg.px-xs.px-sm.px-md.px-lg.py.icon-px-xs.icon-px-sm.icon-px-md.icon-px-lg.square-xs.square-sm.square-md.square-lg.icon-size.icon-size-xs.primary-bg.primary-bg-hover.primary-fg.primary-shadow.reaction-fg.floating-bg.floating-bg-hover.outline-bg.outline-bg-hover.outline-fg.outline-fg-hover.outline-border.outline-border-hover.outline-shadow.ghost-fg.ghost-bg-hover.ghost-fg-hover.overlay-fg.overlay-fg-hover.overlay-bg-hover`.split(`.`),field:[`h`,`px`,`radius`,`font-size`,`leading`,`bg`,`bg-focus`,`border`,`border-hover`,`border-focus`,`placeholder`,`shadow`,`focus-ring-width`,`focus-ring-color`,`invalid-ring-color`],textarea:[`py`,`min-h`,`radius`,`leading`],panel:[`radius`,`padding`],card:[`media-bg`,`gap`,`bg`,`fg`,`border`,`shadow`,`header-gap`,`title-font-size`,`title-leading`,`title-weight`,`title-tracking`],dialog:[`scrim`,`fullscreen-bg`,`bg`,`fg`,`radius`,`padding`,`duration`,`title-font-size`,`title-leading`,`title-weight`,`title-tracking`],badge:[`radius`,`px`,`py`,`font-weight`,`primary-bg`,`primary-bg-hover`,`primary-fg`,`destructive-bg`,`destructive-bg-hover`,`destructive-fg`],tabs:[`radius`,`gap`,`trigger-fg`,`trigger-font-weight`,`disabled-opacity`,`indicator-radius`,`indicator-bg`,`indicator-duration`,`indicator-ease`,`selected-shadow`,`content-duration`],toast:[`bg`,`fg`,`border`,`radius`,`success-bg`,`success-fg`,`success-border`,`error-bg`,`error-fg`,`error-border`]},b={$comment:`기존 사용처 호환용 별칭. 새 코드는 --sys-*와 --comp-*를 쓴다.`,imagen:`--background.--foreground.--card.--card-foreground.--popover.--popover-foreground.--primary.--primary-foreground.--primary-soft.--primary-soft-foreground.--secondary.--secondary-foreground.--muted.--muted-foreground.--accent.--accent-foreground.--destructive.--destructive-foreground.--success.--warning.--border.--input.--ring.--radius.--palette-zinc-50.--palette-zinc-100.--palette-zinc-200.--palette-zinc-900.--palette-ink-16.--palette-ink-20.--palette-ink-26.--palette-violet-400.--palette-violet-500.--palette-violet-600.--palette-white-a9`.split(`.`),nemodrop:[],jukeroom:[`--background`,`--foreground`,`--card`,`--card-foreground`,`--popover`,`--popover-foreground`,`--primary`,`--primary-foreground`,`--secondary`,`--secondary-foreground`,`--muted`,`--muted-foreground`,`--accent`,`--accent-foreground`,`--destructive`,`--border`,`--input`,`--ring`,`--radius`]},x={$comment:g,themes:_,sys:v,comp:y,aliases:b}})))()}var C;function w(){return(w=e((()=>{C=`/* ImageGen 테마 · nemo-ui에서 관리합니다. 앱에서 직접 고치지 말고 원본을 바꾼 뒤 동기화하세요.
 *
 * 1. 원시   --ref-*   값 자체. 컴포넌트에서 직접 쓰지 않는다.
 * 2. 의미   --sys-*   역할 이름. 라이트·다크는 이 계층에서만 갈린다.
 * 3. 컴포넌트 --comp-* Button·Input·Textarea·Card·Dialog·Badge·Tabs·Toast 규격. 세 서비스가 같은 이름을 쓴다.
 * 4. 호환   --primary, --palette-* 등 기존 이름. 앱의 기존 사용처를 위해서만 둔다.
 *
 * 다른 토큰을 참조하는 값은 \`:root, .dark\`에 둔다. 일부 영역에만 \`.dark\`를 붙여도
 * 그 안에서 다크 값으로 다시 계산된다. */

/* ─── 1. 원시 ─────────────────────────────────────────────────────────── */
:root {
  --ref-white: oklch(1 0 0);
  --ref-white-a6: oklch(1 0 0 / 6%);
  --ref-white-a9: oklch(1 0 0 / 9%);
  --ref-white-a14: oklch(1 0 0 / 14%);
  --ref-zinc-50: oklch(0.985 0 0);
  --ref-zinc-100: oklch(0.967 0.001 286.375);
  --ref-zinc-150: oklch(0.955 0.003 286);
  --ref-zinc-200: oklch(0.92 0.004 286.32);
  --ref-zinc-400: oklch(0.705 0.015 286.067);
  --ref-zinc-500: oklch(0.552 0.016 285.938);
  --ref-zinc-900: oklch(0.21 0.006 285.885);
  --ref-ink-16: oklch(0.163 0.008 290);
  --ref-ink-20: oklch(0.2 0.011 290);
  --ref-ink-22: oklch(0.222 0.012 290);
  --ref-ink-24: oklch(0.235 0.013 290);
  --ref-ink-26: oklch(0.255 0.014 290);
  --ref-rose-400: oklch(0.712 0.194 13.428);
  --ref-rose-700: oklch(0.505 0.209 17.585);
  --ref-rose-600: oklch(0.586 0.253 17.585);
  --ref-violet-100: oklch(0.943 0.029 294.588);
  --ref-violet-300: oklch(0.811 0.111 293.571);
  --ref-violet-400: oklch(0.702 0.183 293.541);
  --ref-violet-500: oklch(0.606 0.25 292.717);
  --ref-violet-500-a20: oklch(0.606 0.25 292.717 / 20%);
  --ref-violet-600: oklch(0.541 0.247 293.009);
  --ref-violet-800: oklch(0.432 0.232 292.759);
  --ref-red-400: oklch(0.704 0.191 22.216);
  --ref-red-600: oklch(0.577 0.245 27.325);
  --ref-emerald-400: oklch(0.765 0.177 163.223);
  --ref-emerald-600: oklch(0.596 0.145 163.225);
  --ref-amber-400: oklch(0.828 0.189 84.429);
  --ref-amber-600: oklch(0.666 0.179 58.318);
  --ref-shadow-a5: rgb(0 0 0 / 0.05);
  --ref-shadow-a10: rgb(0 0 0 / 0.1);
  --ref-font-size-12: 0.75rem;
  --ref-font-size-14: 0.875rem;
  --ref-font-size-16: 1rem;
  --ref-radius-4: 4px;
  --ref-radius-6: 6px;
  --ref-radius-8: 8px;
  --ref-radius-10: 0.625rem;
  --ref-radius-14: 14px;
  --ref-duration-150: 150ms;
}

/* ─── 2. 의미 · 라이트 ────────────────────────────────────────────────── */
:root {
  --sys-color-background: var(--ref-zinc-50);
  --sys-color-foreground: var(--ref-zinc-900);
  --sys-color-card: var(--ref-white);
  --sys-color-card-foreground: var(--ref-zinc-900);
  --sys-color-popover: var(--ref-white);
  --sys-color-popover-foreground: var(--ref-zinc-900);
  --sys-color-media: var(--ref-zinc-150);
  --sys-color-primary: var(--ref-violet-600);
  --sys-color-primary-foreground: var(--ref-zinc-50);
  --sys-color-primary-soft: var(--ref-violet-100);
  --sys-color-primary-soft-foreground: var(--ref-violet-800);
  --sys-color-secondary: var(--ref-zinc-100);
  --sys-color-secondary-foreground: var(--ref-zinc-900);
  --sys-color-muted: var(--ref-zinc-100);
  --sys-color-muted-foreground: var(--ref-zinc-500);
  --sys-color-subtle-foreground: var(--ref-zinc-400);
  --sys-color-accent: var(--ref-zinc-100);
  --sys-color-accent-foreground: var(--ref-zinc-900);
  --sys-color-border: var(--ref-zinc-200);
  --sys-color-border-subtle: var(--ref-zinc-100);
  --sys-color-border-strong: var(--ref-zinc-400);
  --sys-color-input: var(--ref-zinc-200);
  --sys-color-ring: var(--ref-violet-400);
  --sys-color-destructive: var(--ref-red-600);
  --sys-color-destructive-foreground: var(--ref-zinc-50);
  --sys-color-success: var(--ref-emerald-600);
  --sys-color-warning: var(--ref-amber-600);
  /* 사진·앨범 아트 위의 글자. 사진은 테마와 상관없으므로 라이트·다크 모두 흰색이다. */
  --sys-color-on-media: var(--ref-white);

  --sys-radius-xs: var(--ref-radius-4);
  --sys-radius-sm: var(--ref-radius-6);
  --sys-radius-control: var(--ref-radius-10);
  --sys-radius-tile: var(--ref-radius-8);
  --sys-radius-panel: var(--ref-radius-14);

  --sys-text-caption: var(--ref-font-size-12);
  --sys-text-caption-leading: calc(1 / 0.75);
  --sys-text-label: var(--ref-font-size-14);
  --sys-text-label-leading: calc(1.25 / 0.875);
  --sys-text-body: var(--ref-font-size-16);
  --sys-text-body-leading: 1.5;

  --sys-shadow-xs: 0 1px 2px 0 var(--ref-shadow-a5);
  --sys-shadow-raised:
    0 1px 3px 0 var(--ref-shadow-a10), 0 1px 2px -1px var(--ref-shadow-a10);
  --sys-shadow-overlay:
    0 10px 15px -3px var(--ref-shadow-a10), 0 4px 6px -4px var(--ref-shadow-a10);
  --sys-shadow-brand: 0 1px 2px 0 var(--ref-shadow-a5);

  --sys-motion-fast: var(--ref-duration-150);
}

/* ─── 2. 의미 · 다크 ──────────────────────────────────────────────────── */
.dark {
  --sys-color-background: var(--ref-ink-16);
  --sys-color-foreground: var(--ref-zinc-100);
  --sys-color-card: var(--ref-ink-20);
  --sys-color-card-foreground: var(--ref-zinc-100);
  --sys-color-popover: var(--ref-ink-22);
  --sys-color-popover-foreground: var(--ref-zinc-100);
  --sys-color-media: var(--ref-ink-24);
  --sys-color-primary: var(--ref-violet-500);
  --sys-color-primary-foreground: var(--ref-zinc-50);
  --sys-color-primary-soft: var(--ref-violet-500-a20);
  --sys-color-primary-soft-foreground: var(--ref-violet-300);
  --sys-color-secondary: var(--ref-ink-26);
  --sys-color-secondary-foreground: var(--ref-zinc-100);
  --sys-color-muted: var(--ref-ink-26);
  --sys-color-muted-foreground: var(--ref-zinc-400);
  --sys-color-subtle-foreground: var(--ref-zinc-500);
  --sys-color-accent: var(--ref-ink-26);
  --sys-color-accent-foreground: var(--ref-zinc-100);
  --sys-color-border: var(--ref-white-a9);
  --sys-color-border-subtle: var(--ref-white-a6);
  --sys-color-border-strong: var(--ref-white-a14);
  --sys-color-input: var(--ref-white-a14);
  --sys-color-ring: var(--ref-violet-500);
  --sys-color-destructive: var(--ref-red-400);
  --sys-color-destructive-foreground: var(--ref-zinc-50);
  --sys-color-success: var(--ref-emerald-400);
  --sys-color-warning: var(--ref-amber-400);
}

/* 같은 역할의 변형(hover, 옅은 배경)은 기본 색에서 만든다. */
:root,
.dark {
  --sys-color-primary-hover: color-mix(
    in oklab,
    var(--sys-color-primary) 90%,
    transparent
  );
  --sys-color-primary-soft-hover: color-mix(
    in oklab,
    var(--sys-color-primary-soft) 70%,
    transparent
  );
  --sys-color-destructive-hover: color-mix(
    in oklab,
    var(--sys-color-destructive) 90%,
    transparent
  );
  --sys-color-destructive-soft: color-mix(
    in oklab,
    var(--sys-color-destructive) 20%,
    transparent
  );
}
.dark {
  --sys-color-destructive-soft: color-mix(
    in oklab,
    var(--sys-color-destructive) 40%,
    transparent
  );
}

/* ─── 3. 컴포넌트 ─────────────────────────────────────────────────────── */
:root,
.dark {
  --comp-control-h-xs: 1.5rem;
  --comp-control-h-sm: 2rem;
  --comp-control-h-md: 2.5rem;
  --comp-control-h-lg: 3rem;
  --comp-control-radius: var(--sys-radius-control);
  --comp-control-radius-xs: var(--sys-radius-tile);

  --comp-focus-ring-width: 3px;
  --comp-focus-ring-color: color-mix(
    in oklab,
    var(--sys-color-ring) 50%,
    transparent
  );
  --comp-focus-ring-offset: 0px;
  --comp-focus-ring-offset-color: var(--sys-color-card);

  --comp-button-font-weight: 500;
  --comp-button-font-size-xs: var(--sys-text-caption);
  --comp-button-font-size-sm: var(--sys-text-label);
  --comp-button-font-size-md: var(--sys-text-label);
  --comp-button-font-size-lg: var(--sys-text-body);
  --comp-button-leading-xs: var(--sys-text-caption-leading);
  --comp-button-leading-sm: var(--sys-text-label-leading);
  --comp-button-leading-md: var(--sys-text-label-leading);
  --comp-button-leading-lg: var(--sys-text-body-leading);
  --comp-button-px-xs: 0.375rem;
  --comp-button-px-sm: 0.75rem;
  --comp-button-px-md: 1rem;
  --comp-button-px-lg: 1.5rem;
  --comp-button-py: 0.5rem;
  --comp-button-icon-px-xs: 0.375rem;
  --comp-button-icon-px-sm: 0.625rem;
  --comp-button-icon-px-md: 0.75rem;
  --comp-button-icon-px-lg: 1rem;
  --comp-button-square-xs: 1.5rem;
  --comp-button-square-sm: 2rem;
  --comp-button-square-md: 2.25rem;
  --comp-button-square-lg: 3rem;
  --comp-button-icon-size: 1rem;
  --comp-button-icon-size-xs: 1rem;

  --comp-button-primary-bg: var(--sys-color-primary);
  --comp-button-primary-bg-hover: var(--sys-color-primary-hover);
  --comp-button-primary-fg: var(--sys-color-primary-foreground);
  --comp-button-reaction-fg: var(--ref-rose-700);
  --comp-button-floating-bg: var(--ref-violet-600);
  --comp-button-floating-bg-hover: var(--ref-violet-800);
  --comp-button-primary-shadow: var(--sys-shadow-brand);
  --comp-button-outline-bg: var(--sys-color-background);
  --comp-button-outline-bg-hover: var(--sys-color-accent);
  --comp-button-outline-fg: currentcolor;
  --comp-button-outline-fg-hover: var(--sys-color-accent-foreground);
  --comp-button-outline-border: var(--sys-color-border);
  --comp-button-outline-border-hover: var(--comp-button-outline-border);
  --comp-button-outline-shadow: var(--sys-shadow-xs);
  --comp-button-ghost-fg: currentcolor;
  --comp-button-ghost-bg-hover: var(--sys-color-accent);
  --comp-button-ghost-fg-hover: var(--sys-color-accent-foreground);
  --comp-button-overlay-fg: color-mix(
    in oklab,
    var(--sys-color-on-media) 90%,
    transparent
  );
  --comp-button-overlay-fg-hover: var(--sys-color-on-media);
  --comp-button-overlay-bg-hover: color-mix(
    in oklab,
    var(--sys-color-on-media) 10%,
    transparent
  );

  --comp-field-h: 2.25rem;
  --comp-field-px: 0.75rem;
  --comp-field-radius: var(--sys-radius-control);
  --comp-field-font-size: var(--sys-text-body);
  --comp-field-leading: var(--sys-text-body-leading);
  --comp-field-bg: transparent;
  --comp-field-bg-focus: var(--comp-field-bg);
  --comp-field-border: var(--sys-color-input);
  --comp-field-border-hover: var(--comp-field-border);
  --comp-field-border-focus: var(--sys-color-ring);
  --comp-field-placeholder: var(--sys-color-muted-foreground);
  --comp-field-shadow: var(--sys-shadow-xs);
  --comp-field-focus-ring-width: 3px;
  --comp-field-focus-ring-color: var(--comp-focus-ring-color);
  --comp-field-invalid-ring-color: var(--sys-color-destructive-soft);

  --comp-textarea-py: 0.5rem;
  --comp-textarea-min-h: 4rem;
  --comp-textarea-radius: var(--sys-radius-tile);
  --comp-textarea-leading: var(--comp-field-leading);

  --comp-panel-radius: var(--sys-radius-panel);
  --comp-panel-padding: 1.5rem;
  --comp-card-gap: 1.5rem;
  --comp-card-media-bg: var(--sys-color-media);
  --comp-card-bg: var(--sys-color-card);
  --comp-card-fg: var(--sys-color-card-foreground);
  --comp-card-border: var(--sys-color-border);
  --comp-card-shadow: var(--sys-shadow-raised);
  --comp-card-header-gap: 0.375rem;
  --comp-card-title-font-size: 1em;
  --comp-card-title-leading: 1;
  --comp-card-title-weight: 600;
  --comp-card-title-tracking: normal;

  --comp-dialog-scrim: color-mix(in oklab, black 50%, transparent);
  --comp-dialog-fullscreen-bg: color-mix(in oklab, black 95%, transparent);
  --comp-dialog-bg: var(--sys-color-background);
  --comp-dialog-fg: currentColor;
  --comp-dialog-radius: var(--sys-radius-control);
  --comp-dialog-padding: 1.5rem;
  --comp-dialog-duration: 200ms;
  --comp-dialog-title-font-size: 1.125rem;
  --comp-dialog-title-leading: 1;
  --comp-dialog-title-weight: 600;
  /* 자간은 부모 값을 그대로 따른다(letter-spacing에만 쓴다). */
  --comp-dialog-title-tracking: inherit;

  --comp-badge-radius: calc(var(--sys-radius-control) - 2px);
  --comp-badge-px: 0.5rem;
  --comp-badge-py: 0.125rem;
  --comp-badge-font-weight: 500;
  --comp-badge-primary-bg: var(--sys-color-primary);
  --comp-badge-primary-bg-hover: var(--sys-color-primary-hover);
  --comp-badge-primary-fg: var(--sys-color-primary-foreground);
  --comp-badge-destructive-bg: var(--sys-color-destructive);
  --comp-badge-destructive-bg-hover: var(--sys-color-destructive-hover);
  --comp-badge-destructive-fg: var(--sys-color-destructive-foreground);

  --comp-tabs-radius: var(--sys-radius-control);
  --comp-tabs-gap: 0.25rem;
  --comp-tabs-trigger-fg: var(--sys-color-muted-foreground);
  --comp-tabs-trigger-font-weight: 500;
  --comp-tabs-disabled-opacity: 0.5;
  --comp-tabs-indicator-radius: calc(var(--sys-radius-control) - 2px);
  --comp-tabs-indicator-bg: var(--sys-color-card);
  --comp-tabs-indicator-duration: 300ms;
  --comp-tabs-indicator-ease: cubic-bezier(0.32, 0.72, 0, 1);
  /* 선택 표시가 준비되기 전(하이드레이션 전) 선택된 탭이 직접 그리는 그림자. 표시 요소의 그림자와 같다. */
  --comp-tabs-selected-shadow: var(--sys-shadow-raised);
  --comp-tabs-content-duration: 0ms;

  --comp-toast-bg: var(--sys-color-popover);
  --comp-toast-fg: var(--sys-color-popover-foreground);
  --comp-toast-border: var(--sys-color-border);
  --comp-toast-radius: var(--sys-radius-tile);
  /* richColors를 줄 때의 성공·오류 색. Sonner 기본값이다. */
  --comp-toast-success-bg: hsl(143 85% 96%);
  --comp-toast-success-fg: hsl(140 100% 27%);
  --comp-toast-success-border: hsl(145 92% 87%);
  --comp-toast-error-bg: hsl(359 100% 97%);
  --comp-toast-error-fg: hsl(360 100% 45%);
  --comp-toast-error-border: hsl(359 100% 94%);
}
.dark {
  --comp-toast-success-bg: hsl(150 100% 6%);
  --comp-toast-success-fg: hsl(150 86% 65%);
  --comp-toast-success-border: hsl(147 100% 12%);
  --comp-toast-error-bg: hsl(358 76% 10%);
  --comp-toast-error-fg: hsl(358 100% 81%);
  --comp-toast-error-border: hsl(357 89% 16%);
  --comp-button-outline-bg: color-mix(
    in oklab,
    var(--sys-color-input) 30%,
    transparent
  );
  --comp-button-outline-bg-hover: color-mix(
    in oklab,
    var(--sys-color-input) 50%,
    transparent
  );
  --comp-button-outline-border: var(--sys-color-input);
  --comp-button-ghost-bg-hover: color-mix(
    in oklab,
    var(--sys-color-accent) 50%,
    transparent
  );
  --comp-field-bg: color-mix(in oklab, var(--sys-color-input) 30%, transparent);
}
@media (min-width: 48rem) {
  :root,
  .dark {
    --comp-field-font-size: var(--sys-text-label);
    --comp-field-leading: var(--sys-text-label-leading);
  }
}

/* ─── 4. 호환 ─────────────────────────────────────────────────────────── */
/* 앱 globals·tokens.css와 Tailwind 매핑이 쓰는 기존 이름. 값은 위 계층에서만 관리한다. */
:root,
.dark {
  --background: var(--sys-color-background);
  --foreground: var(--sys-color-foreground);
  --card: var(--sys-color-card);
  --card-foreground: var(--sys-color-card-foreground);
  --popover: var(--sys-color-popover);
  --popover-foreground: var(--sys-color-popover-foreground);
  --primary: var(--sys-color-primary);
  --primary-foreground: var(--sys-color-primary-foreground);
  --primary-soft: var(--sys-color-primary-soft);
  --primary-soft-foreground: var(--sys-color-primary-soft-foreground);
  --secondary: var(--sys-color-secondary);
  --secondary-foreground: var(--sys-color-secondary-foreground);
  --muted: var(--sys-color-muted);
  --muted-foreground: var(--sys-color-muted-foreground);
  --accent: var(--sys-color-accent);
  --accent-foreground: var(--sys-color-accent-foreground);
  --destructive: var(--sys-color-destructive);
  --destructive-foreground: var(--sys-color-destructive-foreground);
  --success: var(--sys-color-success);
  --warning: var(--sys-color-warning);
  --border: var(--sys-color-border);
  --input: var(--sys-color-input);
  --ring: var(--sys-color-ring);
}
/* 앱 tokens.css가 사이드바·차트 색에 쓰는 원시 이름. 새 코드는 --ref-*를 쓴다. */
:root {
  --radius: var(--sys-radius-control);
  --palette-zinc-50: var(--ref-zinc-50);
  --palette-zinc-100: var(--ref-zinc-100);
  --palette-zinc-200: var(--ref-zinc-200);
  --palette-zinc-900: var(--ref-zinc-900);
  --palette-ink-16: var(--ref-ink-16);
  --palette-ink-20: var(--ref-ink-20);
  --palette-ink-26: var(--ref-ink-26);
  --palette-violet-400: var(--ref-violet-400);
  --palette-violet-500: var(--ref-violet-500);
  --palette-violet-600: var(--ref-violet-600);
  --palette-white-a9: var(--ref-white-a9);
}

.dark {
  --comp-button-reaction-fg: var(--ref-rose-400);
}
`})))()}var T;function E(){return(E=e((()=>{T=`/* NemoDrop 테마 · nemo-ui에서 관리합니다. 앱에서 직접 고치지 말고 원본을 바꾼 뒤 동기화하세요.
 *
 * 1. 원시   --ref-*   값 자체. 컴포넌트에서 직접 쓰지 않는다.
 * 2. 의미   --sys-*   역할 이름. 라이트·다크는 이 계층에서만 갈린다.
 * 3. 컴포넌트 --comp-* Button·Input·Textarea·Card·Dialog·Badge·Tabs·Toast 규격. 세 서비스가 같은 이름을 쓴다.
 *
 * 다른 토큰을 참조하는 값은 \`:root, .dark\`에 둔다. 일부 영역에만 \`.dark\`를 붙여도
 * 그 안에서 다크 값으로 다시 계산된다. 제품 전용 토큰은 앱의 styles/tokens에 둔다. */

/* ─── 1. 원시 ─────────────────────────────────────────────────────────── */
:root {
  --ref-ink-0: oklch(1 0 0);
  --ref-ink-50: oklch(0.972 0.004 260);
  --ref-ink-100: oklch(0.945 0.006 260);
  --ref-ink-150: oklch(0.92 0.008 260);
  --ref-ink-200: oklch(0.89 0.01 260);
  --ref-ink-300: oklch(0.82 0.013 260);
  --ref-ink-400: oklch(0.7 0.017 260);
  --ref-ink-500: oklch(0.585 0.02 260);
  --ref-ink-600: oklch(0.48 0.022 260);
  --ref-ink-700: oklch(0.385 0.022 260);
  --ref-ink-800: oklch(0.3 0.02 260);
  --ref-ink-850: oklch(0.255 0.018 260);
  --ref-ink-900: oklch(0.215 0.016 260);
  --ref-ink-925: oklch(0.19 0.014 260);
  --ref-ink-950: oklch(0.165 0.012 260);
  --ref-ink-1000: oklch(0.135 0.01 260);
  --ref-cobalt-50: oklch(0.97 0.018 265);
  --ref-cobalt-100: oklch(0.935 0.04 265);
  --ref-cobalt-300: oklch(0.785 0.125 265);
  --ref-cobalt-400: oklch(0.69 0.17 265);
  --ref-cobalt-500: oklch(0.605 0.2 265);
  --ref-cobalt-600: oklch(0.535 0.215 265);
  --ref-cobalt-700: oklch(0.465 0.195 265);
  --ref-cobalt-900: oklch(0.3 0.11 265);
  --ref-mint-300: oklch(0.84 0.12 178);
  --ref-mint-400: oklch(0.77 0.14 178);
  --ref-mint-600: oklch(0.58 0.115 178);
  --ref-mint-700: oklch(0.48 0.095 178);
  --ref-coral-50: oklch(0.97 0.018 25);
  --ref-coral-400: oklch(0.71 0.165 25);
  --ref-coral-500: oklch(0.635 0.2 25);
  --ref-coral-600: oklch(0.565 0.205 25);
  --ref-coral-700: oklch(0.49 0.18 25);
  --ref-amber-400: oklch(0.83 0.15 80);
  --ref-amber-600: oklch(0.67 0.15 62);
  --ref-font-size-12: 0.75rem;
  --ref-font-size-13: 0.8125rem;
  --ref-font-size-15: 0.9375rem;
  --ref-radius-4: 4px;
  --ref-radius-6: 6px;
  --ref-radius-10: 10px;
  --ref-radius-12: 12px;
  --ref-radius-16: 16px;
  --ref-duration-120: 120ms;
}

/* ─── 2. 의미 · 라이트 ────────────────────────────────────────────────── */
:root {
  --sys-color-background: var(--ref-ink-50);
  --sys-color-card: var(--ref-ink-0);
  --sys-color-muted: var(--ref-ink-50);
  --sys-color-accent: var(--ref-ink-100);
  --sys-color-popover: var(--ref-ink-0);
  --sys-color-foreground: var(--ref-ink-950);
  --sys-color-muted-foreground: var(--ref-ink-600);
  --sys-color-subtle-foreground: var(--ref-ink-500);
  --sys-color-border-subtle: var(--ref-ink-150);
  --sys-color-border: var(--ref-ink-200);
  --sys-color-border-strong: var(--ref-ink-300);
  --sys-color-primary: var(--ref-cobalt-600);
  --sys-color-primary-hover: var(--ref-cobalt-700);
  --sys-color-primary-soft: var(--ref-cobalt-50);
  --sys-color-primary-soft-hover: var(--ref-cobalt-100);
  --sys-color-primary-soft-foreground: var(--ref-cobalt-700);
  --sys-color-primary-foreground: var(--ref-ink-0);
  --sys-color-success: var(--ref-mint-600);
  --sys-color-destructive: var(--ref-coral-600);
  --sys-color-destructive-soft: var(--ref-coral-50);
  --sys-color-destructive-foreground: var(--ref-ink-0);
  --sys-color-destructive-hover: var(--ref-coral-700);
  --sys-color-warning: var(--ref-amber-600);
  --sys-color-ring: var(--ref-cobalt-500);
  /* 사진·앨범 아트 위의 글자. 사진은 테마와 상관없으므로 라이트·다크 모두 흰색이다. */
  --sys-color-on-media: var(--ref-ink-0);
  --sys-shadow-xs: 0 1px 2px 0
    color-mix(in oklch, var(--ref-ink-900) 7%, transparent);
  --sys-shadow-raised:
    0 1px 2px color-mix(in oklch, var(--ref-ink-900) 5%, transparent),
    0 4px 12px -2px color-mix(in oklch, var(--ref-ink-900) 6%, transparent);
  --sys-shadow-overlay:
    0 4px 12px color-mix(in oklch, var(--ref-ink-1000) 8%, transparent),
    0 32px 64px -16px color-mix(in oklch, var(--ref-ink-1000) 28%, transparent);
  --sys-shadow-brand:
    0 1px 2px color-mix(in oklch, var(--ref-cobalt-900) 22%, transparent),
    inset 0 1px 0 color-mix(in oklch, var(--ref-ink-0) 18%, transparent);
  --sys-radius-xs: var(--ref-radius-4);
  --sys-radius-sm: var(--ref-radius-6);
  --sys-radius-control: var(--ref-radius-10);
  --sys-radius-tile: var(--ref-radius-12);
  --sys-radius-panel: var(--ref-radius-16);
  --sys-text-body: var(--ref-font-size-15);
  --sys-text-body-leading: 1.6;
  --sys-text-label: var(--ref-font-size-13);
  --sys-text-label-leading: 1.4;
  --sys-text-caption: var(--ref-font-size-12);
  --sys-text-caption-leading: 1.45;
  --sys-motion-fast: var(--ref-duration-120);
}

/* ─── 2. 의미 · 다크 ──────────────────────────────────────────────────── */
.dark {
  --sys-color-background: var(--ref-ink-1000);
  --sys-color-card: var(--ref-ink-925);
  --sys-color-muted: var(--ref-ink-950);
  --sys-color-accent: var(--ref-ink-850);
  --sys-color-popover: var(--ref-ink-900);
  --sys-color-foreground: var(--ref-ink-50);
  --sys-color-muted-foreground: var(--ref-ink-400);
  --sys-color-subtle-foreground: var(--ref-ink-500);
  --sys-color-border-subtle: var(--ref-ink-850);
  --sys-color-border: var(--ref-ink-800);
  --sys-color-border-strong: var(--ref-ink-700);
  --sys-color-primary: var(--ref-cobalt-500);
  --sys-color-primary-hover: var(--ref-cobalt-400);
  --sys-color-primary-soft: color-mix(
    in oklch,
    var(--ref-cobalt-500) 16%,
    transparent
  );
  --sys-color-primary-soft-hover: color-mix(
    in oklch,
    var(--ref-cobalt-500) 24%,
    transparent
  );
  --sys-color-primary-soft-foreground: var(--ref-cobalt-300);
  --sys-color-primary-foreground: var(--ref-ink-0);
  --sys-color-success: var(--ref-mint-400);
  --sys-color-destructive: var(--ref-coral-400);
  --sys-color-destructive-soft: color-mix(
    in oklch,
    var(--ref-coral-500) 14%,
    transparent
  );
  --sys-color-destructive-hover: var(--ref-coral-400);
  --sys-color-warning: var(--ref-amber-400);
  --sys-color-ring: var(--ref-cobalt-400);
  --sys-shadow-xs: 0 1px 2px 0 color-mix(in oklch, black 30%, transparent);
  --sys-shadow-raised:
    inset 0 1px 0 color-mix(in oklch, var(--ref-ink-0) 4%, transparent),
    0 1px 2px color-mix(in oklch, black 40%, transparent);
  --sys-shadow-overlay:
    inset 0 1px 0 color-mix(in oklch, var(--ref-ink-0) 5%, transparent),
    0 32px 64px -16px color-mix(in oklch, black 70%, transparent);
  --sys-shadow-brand:
    0 1px 2px color-mix(in oklch, black 40%, transparent),
    inset 0 1px 0 color-mix(in oklch, var(--ref-ink-0) 16%, transparent);
}

/* NemoDrop은 보조 면과 입력 테두리를 따로 두지 않는다. 같은 역할을 가리킨다. */
:root,
.dark {
  --sys-color-card-foreground: var(--sys-color-foreground);
  --sys-color-popover-foreground: var(--sys-color-foreground);
  --sys-color-secondary: var(--sys-color-muted);
  --sys-color-secondary-foreground: var(--sys-color-foreground);
  --sys-color-accent-foreground: var(--sys-color-foreground);
  --sys-color-input: var(--sys-color-border);
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --sys-motion-fast: 0ms;
  }
}

/* ─── 3. 컴포넌트 ─────────────────────────────────────────────────────── */
:root,
.dark {
  --comp-control-h-xs: 1.75rem;
  --comp-control-h-sm: 2rem;
  --comp-control-h-md: 2.5rem;
  --comp-control-h-lg: 3rem;
  --comp-control-radius: var(--sys-radius-control);
  --comp-control-radius-xs: var(--sys-radius-sm);

  --comp-focus-ring-width: 2px;
  --comp-focus-ring-color: var(--sys-color-ring);
  --comp-focus-ring-offset: 2px;
  --comp-focus-ring-offset-color: var(--sys-color-card);

  --comp-button-font-weight: 600;
  --comp-button-font-size-xs: var(--sys-text-caption);
  --comp-button-font-size-sm: var(--sys-text-label);
  --comp-button-font-size-md: var(--sys-text-label);
  --comp-button-font-size-lg: var(--sys-text-body);
  --comp-button-leading-xs: var(--sys-text-caption-leading);
  --comp-button-leading-sm: var(--sys-text-label-leading);
  --comp-button-leading-md: var(--sys-text-label-leading);
  --comp-button-leading-lg: var(--sys-text-body-leading);
  --comp-button-px-xs: 0.5rem;
  --comp-button-px-sm: 0.75rem;
  --comp-button-px-md: 1rem;
  --comp-button-px-lg: 1.25rem;
  --comp-button-py: 0px;
  --comp-button-icon-px-xs: var(--comp-button-px-xs);
  --comp-button-icon-px-sm: var(--comp-button-px-sm);
  --comp-button-icon-px-md: var(--comp-button-px-md);
  --comp-button-icon-px-lg: var(--comp-button-px-lg);
  --comp-button-square-xs: var(--comp-control-h-xs);
  --comp-button-square-sm: var(--comp-control-h-sm);
  --comp-button-square-md: var(--comp-control-h-md);
  --comp-button-square-lg: var(--comp-control-h-lg);
  --comp-button-icon-size: 1rem;
  --comp-button-icon-size-xs: 0.875rem;

  --comp-button-primary-bg: var(--sys-color-primary);
  --comp-button-primary-bg-hover: var(--sys-color-primary-hover);
  --comp-button-primary-fg: var(--sys-color-primary-foreground);
  --comp-button-reaction-fg: var(--sys-color-primary-soft-foreground);
  --comp-button-floating-bg: var(--ref-cobalt-600);
  --comp-button-floating-bg-hover: var(--ref-cobalt-700);
  --comp-button-primary-shadow: var(--sys-shadow-brand);
  --comp-button-outline-bg: var(--sys-color-card);
  --comp-button-outline-bg-hover: var(--sys-color-accent);
  --comp-button-outline-fg: var(--sys-color-foreground);
  --comp-button-outline-fg-hover: var(--sys-color-foreground);
  --comp-button-outline-border: var(--sys-color-border);
  --comp-button-outline-border-hover: var(--sys-color-border-strong);
  --comp-button-outline-shadow: var(--sys-shadow-xs);
  --comp-button-ghost-fg: var(--sys-color-muted-foreground);
  --comp-button-ghost-bg-hover: var(--sys-color-accent);
  --comp-button-ghost-fg-hover: var(--sys-color-foreground);
  --comp-button-overlay-fg: color-mix(
    in oklab,
    var(--sys-color-on-media) 90%,
    transparent
  );
  --comp-button-overlay-fg-hover: var(--sys-color-on-media);
  --comp-button-overlay-bg-hover: color-mix(
    in oklab,
    var(--sys-color-on-media) 10%,
    transparent
  );

  --comp-field-h: var(--comp-control-h-lg);
  --comp-field-px: 0.875rem;
  --comp-field-radius: var(--comp-control-radius);
  --comp-field-font-size: var(--sys-text-body);
  --comp-field-leading: var(--sys-text-body-leading);
  --comp-field-bg: var(--sys-color-muted);
  --comp-field-bg-focus: var(--sys-color-card);
  --comp-field-border: var(--sys-color-border);
  --comp-field-border-hover: var(--sys-color-border-strong);
  --comp-field-border-focus: var(--sys-color-primary);
  --comp-field-placeholder: var(--sys-color-subtle-foreground);
  --comp-field-shadow: 0 0 #0000;
  --comp-field-focus-ring-width: 4px;
  --comp-field-focus-ring-color: var(--sys-color-primary-soft);
  --comp-field-invalid-ring-color: var(--sys-color-destructive-soft);

  --comp-textarea-py: 0.75rem;
  --comp-textarea-min-h: auto;
  --comp-textarea-radius: var(--comp-field-radius);
  --comp-textarea-leading: 1.625;

  --comp-panel-radius: var(--sys-radius-panel);
  --comp-panel-padding: 1.25rem;
  --comp-card-gap: 1.25rem;
  --sys-color-media: var(--sys-color-card);
  --comp-card-media-bg: var(--sys-color-media);
  --comp-card-bg: var(--sys-color-card);
  --comp-card-fg: var(--sys-color-card-foreground);
  --comp-card-border: var(--sys-color-border);
  --comp-card-shadow: var(--sys-shadow-raised);
  --comp-card-header-gap: 0.375rem;
  --comp-card-title-font-size: 1.0625rem;
  --comp-card-title-leading: 1.4;
  --comp-card-title-weight: 600;
  --comp-card-title-tracking: normal;

  --comp-dialog-scrim: color-mix(
    in oklch,
    var(--ref-ink-1000) 40%,
    transparent
  );
  --comp-dialog-fullscreen-bg: color-mix(in oklab, black 95%, transparent);
  --comp-dialog-bg: var(--sys-color-popover);
  --comp-dialog-fg: var(--sys-color-foreground);
  --comp-dialog-radius: var(--comp-panel-radius);
  --comp-dialog-padding: 1.5rem;
  --comp-dialog-duration: 200ms;
  --comp-dialog-title-font-size: 1.0625rem;
  --comp-dialog-title-leading: 1.4;
  --comp-dialog-title-weight: 600;
  /* 자간은 부모 값을 그대로 따른다(letter-spacing에만 쓴다). */
  --comp-dialog-title-tracking: inherit;

  --comp-badge-radius: calc(infinity * 1px);
  --comp-badge-px: 0.625rem;
  --comp-badge-py: 0.25rem;
  --comp-badge-font-weight: 600;
  --comp-badge-primary-bg: var(--sys-color-primary-soft);
  --comp-badge-primary-bg-hover: var(--comp-badge-primary-bg);
  --comp-badge-primary-fg: var(--sys-color-primary-soft-foreground);
  --comp-badge-destructive-bg: var(--sys-color-destructive-soft);
  --comp-badge-destructive-bg-hover: var(--comp-badge-destructive-bg);
  --comp-badge-destructive-fg: var(--ref-coral-700);

  --comp-tabs-radius: var(--comp-control-radius);
  --comp-tabs-gap: 0.25rem;
  --comp-tabs-trigger-fg: var(--sys-color-subtle-foreground);
  --comp-tabs-trigger-font-weight: 600;
  --comp-tabs-disabled-opacity: 0.45;
  --comp-tabs-indicator-radius: calc(var(--comp-control-radius) - 3px);
  --comp-tabs-indicator-bg: var(--sys-color-card);
  --comp-tabs-indicator-duration: 320ms;
  --comp-tabs-indicator-ease: cubic-bezier(0.25, 1, 0.5, 1);
  /* 선택 표시가 준비되기 전(하이드레이션 전) 선택된 탭이 직접 그리는 그림자. 표시 요소의 그림자와 같다. */
  --comp-tabs-selected-shadow:
    0 0 0 1px var(--sys-color-border), var(--sys-shadow-xs);
  --comp-tabs-content-duration: 200ms;

  --comp-toast-bg: var(--sys-color-popover);
  --comp-toast-fg: var(--sys-color-foreground);
  --comp-toast-border: var(--sys-color-border);
  --comp-toast-radius: var(--sys-radius-tile);
  /* richColors에서도 바탕과 테두리는 그대로 두고 글자색만 바꾼다. */
  --comp-toast-success-bg: var(--sys-color-popover);
  --comp-toast-success-fg: var(--ref-mint-700);
  --comp-toast-success-border: var(--sys-color-border);
  --comp-toast-error-bg: var(--sys-color-popover);
  --comp-toast-error-fg: var(--ref-coral-700);
  --comp-toast-error-border: var(--sys-color-border);
}
.dark {
  --comp-dialog-scrim: color-mix(
    in oklch,
    var(--ref-ink-1000) 72%,
    transparent
  );
  --comp-badge-destructive-fg: var(--ref-coral-400);
  --comp-toast-success-fg: var(--ref-mint-300);
  --comp-toast-error-fg: var(--ref-coral-400);
}
@media (prefers-reduced-motion: reduce) {
  :root,
  .dark {
    --comp-dialog-duration: 0ms;
    --comp-tabs-indicator-duration: 0ms;
    --comp-tabs-content-duration: 0ms;
  }
}
@media (min-width: 40rem) {
  :root,
  .dark {
    --comp-panel-padding: 1.5rem;
  }
}
`})))()}var D;function O(){return(O=e((()=>{D=`/* JukeRoom 테마 · nemo-ui에서 관리합니다. 앱에서 직접 고치지 말고 원본을 바꾼 뒤 동기화하세요.
 *
 * 음악 플레이어처럼 면은 조용하게 두고 오렌지 한 색으로 재생·선택·주요 동작을 가리킨다.
 * 라이트는 따뜻한 오프화이트, 다크는 짙은 차콜. 그라데이션·유리 효과·색 그림자는 쓰지 않는다.
 *
 * 1. 원시   --ref-*   값 자체. 컴포넌트에서 직접 쓰지 않는다.
 * 2. 의미   --sys-*   역할 이름. 라이트·다크는 이 계층에서만 갈린다.
 * 3. 컴포넌트 --comp-* Button·Input·Textarea·Card·Dialog·Badge·Tabs·Toast 규격. 세 서비스가 같은 이름을 쓴다.
 * 4. 호환   --primary 등 shadcn 이름. 앱의 기존 Tailwind 매핑과 컴포넌트를 위해서만 둔다.
 *
 * 다른 토큰을 참조하는 값은 \`:root, .dark\`에 둔다. 일부 영역에만 \`.dark\`를 붙여도
 * 그 안에서 다크 값으로 다시 계산된다. */

/* ─── 1. 원시 ─────────────────────────────────────────────────────────── */
:root {
  --ref-white: oklch(1 0 0);
  /* Paper · 따뜻한 뉴트럴 (hue 75) */
  --ref-paper-0: oklch(0.997 0.002 80);
  --ref-paper-50: oklch(0.982 0.005 80);
  --ref-paper-100: oklch(0.955 0.007 75);
  --ref-paper-150: oklch(0.935 0.009 75);
  --ref-paper-200: oklch(0.9 0.011 75);
  --ref-paper-300: oklch(0.82 0.014 70);
  --ref-paper-500: oklch(0.6 0.014 65);
  --ref-paper-600: oklch(0.47 0.015 60);
  /* Charcoal · 다크 면과 글자 (hue 60) */
  --ref-charcoal-300: oklch(0.74 0.01 70);
  --ref-charcoal-500: oklch(0.58 0.01 65);
  --ref-charcoal-650: oklch(0.38 0.009 60);
  --ref-charcoal-700: oklch(0.32 0.009 60);
  --ref-charcoal-750: oklch(0.29 0.009 60);
  --ref-charcoal-800: oklch(0.26 0.008 60);
  --ref-charcoal-850: oklch(0.235 0.008 60);
  --ref-charcoal-900: oklch(0.205 0.007 60);
  --ref-charcoal-950: oklch(0.17 0.006 60);
  --ref-charcoal-ink: oklch(0.21 0.012 60);
  /* Orange · 레코드 라벨에서 가져온 강조색 */
  --ref-orange-50: oklch(0.94990 0.03046 57.92);
  --ref-orange-100: oklch(0.92468 0.04529 55.33);
  --ref-orange-200: oklch(0.83234 0.09680 40.37);
  --ref-orange-300: oklch(0.80296 0.11938 44.07);
  --ref-orange-400: oklch(0.74817 0.15857 41.49);
  --ref-orange-500: oklch(0.59177 0.19423 36.22);
  --ref-orange-600: oklch(0.54939 0.18621 35.51);
  --ref-orange-700: oklch(0.48678 0.16693 35.28);
  --ref-orange-800: oklch(0.46060 0.14320 37.28);
  /* Status */
  --ref-red-400: oklch(0.7 0.17 25);
  --ref-red-600: oklch(0.55 0.2 27);
  --ref-red-700: oklch(0.49 0.18 27);
  --ref-green-400: oklch(0.76 0.14 160);
  --ref-green-600: oklch(0.55 0.12 160);
  --ref-amber-400: oklch(0.82 0.14 80);
  --ref-amber-600: oklch(0.63 0.14 65);
  /* Shape · Type · Motion */
  --ref-font-size-12: 0.75rem;
  --ref-font-size-14: 0.875rem;
  --ref-font-size-16: 1rem;
  --ref-radius-4: 4px;
  --ref-radius-6: 6px;
  --ref-radius-10: 10px;
  --ref-radius-12: 12px;
  --ref-radius-16: 16px;
  --ref-radius-full: 9999px;
  --ref-duration-150: 150ms;
}

/* ─── 2. 의미 · 라이트 ────────────────────────────────────────────────── */
:root {
  --sys-color-background: var(--ref-paper-50);
  --sys-color-foreground: var(--ref-charcoal-ink);
  --sys-color-card: var(--ref-paper-0);
  --sys-color-popover: var(--ref-paper-0);
  --sys-color-primary: var(--ref-orange-600);
  --sys-color-primary-foreground: var(--ref-paper-0);
  --sys-color-primary-hover: var(--ref-orange-700);
  --sys-color-primary-soft: var(--ref-orange-50);
  --sys-color-primary-soft-foreground: var(--ref-orange-800);
  --sys-color-primary-soft-hover: var(--ref-orange-100);
  --sys-color-secondary: var(--ref-paper-100);
  --sys-color-muted: var(--ref-paper-100);
  --sys-color-muted-foreground: var(--ref-paper-600);
  --sys-color-subtle-foreground: var(--ref-paper-500);
  --sys-color-accent: var(--ref-paper-150);
  --sys-color-border: var(--ref-paper-200);
  --sys-color-border-subtle: var(--ref-paper-150);
  --sys-color-border-strong: var(--ref-paper-300);
  --sys-color-ring: var(--ref-orange-500);
  --sys-color-destructive: var(--ref-red-600);
  --sys-color-destructive-foreground: var(--ref-paper-0);
  --sys-color-destructive-hover: var(--ref-red-700);
  --sys-color-success: var(--ref-green-600);
  --sys-color-warning: var(--ref-amber-600);
  /* 사진·앨범 아트 위의 글자. 사진은 테마와 상관없으므로 라이트·다크 모두 흰색이다. */
  --sys-color-on-media: var(--ref-white);

  --sys-radius-xs: var(--ref-radius-4);
  --sys-radius-sm: var(--ref-radius-6);
  --sys-radius-control: var(--ref-radius-full);
  --sys-radius-tile: var(--ref-radius-10);
  --sys-radius-panel: var(--ref-radius-16);

  --sys-text-caption: var(--ref-font-size-12);
  --sys-text-caption-leading: calc(1 / 0.75);
  --sys-text-label: var(--ref-font-size-14);
  --sys-text-label-leading: calc(1.25 / 0.875);
  --sys-text-body: var(--ref-font-size-16);
  --sys-text-body-leading: 1.5;

  --sys-shadow-xs: 0 1px 2px 0
    color-mix(in oklch, var(--ref-charcoal-ink) 6%, transparent);
  --sys-shadow-raised:
    0 1px 2px color-mix(in oklch, var(--ref-charcoal-ink) 5%, transparent),
    0 2px 8px -2px color-mix(in oklch, var(--ref-charcoal-ink) 7%, transparent);
  --sys-shadow-overlay:
    0 4px 12px color-mix(in oklch, var(--ref-charcoal-ink) 8%, transparent),
    0 24px 48px -12px
      color-mix(in oklch, var(--ref-charcoal-ink) 22%, transparent);
  --sys-shadow-brand: 0 1px 2px 0
    color-mix(in oklch, var(--ref-orange-800) 18%, transparent);

  --sys-motion-fast: var(--ref-duration-150);
}

/* ─── 2. 의미 · 다크 ──────────────────────────────────────────────────── */
.dark {
  --sys-color-background: var(--ref-charcoal-950);
  --sys-color-foreground: var(--ref-paper-50);
  --sys-color-card: var(--ref-charcoal-900);
  --sys-color-popover: var(--ref-charcoal-850);
  --sys-color-primary: var(--ref-orange-400);
  --sys-color-primary-foreground: var(--ref-charcoal-950);
  --sys-color-primary-hover: var(--ref-orange-300);
  --sys-color-primary-soft: color-mix(
    in oklch,
    var(--ref-orange-400) 16%,
    transparent
  );
  --sys-color-primary-soft-foreground: var(--ref-orange-200);
  --sys-color-primary-soft-hover: color-mix(
    in oklch,
    var(--ref-orange-400) 24%,
    transparent
  );
  --sys-color-secondary: var(--ref-charcoal-800);
  --sys-color-muted: var(--ref-charcoal-800);
  --sys-color-muted-foreground: var(--ref-charcoal-300);
  --sys-color-subtle-foreground: var(--ref-charcoal-500);
  --sys-color-accent: var(--ref-charcoal-750);
  --sys-color-border: var(--ref-charcoal-700);
  --sys-color-border-subtle: var(--ref-charcoal-800);
  --sys-color-border-strong: var(--ref-charcoal-650);
  --sys-color-ring: var(--ref-orange-400);
  --sys-color-destructive: var(--ref-red-400);
  --sys-color-destructive-foreground: var(--ref-charcoal-950);
  --sys-color-destructive-hover: var(--ref-red-400);
  --sys-color-success: var(--ref-green-400);
  --sys-color-warning: var(--ref-amber-400);

  --sys-shadow-xs: 0 1px 2px 0 color-mix(in oklch, black 30%, transparent);
  --sys-shadow-raised:
    inset 0 1px 0 color-mix(in oklch, var(--ref-paper-0) 4%, transparent),
    0 1px 2px color-mix(in oklch, black 40%, transparent);
  --sys-shadow-overlay:
    inset 0 1px 0 color-mix(in oklch, var(--ref-paper-0) 5%, transparent),
    0 24px 48px -12px color-mix(in oklch, black 60%, transparent);
  --sys-shadow-brand: 0 1px 2px 0 color-mix(in oklch, black 35%, transparent);
}

:root,
.dark {
  --sys-color-card-foreground: var(--sys-color-foreground);
  --sys-color-popover-foreground: var(--sys-color-foreground);
  --sys-color-secondary-foreground: var(--sys-color-foreground);
  --sys-color-accent-foreground: var(--sys-color-foreground);
  --sys-color-input: var(--sys-color-border);
  --sys-color-destructive-soft: color-mix(
    in oklch,
    var(--sys-color-destructive) 16%,
    transparent
  );
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --sys-motion-fast: 0ms;
  }
}

/* ─── 3. 컴포넌트 ─────────────────────────────────────────────────────── */
/* 높이와 크기 이름은 기존 JukeRoom과 같다(버튼 40px, 작은 버튼 36px, 입력 40px). */
:root,
.dark {
  --comp-control-h-xs: 1.5rem;
  --comp-control-h-sm: 2.25rem;
  --comp-control-h-md: 2.5rem;
  --comp-control-h-lg: 3rem;
  --comp-control-radius: var(--sys-radius-control);
  --comp-control-radius-xs: var(--sys-radius-control);

  --comp-focus-ring-width: 2px;
  --comp-focus-ring-color: var(--sys-color-ring);
  --comp-focus-ring-offset: 2px;
  --comp-focus-ring-offset-color: var(--sys-color-background);

  --comp-button-font-weight: 600;
  --comp-button-font-size-xs: var(--sys-text-caption);
  --comp-button-font-size-sm: var(--sys-text-label);
  --comp-button-font-size-md: var(--sys-text-label);
  --comp-button-font-size-lg: var(--sys-text-body);
  --comp-button-leading-xs: var(--sys-text-caption-leading);
  --comp-button-leading-sm: var(--sys-text-label-leading);
  --comp-button-leading-md: var(--sys-text-label-leading);
  --comp-button-leading-lg: var(--sys-text-body-leading);
  --comp-button-px-xs: 0.625rem;
  --comp-button-px-sm: 0.875rem;
  --comp-button-px-md: 1.125rem;
  --comp-button-px-lg: 1.5rem;
  --comp-button-py: 0px;
  --comp-button-icon-px-xs: 0.5rem;
  --comp-button-icon-px-sm: 0.75rem;
  --comp-button-icon-px-md: 0.875rem;
  --comp-button-icon-px-lg: 1.25rem;
  --comp-button-square-xs: var(--comp-control-h-xs);
  --comp-button-square-sm: var(--comp-control-h-sm);
  --comp-button-square-md: var(--comp-control-h-md);
  --comp-button-square-lg: var(--comp-control-h-lg);
  --comp-button-icon-size: 1rem;
  --comp-button-icon-size-xs: 0.75rem;

  --comp-button-primary-bg: var(--sys-color-primary);
  --comp-button-primary-bg-hover: var(--sys-color-primary-hover);
  --comp-button-primary-fg: var(--sys-color-primary-foreground);
  --comp-button-reaction-fg: var(--sys-color-primary-soft-foreground);
  --comp-button-floating-bg: var(--sys-color-primary);
  --comp-button-floating-bg-hover: var(--sys-color-primary-hover);
  --comp-button-primary-shadow: var(--sys-shadow-brand);
  --comp-button-outline-bg: var(--sys-color-card);
  --comp-button-outline-bg-hover: var(--sys-color-accent);
  --comp-button-outline-fg: var(--sys-color-foreground);
  --comp-button-outline-fg-hover: var(--sys-color-foreground);
  --comp-button-outline-border: var(--sys-color-border);
  --comp-button-outline-border-hover: var(--sys-color-border-strong);
  --comp-button-outline-shadow: 0 0 #0000;
  --comp-button-ghost-fg: var(--sys-color-muted-foreground);
  --comp-button-ghost-bg-hover: var(--sys-color-accent);
  --comp-button-ghost-fg-hover: var(--sys-color-foreground);
  --comp-button-overlay-fg: color-mix(
    in oklab,
    var(--sys-color-on-media) 90%,
    transparent
  );
  --comp-button-overlay-fg-hover: var(--sys-color-on-media);
  --comp-button-overlay-bg-hover: color-mix(
    in oklab,
    var(--sys-color-on-media) 10%,
    transparent
  );

  --comp-field-h: var(--comp-control-h-md);
  --comp-field-px: 0.875rem;
  --comp-field-radius: var(--comp-control-radius);
  --comp-field-font-size: var(--sys-text-body);
  --comp-field-leading: var(--sys-text-body-leading);
  --comp-field-bg: var(--sys-color-card);
  --comp-field-bg-focus: var(--sys-color-card);
  --comp-field-border: var(--sys-color-input);
  --comp-field-border-hover: var(--sys-color-border-strong);
  --comp-field-border-focus: var(--sys-color-primary);
  --comp-field-placeholder: var(--sys-color-muted-foreground);
  --comp-field-shadow: 0 0 #0000;
  --comp-field-focus-ring-width: 3px;
  --comp-field-focus-ring-color: var(--sys-color-primary-soft-hover);
  --comp-field-invalid-ring-color: var(--sys-color-destructive-soft);

  --comp-textarea-py: 0.625rem;
  --comp-textarea-min-h: 5rem;
  --comp-textarea-radius: var(--ref-radius-12);
  --comp-textarea-leading: var(--comp-field-leading);

  --comp-panel-radius: var(--sys-radius-panel);
  --comp-panel-padding: 1.25rem;
  --comp-card-gap: 1.25rem;
  --sys-color-media: var(--sys-color-card);
  --comp-card-media-bg: var(--sys-color-media);
  --comp-card-bg: var(--sys-color-card);
  --comp-card-fg: var(--sys-color-card-foreground);
  --comp-card-border: var(--sys-color-border-subtle);
  --comp-card-shadow: var(--sys-shadow-raised);
  --comp-card-header-gap: 0.375rem;
  --comp-card-title-font-size: 1.0625rem;
  --comp-card-title-leading: 1.35;
  --comp-card-title-weight: 650;
  --comp-card-title-tracking: -0.01em;

  --comp-dialog-scrim: color-mix(
    in oklch,
    var(--ref-charcoal-ink) 45%,
    transparent
  );
  --comp-dialog-fullscreen-bg: color-mix(in oklab, black 95%, transparent);
  --comp-dialog-bg: var(--sys-color-popover);
  --comp-dialog-fg: var(--sys-color-popover-foreground);
  --comp-dialog-radius: var(--sys-radius-panel);
  --comp-dialog-padding: 1.25rem;
  --comp-dialog-duration: 200ms;
  --comp-dialog-title-font-size: 1.125rem;
  --comp-dialog-title-leading: 1.375;
  --comp-dialog-title-weight: 700;
  --comp-dialog-title-tracking: -0.025em;

  --comp-badge-radius: calc(infinity * 1px);
  --comp-badge-px: 0.5rem;
  --comp-badge-py: 0.125rem;
  --comp-badge-font-weight: 500;
  --comp-badge-primary-bg: var(--sys-color-primary);
  --comp-badge-primary-bg-hover: var(--sys-color-primary-hover);
  --comp-badge-primary-fg: var(--sys-color-primary-foreground);
  --comp-badge-destructive-bg: var(--sys-color-destructive);
  --comp-badge-destructive-bg-hover: var(--sys-color-destructive-hover);
  --comp-badge-destructive-fg: var(--sys-color-destructive-foreground);

  --comp-tabs-radius: calc(infinity * 1px);
  --comp-tabs-gap: 0rem;
  --comp-tabs-trigger-fg: var(--sys-color-muted-foreground);
  --comp-tabs-trigger-font-weight: 600;
  --comp-tabs-disabled-opacity: 0.5;
  --comp-tabs-indicator-radius: calc(infinity * 1px);
  --comp-tabs-indicator-bg: var(--sys-color-card);
  --comp-tabs-indicator-duration: 300ms;
  --comp-tabs-indicator-ease: cubic-bezier(0.32, 0.72, 0, 1);
  /* 선택 표시가 준비되기 전(하이드레이션 전) 선택된 탭이 직접 그리는 그림자. 표시 요소의 그림자와 같다. */
  --comp-tabs-selected-shadow: var(--sys-shadow-xs);
  --comp-tabs-content-duration: 0ms;

  --comp-toast-bg: var(--sys-color-popover);
  --comp-toast-fg: var(--sys-color-foreground);
  --comp-toast-border: var(--sys-color-border);
  --comp-toast-radius: var(--sys-radius-tile);
  /* richColors의 성공·오류 색. Sonner 기본값이다. */
  --comp-toast-success-bg: hsl(143 85% 96%);
  --comp-toast-success-fg: hsl(140 100% 27%);
  --comp-toast-success-border: hsl(145 92% 87%);
  --comp-toast-error-bg: hsl(359 100% 97%);
  --comp-toast-error-fg: hsl(360 100% 45%);
  --comp-toast-error-border: hsl(359 100% 94%);
}
@media (min-width: 40rem) {
  :root,
  .dark {
    --comp-dialog-padding: 1.5rem;
  }
}
.dark {
  --comp-field-bg: var(--sys-color-muted);
  --comp-field-bg-focus: var(--sys-color-muted);
  --comp-dialog-scrim: color-mix(in oklch, black 62%, transparent);
  --comp-tabs-indicator-bg: var(--sys-color-accent);
  --comp-toast-success-bg: hsl(150 100% 6%);
  --comp-toast-success-fg: hsl(150 86% 65%);
  --comp-toast-success-border: hsl(147 100% 12%);
  --comp-toast-error-bg: hsl(358 76% 10%);
  --comp-toast-error-fg: hsl(358 100% 81%);
  --comp-toast-error-border: hsl(357 89% 16%);
}
@media (min-width: 48rem) {
  :root,
  .dark {
    --comp-field-font-size: var(--sys-text-label);
    --comp-field-leading: var(--sys-text-label-leading);
  }
}

/* ─── 4. 호환 ─────────────────────────────────────────────────────────── */
/* 앱 globals.css의 Tailwind 매핑과 shadcn 컴포넌트가 쓰는 이름. 값은 위 계층에서만 관리한다. */
:root,
.dark {
  --background: var(--sys-color-background);
  --foreground: var(--sys-color-foreground);
  --card: var(--sys-color-card);
  --card-foreground: var(--sys-color-card-foreground);
  --popover: var(--sys-color-popover);
  --popover-foreground: var(--sys-color-popover-foreground);
  --primary: var(--sys-color-primary);
  --primary-foreground: var(--sys-color-primary-foreground);
  --secondary: var(--sys-color-secondary);
  --secondary-foreground: var(--sys-color-secondary-foreground);
  --muted: var(--sys-color-muted);
  --muted-foreground: var(--sys-color-muted-foreground);
  --accent: var(--sys-color-accent);
  --accent-foreground: var(--sys-color-accent-foreground);
  --destructive: var(--sys-color-destructive);
  --border: var(--sys-color-border);
  --input: var(--sys-color-input);
  --ring: var(--sys-color-ring);
}
:root {
  --radius: var(--sys-radius-tile);
}
`})))()}function k(){return(0,U.jsxs)(`div`,{className:`fields`,children:[(0,U.jsxs)(`div`,{className:`row`,children:[(0,U.jsx)(l,{children:`저장`}),(0,U.jsx)(l,{variant:`outline`,children:`취소`}),(0,U.jsx)(l,{variant:`ghost`,children:`초기화`}),(0,U.jsx)(l,{disabled:!0,children:`비활성`})]}),(0,U.jsxs)(`div`,{className:`row`,children:[(0,U.jsx)(l,{size:`sm`,children:`작게`}),(0,U.jsx)(l,{children:`기본`}),(0,U.jsx)(l,{size:`lg`,children:`크게`})]})]})}function A(){let e=(0,H.useId)();return(0,U.jsxs)(`div`,{className:`fields`,children:[(0,U.jsxs)(`label`,{children:[`이름`,(0,U.jsx)(h,{placeholder:`이름을 입력하세요`})]}),(0,U.jsxs)(`div`,{children:[(0,U.jsxs)(`label`,{children:[`표시 이름`,(0,U.jsx)(h,{defaultValue:`가`,"aria-invalid":!0,"aria-describedby":e})]}),(0,U.jsx)(`small`,{id:e,role:`alert`,children:`두 글자 이상 입력하세요.`})]}),(0,U.jsxs)(`label`,{children:[`그룹`,(0,U.jsx)(h,{disabled:!0,defaultValue:`기본 그룹`})]})]})}function j(){return(0,U.jsxs)(u,{children:[(0,U.jsx)(`h2`,{children:`기본 정보`}),(0,U.jsx)(A,{}),(0,U.jsx)(k,{})]})}function M(e,t){return RegExp(`(?:^|[;{\\s])`+t+`:\\s*([^;]+);`).exec(W[e])?.[1].replace(/\s+/g,` `).trim()??``}function N(e){let t=(0,H.useContext)(i),n=(0,H.useRef)(null),[r,a]=(0,H.useState)({}),o=e.join();return(0,H.useLayoutEffect)(()=>{let t=document.documentElement;function r(){if(!n.current)return;let t=getComputedStyle(n.current);a(Object.fromEntries(e.map(e=>[e,t.getPropertyValue(e).trim()])))}let i=new MutationObserver(()=>requestAnimationFrame(r));i.observe(t,{attributes:!0}),i.observe(document.head,{childList:!0,subtree:!0,characterData:!0});let o=requestAnimationFrame(r);return()=>{i.disconnect(),cancelAnimationFrame(o)}},[t,o]),{root:n,values:r,theme:t}}function P({name:e,value:t}){return(0,U.jsxs)(`div`,{className:`sample`,children:[(0,U.jsx)(`span`,{className:`chip`,style:{background:t}}),(0,U.jsxs)(`div`,{children:[(0,U.jsx)(`code`,{children:e}),(0,U.jsx)(`br`,{}),(0,U.jsx)(`small`,{children:t})]})]})}function F({compact:e=!1}){let t=e?J.slice(0,7):J,{root:n,values:r}=N(t);return(0,U.jsx)(`div`,{ref:n,className:`tokens`,children:t.map(e=>(0,U.jsx)(P,{name:e,value:r[e]},e))})}function I({caption:e,rows:t,values:n,theme:r}){return(0,U.jsxs)(`table`,{className:`token-table`,children:[(0,U.jsx)(`caption`,{children:e}),(0,U.jsx)(`thead`,{children:(0,U.jsxs)(`tr`,{children:[(0,U.jsx)(`th`,{scope:`col`,children:`이름`}),(0,U.jsx)(`th`,{scope:`col`,children:`원본 선언(첫 값)`}),(0,U.jsx)(`th`,{scope:`col`,children:`적용 값`})]})}),(0,U.jsx)(`tbody`,{children:t.map(e=>(0,U.jsxs)(`tr`,{children:[(0,U.jsx)(`th`,{scope:`row`,children:(0,U.jsx)(`code`,{children:e})}),(0,U.jsx)(`td`,{children:(0,U.jsx)(`small`,{children:M(r,e)})}),(0,U.jsxs)(`td`,{children:[/color/.test(e)&&(0,U.jsx)(`span`,{className:`dot`,style:{background:n[e]}}),(0,U.jsx)(`small`,{children:n[e]})]})]},e))})]})}function L(){let e=(0,H.useContext)(i),t=[...W[e].matchAll(/(--ref-[\w-]+):/g)].map(e=>e[1]),n=x.aliases[e],{root:r,values:a}=N([...t,...K.flatMap(e=>e.names),...q.flatMap(e=>e.names),...n]);return(0,U.jsxs)(`div`,{ref:r,className:`layers`,children:[(0,U.jsxs)(`section`,{"aria-labelledby":`layer-ref`,children:[(0,U.jsx)(`h2`,{id:`layer-ref`,children:`1. 원시 --ref-*`}),(0,U.jsx)(`p`,{children:`서비스마다 이름이 다릅니다. 컴포넌트에서 직접 쓰지 않고 의미 토큰이 가리킵니다.`}),(0,U.jsx)(`div`,{className:`tokens grid-tokens`,children:t.filter(e=>!/font|radius|duration|size/.test(e)).map(e=>(0,U.jsx)(P,{name:e,value:a[e]},e))})]}),(0,U.jsxs)(`section`,{"aria-labelledby":`layer-sys`,children:[(0,U.jsx)(`h2`,{id:`layer-sys`,children:`2. 의미 --sys-*`}),(0,U.jsx)(`p`,{children:`세 서비스가 같은 이름을 씁니다. 라이트와 다크는 이 계층에서 갈립니다.`}),K.map(({group:t,names:n})=>(0,U.jsx)(I,{caption:t,rows:n,values:a,theme:e},t))]}),(0,U.jsxs)(`section`,{"aria-labelledby":`layer-comp`,children:[(0,U.jsx)(`h2`,{id:`layer-comp`,children:`3. 컴포넌트 --comp-*`}),(0,U.jsx)(`p`,{children:`Button, Input, Textarea, Card가 이 값만 읽어 크기와 모양을 정합니다.`}),q.map(({group:t,names:n})=>(0,U.jsx)(I,{caption:t,rows:n,values:a,theme:e},t))]}),(0,U.jsxs)(`section`,{"aria-labelledby":`layer-alias`,children:[(0,U.jsx)(`h2`,{id:`layer-alias`,children:`호환 별칭`}),(0,U.jsx)(`p`,{children:n.length?`앱의 기존 사용처를 위해 남긴 이름입니다. 새 코드는 --sys-*와 --comp-*를 씁니다.`:`이 서비스는 별칭 없이 --sys-*와 --comp-*를 직접 씁니다.`}),n.length>0&&(0,U.jsx)(I,{caption:`alias`,rows:n,values:a,theme:e})]})]})}function R(){return(0,U.jsxs)(`div`,{className:`matrix`,children:[Y.map(e=>(0,U.jsxs)(`div`,{className:`row`,children:[(0,U.jsx)(`code`,{className:`label`,children:e}),X.map(t=>(0,U.jsx)(l,{variant:e,size:t,children:t},t)),Z.map(t=>(0,U.jsx)(l,{variant:e,size:t,"aria-label":t,children:(0,U.jsx)(z,{})},t)),(0,U.jsx)(l,{variant:e,disabled:!0,children:`비활성`})]},e)),(0,U.jsxs)(`div`,{className:`row photo`,children:[(0,U.jsx)(`code`,{className:`label`,children:`overlay`}),(0,U.jsxs)(l,{variant:`overlay`,size:`sm`,children:[(0,U.jsx)(z,{}),` 좋아요`]}),(0,U.jsx)(l,{variant:`overlay`,size:`icon`,"aria-label":`공유`,children:(0,U.jsx)(z,{})})]})]})}function z(){return(0,U.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":!0,fill:`none`,stroke:`currentColor`,children:(0,U.jsx)(`path`,{d:`M8 3v10M3 8h10`,strokeWidth:`1.5`,strokeLinecap:`round`})})}function B(){let e=(0,H.useId)();return(0,U.jsxs)(`div`,{className:`fields`,children:[(0,U.jsx)(h,{"aria-label":`기본`,placeholder:`기본`}),(0,U.jsx)(h,{"aria-label":`값`,defaultValue:`입력한 값`}),(0,U.jsx)(h,{"aria-label":`오류`,defaultValue:`가`,"aria-invalid":!0,"aria-describedby":e}),(0,U.jsx)(`small`,{id:e,role:`alert`,children:`두 글자 이상 입력하세요.`}),(0,U.jsx)(h,{"aria-label":`비활성`,disabled:!0,defaultValue:`비활성`}),(0,U.jsx)(s,{"aria-label":`메모`,placeholder:`여러 줄 입력`}),(0,U.jsx)(s,{"aria-label":`오류 메모`,"aria-invalid":!0,defaultValue:`오류`})]})}function V({className:e}){return(0,U.jsxs)(u,{className:e,children:[(0,U.jsxs)(p,{children:[(0,U.jsx)(o,{children:`재생 목록`}),(0,U.jsx)(a,{children:`카드 머리글, 동작, 본문, 바닥글`}),(0,U.jsx)(f,{children:(0,U.jsx)(l,{variant:`ghost`,size:`icon-sm`,"aria-label":`추가`,children:(0,U.jsx)(z,{})})})]}),(0,U.jsx)(c,{children:(0,U.jsx)(h,{"aria-label":`제목`,placeholder:`제목`})}),(0,U.jsxs)(d,{className:`gap-2`,children:[(0,U.jsx)(l,{size:`sm`,children:`저장`}),(0,U.jsx)(l,{size:`sm`,variant:`outline`,children:`취소`})]})]})}var H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{H=t(),n(),S(),w(),E(),O(),m(),U=r(),W={imagen:C,nemodrop:T,jukeroom:D},G=(e,t)=>Object.entries(t).map(([t,n])=>({group:t,names:n.map(n=>e+t+`-`+n)})),K=G(`--sys-`,x.sys),q=G(`--comp-`,x.comp),J=[`--sys-color-background`,`--sys-color-card`,`--sys-color-foreground`,`--sys-color-muted-foreground`,`--sys-color-primary`,`--sys-color-primary-foreground`,`--sys-color-primary-soft`,`--sys-color-accent`,`--sys-color-border`,`--sys-color-ring`,`--sys-color-destructive`,`--sys-color-success`,`--sys-color-warning`],Y=[`default`,`secondary`,`outline`,`ghost`,`muted`,`danger-ghost`,`reaction`,`solid`,`floating`,`glass`,`soft`,`destructive`,`link`],X=[`xs`,`sm`,`default`,`lg`],Z=[`icon-xs`,`icon-sm`,`icon`,`icon-lg`],k.__docgenInfo={description:``,methods:[],displayName:`Buttons`},A.__docgenInfo={description:``,methods:[],displayName:`Fields`},j.__docgenInfo={description:``,methods:[],displayName:`ExampleCard`},F.__docgenInfo={description:``,methods:[],displayName:`Tokens`,props:{compact:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}},L.__docgenInfo={description:``,methods:[],displayName:`TokenLayers`},R.__docgenInfo={description:``,methods:[],displayName:`ButtonMatrix`},z.__docgenInfo={description:``,methods:[],displayName:`PlusIcon`},B.__docgenInfo={description:``,methods:[],displayName:`FieldMatrix`},V.__docgenInfo={description:``,methods:[],displayName:`CardAnatomy`,props:{className:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{C as _,B as a,L as c,N as d,O as f,w as g,T as h,j as i,F as l,E as m,k as n,A as o,D as p,V as r,z as s,R as t,Q as u};