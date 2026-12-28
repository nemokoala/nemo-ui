import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{P as t,i as n,n as r,r as i}from"./iframe-ka6Nl32m.js";import{Et as a,St as o,_t as s,bt as c,gt as l,ht as u,mt as d,t as f,vt as p,wt as m,yt as ee}from"./src-DlWf0kEc.js";var h,g,_,v,y,b;function x(){return(x=e((()=>{h=`세 서비스가 같은 이름으로 정의하는 의미(sys)·컴포넌트(comp) 토큰 목록. 원시(ref) 이름은 서비스마다 다르다. tests/contract.test.mjs가 각 테마의 tokens.css와 비교한다.`,g=[`imagen`,`nemodrop`,`jukeroom`,`nemonote`],_={color:`background.foreground.card.card-foreground.media.popover.popover-foreground.primary.primary-foreground.primary-hover.primary-soft.primary-soft-foreground.primary-soft-hover.secondary.secondary-foreground.muted.muted-foreground.subtle-foreground.accent.accent-foreground.border.border-subtle.border-strong.input.ring.destructive.destructive-foreground.destructive-hover.destructive-soft.success.warning.on-media`.split(`.`),radius:[`xs`,`sm`,`control`,`tile`,`panel`],text:[`caption`,`caption-leading`,`label`,`label-leading`,`body`,`body-leading`],shadow:[`xs`,`raised`,`overlay`,`brand`],motion:[`fast`]},v={control:[`h-xs`,`h-sm`,`h-md`,`h-lg`,`radius`,`radius-xs`],focus:[`ring-width`,`ring-color`,`ring-offset`,`ring-offset-color`],button:`font-weight.font-size-xs.font-size-sm.font-size-md.font-size-lg.leading-xs.leading-sm.leading-md.leading-lg.px-xs.px-sm.px-md.px-lg.py.icon-px-xs.icon-px-sm.icon-px-md.icon-px-lg.square-xs.square-sm.square-md.square-lg.icon-size.icon-size-xs.primary-bg.primary-bg-hover.primary-fg.primary-shadow.reaction-fg.floating-bg.floating-bg-hover.outline-bg.outline-bg-hover.outline-fg.outline-fg-hover.outline-border.outline-border-hover.outline-shadow.ghost-fg.ghost-bg-hover.ghost-fg-hover.overlay-fg.overlay-fg-hover.overlay-bg-hover`.split(`.`),field:[`h`,`px`,`radius`,`font-size`,`leading`,`bg`,`bg-focus`,`border`,`border-hover`,`border-focus`,`placeholder`,`shadow`,`focus-ring-width`,`focus-ring-color`,`invalid-ring-color`],textarea:[`py`,`min-h`,`radius`,`leading`],panel:[`radius`,`padding`],card:[`media-bg`,`gap`,`bg`,`fg`,`border`,`shadow`,`header-gap`,`title-font-size`,`title-leading`,`title-weight`,`title-tracking`],dialog:[`scrim`,`fullscreen-bg`,`bg`,`fg`,`radius`,`padding`,`duration`,`title-font-size`,`title-leading`,`title-weight`,`title-tracking`],badge:[`radius`,`px`,`py`,`font-weight`,`primary-bg`,`primary-bg-hover`,`primary-fg`,`destructive-bg`,`destructive-bg-hover`,`destructive-fg`],tabs:[`radius`,`gap`,`trigger-fg`,`trigger-font-weight`,`disabled-opacity`,`indicator-radius`,`indicator-bg`,`indicator-duration`,`indicator-ease`,`selected-shadow`,`content-duration`],tooltip:[`bg`,`fg`,`radius`],toast:[`bg`,`fg`,`border`,`radius`,`success-bg`,`success-fg`,`success-border`,`error-bg`,`error-fg`,`error-border`]},y={$comment:`기존 사용처 호환용 별칭. 새 코드는 --sys-*와 --comp-*를 쓴다.`,imagen:`--background.--foreground.--card.--card-foreground.--popover.--popover-foreground.--primary.--primary-foreground.--primary-soft.--primary-soft-foreground.--secondary.--secondary-foreground.--muted.--muted-foreground.--accent.--accent-foreground.--destructive.--destructive-foreground.--success.--warning.--border.--input.--ring.--radius.--palette-zinc-50.--palette-zinc-100.--palette-zinc-200.--palette-zinc-900.--palette-ink-16.--palette-ink-20.--palette-ink-26.--palette-violet-400.--palette-violet-500.--palette-violet-600.--palette-white-a9`.split(`.`),nemodrop:[],jukeroom:[`--background`,`--foreground`,`--card`,`--card-foreground`,`--popover`,`--popover-foreground`,`--primary`,`--primary-foreground`,`--secondary`,`--secondary-foreground`,`--muted`,`--muted-foreground`,`--accent`,`--accent-foreground`,`--destructive`,`--border`,`--input`,`--ring`,`--radius`],nemonote:[`--background`,`--foreground`,`--card`,`--card-foreground`,`--popover`,`--popover-foreground`,`--primary`,`--primary-foreground`,`--secondary`,`--secondary-foreground`,`--muted`,`--muted-foreground`,`--accent`,`--accent-foreground`,`--destructive`,`--border`,`--input`,`--ring`,`--radius`]},b={$comment:h,themes:g,sys:_,comp:v,aliases:y}})))()}var S;function C(){return(C=e((()=>{S=`/* ImageGen 테마 · nemo-ui에서 관리합니다. 앱에서 직접 고치지 말고 원본을 바꾼 뒤 동기화하세요.\r
 *\r
 * 1. 원시   --ref-*   값 자체. 컴포넌트에서 직접 쓰지 않는다.\r
 * 2. 의미   --sys-*   역할 이름. 라이트·다크는 이 계층에서만 갈린다.\r
 * 3. 컴포넌트 --comp-* Button·Input·Textarea·Card·Dialog·Badge·Tabs·Toast 규격. 세 서비스가 같은 이름을 쓴다.\r
 * 4. 호환   --primary, --palette-* 등 기존 이름. 앱의 기존 사용처를 위해서만 둔다.\r
 *\r
 * 다른 토큰을 참조하는 값은 \`:root, .dark\`에 둔다. 일부 영역에만 \`.dark\`를 붙여도\r
 * 그 안에서 다크 값으로 다시 계산된다. */\r
\r
/* ─── 1. 원시 ─────────────────────────────────────────────────────────── */\r
:root {\r
  --ref-white: oklch(1 0 0);\r
  --ref-white-a6: oklch(1 0 0 / 6%);\r
  --ref-white-a9: oklch(1 0 0 / 9%);\r
  --ref-white-a14: oklch(1 0 0 / 14%);\r
  --ref-zinc-50: oklch(0.985 0 0);\r
  --ref-zinc-100: oklch(0.967 0.001 286.375);\r
  --ref-zinc-150: oklch(0.955 0.003 286);\r
  --ref-zinc-200: oklch(0.92 0.004 286.32);\r
  --ref-zinc-400: oklch(0.705 0.015 286.067);\r
  --ref-zinc-500: oklch(0.552 0.016 285.938);\r
  --ref-zinc-900: oklch(0.21 0.006 285.885);\r
  --ref-ink-16: oklch(0.163 0.008 290);\r
  --ref-ink-20: oklch(0.2 0.011 290);\r
  --ref-ink-22: oklch(0.222 0.012 290);\r
  --ref-ink-24: oklch(0.235 0.013 290);\r
  --ref-ink-26: oklch(0.255 0.014 290);\r
  --ref-rose-400: oklch(0.712 0.194 13.428);\r
  --ref-rose-700: oklch(0.505 0.209 17.585);\r
  --ref-rose-600: oklch(0.586 0.253 17.585);\r
  --ref-violet-100: oklch(0.943 0.029 294.588);\r
  --ref-violet-300: oklch(0.811 0.111 293.571);\r
  --ref-violet-400: oklch(0.702 0.183 293.541);\r
  --ref-violet-500: oklch(0.606 0.25 292.717);\r
  --ref-violet-500-a20: oklch(0.606 0.25 292.717 / 20%);\r
  --ref-violet-600: oklch(0.541 0.247 293.009);\r
  --ref-violet-800: oklch(0.432 0.232 292.759);\r
  --ref-red-400: oklch(0.704 0.191 22.216);\r
  --ref-red-600: oklch(0.577 0.245 27.325);\r
  --ref-emerald-400: oklch(0.765 0.177 163.223);\r
  --ref-emerald-600: oklch(0.596 0.145 163.225);\r
  --ref-amber-400: oklch(0.828 0.189 84.429);\r
  --ref-amber-600: oklch(0.666 0.179 58.318);\r
  --ref-shadow-a5: rgb(0 0 0 / 0.05);\r
  --ref-shadow-a10: rgb(0 0 0 / 0.1);\r
  --ref-font-size-12: 0.75rem;\r
  --ref-font-size-14: 0.875rem;\r
  --ref-font-size-16: 1rem;\r
  --ref-radius-4: 4px;\r
  --ref-radius-6: 6px;\r
  --ref-radius-8: 8px;\r
  --ref-radius-10: 0.625rem;\r
  --ref-radius-14: 14px;\r
  --ref-duration-150: 150ms;\r
}\r
\r
/* ─── 2. 의미 · 라이트 ────────────────────────────────────────────────── */\r
:root {\r
  --sys-color-background: var(--ref-zinc-50);\r
  --sys-color-foreground: var(--ref-zinc-900);\r
  --sys-color-card: var(--ref-white);\r
  --sys-color-card-foreground: var(--ref-zinc-900);\r
  --sys-color-popover: var(--ref-white);\r
  --sys-color-popover-foreground: var(--ref-zinc-900);\r
  --sys-color-media: var(--ref-zinc-150);\r
  --sys-color-primary: var(--ref-violet-600);\r
  --sys-color-primary-foreground: var(--ref-zinc-50);\r
  --sys-color-primary-soft: var(--ref-violet-100);\r
  --sys-color-primary-soft-foreground: var(--ref-violet-800);\r
  --sys-color-secondary: var(--ref-zinc-100);\r
  --sys-color-secondary-foreground: var(--ref-zinc-900);\r
  --sys-color-muted: var(--ref-zinc-100);\r
  --sys-color-muted-foreground: var(--ref-zinc-500);\r
  --sys-color-subtle-foreground: var(--ref-zinc-400);\r
  --sys-color-accent: var(--ref-zinc-100);\r
  --sys-color-accent-foreground: var(--ref-zinc-900);\r
  --sys-color-border: var(--ref-zinc-200);\r
  --sys-color-border-subtle: var(--ref-zinc-100);\r
  --sys-color-border-strong: var(--ref-zinc-400);\r
  --sys-color-input: var(--ref-zinc-200);\r
  --sys-color-ring: var(--ref-violet-400);\r
  --sys-color-destructive: var(--ref-red-600);\r
  --sys-color-destructive-foreground: var(--ref-zinc-50);\r
  --sys-color-success: var(--ref-emerald-600);\r
  --sys-color-warning: var(--ref-amber-600);\r
  /* 사진·앨범 아트 위의 글자. 사진은 테마와 상관없으므로 라이트·다크 모두 흰색이다. */\r
  --sys-color-on-media: var(--ref-white);\r
\r
  --sys-radius-xs: var(--ref-radius-4);\r
  --sys-radius-sm: var(--ref-radius-6);\r
  --sys-radius-control: var(--ref-radius-10);\r
  --sys-radius-tile: var(--ref-radius-8);\r
  --sys-radius-panel: var(--ref-radius-14);\r
\r
  --sys-text-caption: var(--ref-font-size-12);\r
  --sys-text-caption-leading: calc(1 / 0.75);\r
  --sys-text-label: var(--ref-font-size-14);\r
  --sys-text-label-leading: calc(1.25 / 0.875);\r
  --sys-text-body: var(--ref-font-size-16);\r
  --sys-text-body-leading: 1.5;\r
\r
  --sys-shadow-xs: 0 1px 2px 0 var(--ref-shadow-a5);\r
  --sys-shadow-raised:\r
    0 1px 3px 0 var(--ref-shadow-a10), 0 1px 2px -1px var(--ref-shadow-a10);\r
  --sys-shadow-overlay:\r
    0 10px 15px -3px var(--ref-shadow-a10), 0 4px 6px -4px var(--ref-shadow-a10);\r
  --sys-shadow-brand: 0 1px 2px 0 var(--ref-shadow-a5);\r
\r
  --sys-motion-fast: var(--ref-duration-150);\r
}\r
\r
/* ─── 2. 의미 · 다크 ──────────────────────────────────────────────────── */\r
.dark {\r
  --sys-color-background: var(--ref-ink-16);\r
  --sys-color-foreground: var(--ref-zinc-100);\r
  --sys-color-card: var(--ref-ink-20);\r
  --sys-color-card-foreground: var(--ref-zinc-100);\r
  --sys-color-popover: var(--ref-ink-22);\r
  --sys-color-popover-foreground: var(--ref-zinc-100);\r
  --sys-color-media: var(--ref-ink-24);\r
  --sys-color-primary: var(--ref-violet-500);\r
  --sys-color-primary-foreground: var(--ref-zinc-50);\r
  --sys-color-primary-soft: var(--ref-violet-500-a20);\r
  --sys-color-primary-soft-foreground: var(--ref-violet-300);\r
  --sys-color-secondary: var(--ref-ink-26);\r
  --sys-color-secondary-foreground: var(--ref-zinc-100);\r
  --sys-color-muted: var(--ref-ink-26);\r
  --sys-color-muted-foreground: var(--ref-zinc-400);\r
  --sys-color-subtle-foreground: var(--ref-zinc-500);\r
  --sys-color-accent: var(--ref-ink-26);\r
  --sys-color-accent-foreground: var(--ref-zinc-100);\r
  --sys-color-border: var(--ref-white-a9);\r
  --sys-color-border-subtle: var(--ref-white-a6);\r
  --sys-color-border-strong: var(--ref-white-a14);\r
  --sys-color-input: var(--ref-white-a14);\r
  --sys-color-ring: var(--ref-violet-500);\r
  --sys-color-destructive: var(--ref-red-400);\r
  --sys-color-destructive-foreground: var(--ref-zinc-50);\r
  --sys-color-success: var(--ref-emerald-400);\r
  --sys-color-warning: var(--ref-amber-400);\r
}\r
\r
/* 같은 역할의 변형(hover, 옅은 배경)은 기본 색에서 만든다. */\r
:root,\r
.dark {\r
  --sys-color-primary-hover: color-mix(\r
    in oklab,\r
    var(--sys-color-primary) 90%,\r
    transparent\r
  );\r
  --sys-color-primary-soft-hover: color-mix(\r
    in oklab,\r
    var(--sys-color-primary-soft) 70%,\r
    transparent\r
  );\r
  --sys-color-destructive-hover: color-mix(\r
    in oklab,\r
    var(--sys-color-destructive) 90%,\r
    transparent\r
  );\r
  --sys-color-destructive-soft: color-mix(\r
    in oklab,\r
    var(--sys-color-destructive) 20%,\r
    transparent\r
  );\r
}\r
.dark {\r
  --sys-color-destructive-soft: color-mix(\r
    in oklab,\r
    var(--sys-color-destructive) 40%,\r
    transparent\r
  );\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  :root {\r
    --sys-motion-fast: 0ms;\r
  }\r
}\r
\r
/* ─── 3. 컴포넌트 ─────────────────────────────────────────────────────── */\r
:root,\r
.dark {\r
  --comp-control-h-xs: 1.5rem;\r
  --comp-control-h-sm: 2rem;\r
  --comp-control-h-md: 2.5rem;\r
  --comp-control-h-lg: 3rem;\r
  --comp-control-radius: var(--sys-radius-control);\r
  --comp-control-radius-xs: var(--sys-radius-tile);\r
\r
  --comp-focus-ring-width: 3px;\r
  --comp-focus-ring-color: color-mix(\r
    in oklab,\r
    var(--sys-color-ring) 50%,\r
    transparent\r
  );\r
  --comp-focus-ring-offset: 0px;\r
  --comp-focus-ring-offset-color: var(--sys-color-card);\r
\r
  --comp-button-font-weight: 500;\r
  --comp-button-font-size-xs: var(--sys-text-caption);\r
  --comp-button-font-size-sm: var(--sys-text-label);\r
  --comp-button-font-size-md: var(--sys-text-label);\r
  --comp-button-font-size-lg: var(--sys-text-body);\r
  --comp-button-leading-xs: var(--sys-text-caption-leading);\r
  --comp-button-leading-sm: var(--sys-text-label-leading);\r
  --comp-button-leading-md: var(--sys-text-label-leading);\r
  --comp-button-leading-lg: var(--sys-text-body-leading);\r
  --comp-button-px-xs: 0.375rem;\r
  --comp-button-px-sm: 0.75rem;\r
  --comp-button-px-md: 1rem;\r
  --comp-button-px-lg: 1.5rem;\r
  --comp-button-py: 0.5rem;\r
  --comp-button-icon-px-xs: 0.375rem;\r
  --comp-button-icon-px-sm: 0.625rem;\r
  --comp-button-icon-px-md: 0.75rem;\r
  --comp-button-icon-px-lg: 1rem;\r
  --comp-button-square-xs: 1.5rem;\r
  --comp-button-square-sm: 2rem;\r
  --comp-button-square-md: 2.25rem;\r
  --comp-button-square-lg: 3rem;\r
  --comp-button-icon-size: 1rem;\r
  --comp-button-icon-size-xs: 1rem;\r
\r
  --comp-button-primary-bg: var(--sys-color-primary);\r
  --comp-button-primary-bg-hover: var(--sys-color-primary-hover);\r
  --comp-button-primary-fg: var(--sys-color-primary-foreground);\r
  --comp-button-reaction-fg: var(--ref-rose-700);\r
  --comp-button-floating-bg: var(--ref-violet-600);\r
  --comp-button-floating-bg-hover: var(--ref-violet-800);\r
  --comp-button-primary-shadow: var(--sys-shadow-brand);\r
  --comp-button-outline-bg: var(--sys-color-background);\r
  --comp-button-outline-bg-hover: var(--sys-color-accent);\r
  --comp-button-outline-fg: currentcolor;\r
  --comp-button-outline-fg-hover: var(--sys-color-accent-foreground);\r
  --comp-button-outline-border: var(--sys-color-border);\r
  --comp-button-outline-border-hover: var(--comp-button-outline-border);\r
  --comp-button-outline-shadow: var(--sys-shadow-xs);\r
  --comp-button-ghost-fg: currentcolor;\r
  --comp-button-ghost-bg-hover: var(--sys-color-accent);\r
  --comp-button-ghost-fg-hover: var(--sys-color-accent-foreground);\r
  --comp-button-overlay-fg: color-mix(\r
    in oklab,\r
    var(--sys-color-on-media) 90%,\r
    transparent\r
  );\r
  --comp-button-overlay-fg-hover: var(--sys-color-on-media);\r
  --comp-button-overlay-bg-hover: color-mix(\r
    in oklab,\r
    var(--sys-color-on-media) 10%,\r
    transparent\r
  );\r
\r
  --comp-field-h: 2.25rem;\r
  --comp-field-px: 0.75rem;\r
  --comp-field-radius: var(--sys-radius-control);\r
  --comp-field-font-size: var(--sys-text-body);\r
  --comp-field-leading: var(--sys-text-body-leading);\r
  --comp-field-bg: transparent;\r
  --comp-field-bg-focus: var(--comp-field-bg);\r
  --comp-field-border: var(--sys-color-input);\r
  --comp-field-border-hover: var(--comp-field-border);\r
  --comp-field-border-focus: var(--sys-color-ring);\r
  --comp-field-placeholder: var(--sys-color-muted-foreground);\r
  --comp-field-shadow: var(--sys-shadow-xs);\r
  --comp-field-focus-ring-width: 3px;\r
  --comp-field-focus-ring-color: var(--comp-focus-ring-color);\r
  --comp-field-invalid-ring-color: var(--sys-color-destructive-soft);\r
\r
  --comp-textarea-py: 0.5rem;\r
  --comp-textarea-min-h: 4rem;\r
  --comp-textarea-radius: var(--sys-radius-tile);\r
  --comp-textarea-leading: var(--comp-field-leading);\r
\r
  --comp-panel-radius: var(--sys-radius-panel);\r
  --comp-panel-padding: 1.5rem;\r
  --comp-card-gap: 1.5rem;\r
  --comp-card-media-bg: var(--sys-color-media);\r
  --comp-card-bg: var(--sys-color-card);\r
  --comp-card-fg: var(--sys-color-card-foreground);\r
  --comp-card-border: var(--sys-color-border);\r
  --comp-card-shadow: var(--sys-shadow-raised);\r
  --comp-card-header-gap: 0.375rem;\r
  --comp-card-title-font-size: 1em;\r
  --comp-card-title-leading: 1;\r
  --comp-card-title-weight: 600;\r
  --comp-card-title-tracking: normal;\r
\r
  --comp-dialog-scrim: color-mix(in oklab, black 50%, transparent);\r
  --comp-dialog-fullscreen-bg: color-mix(in oklab, black 95%, transparent);\r
  --comp-dialog-bg: var(--sys-color-background);\r
  --comp-dialog-fg: currentColor;\r
  --comp-dialog-radius: var(--sys-radius-control);\r
  --comp-dialog-padding: 1.5rem;\r
  --comp-dialog-duration: 200ms;\r
  --comp-dialog-title-font-size: 1.125rem;\r
  --comp-dialog-title-leading: 1;\r
  --comp-dialog-title-weight: 600;\r
  /* 자간은 부모 값을 그대로 따른다(letter-spacing에만 쓴다). */\r
  --comp-dialog-title-tracking: inherit;\r
\r
  --comp-badge-radius: calc(var(--sys-radius-control) - 2px);\r
  --comp-badge-px: 0.5rem;\r
  --comp-badge-py: 0.125rem;\r
  --comp-badge-font-weight: 500;\r
  --comp-badge-primary-bg: var(--sys-color-primary);\r
  --comp-badge-primary-bg-hover: var(--sys-color-primary-hover);\r
  --comp-badge-primary-fg: var(--sys-color-primary-foreground);\r
  --comp-badge-destructive-bg: var(--sys-color-destructive);\r
  --comp-badge-destructive-bg-hover: var(--sys-color-destructive-hover);\r
  --comp-badge-destructive-fg: var(--sys-color-destructive-foreground);\r
\r
  --comp-tabs-radius: var(--sys-radius-control);\r
  --comp-tabs-gap: 0.25rem;\r
  --comp-tabs-trigger-fg: var(--sys-color-muted-foreground);\r
  --comp-tabs-trigger-font-weight: 500;\r
  --comp-tabs-disabled-opacity: 0.5;\r
  --comp-tabs-indicator-radius: calc(var(--sys-radius-control) - 2px);\r
  --comp-tabs-indicator-bg: var(--sys-color-card);\r
  --comp-tabs-indicator-duration: 300ms;\r
  --comp-tabs-indicator-ease: cubic-bezier(0.32, 0.72, 0, 1);\r
  /* 선택 표시가 준비되기 전(하이드레이션 전) 선택된 탭이 직접 그리는 그림자. 표시 요소의 그림자와 같다. */\r
  --comp-tabs-selected-shadow: var(--sys-shadow-raised);\r
  --comp-tabs-content-duration: 0ms;\r
\r
  --comp-tooltip-bg: var(--sys-color-foreground);\r
  --comp-tooltip-fg: var(--sys-color-background);\r
  --comp-tooltip-radius: var(--sys-radius-sm);\r
\r
  --comp-toast-bg: var(--sys-color-popover);\r
  --comp-toast-fg: var(--sys-color-popover-foreground);\r
  --comp-toast-border: var(--sys-color-border);\r
  --comp-toast-radius: var(--sys-radius-tile);\r
  /* richColors를 줄 때의 성공·오류 색. Sonner 기본값이다. */\r
  --comp-toast-success-bg: hsl(143 85% 96%);\r
  --comp-toast-success-fg: hsl(140 100% 27%);\r
  --comp-toast-success-border: hsl(145 92% 87%);\r
  --comp-toast-error-bg: hsl(359 100% 97%);\r
  --comp-toast-error-fg: hsl(360 100% 45%);\r
  --comp-toast-error-border: hsl(359 100% 94%);\r
}\r
.dark {\r
  --comp-toast-success-bg: hsl(150 100% 6%);\r
  --comp-toast-success-fg: hsl(150 86% 65%);\r
  --comp-toast-success-border: hsl(147 100% 12%);\r
  --comp-toast-error-bg: hsl(358 76% 10%);\r
  --comp-toast-error-fg: hsl(358 100% 81%);\r
  --comp-toast-error-border: hsl(357 89% 16%);\r
  --comp-button-outline-bg: color-mix(\r
    in oklab,\r
    var(--sys-color-input) 30%,\r
    transparent\r
  );\r
  --comp-button-outline-bg-hover: color-mix(\r
    in oklab,\r
    var(--sys-color-input) 50%,\r
    transparent\r
  );\r
  --comp-button-outline-border: var(--sys-color-input);\r
  --comp-button-ghost-bg-hover: color-mix(\r
    in oklab,\r
    var(--sys-color-accent) 50%,\r
    transparent\r
  );\r
  --comp-field-bg: color-mix(in oklab, var(--sys-color-input) 30%, transparent);\r
}\r
@media (min-width: 48rem) {\r
  :root,\r
  .dark {\r
    --comp-field-font-size: var(--sys-text-label);\r
    --comp-field-leading: var(--sys-text-label-leading);\r
  }\r
}\r
\r
/* ─── 4. 호환 ─────────────────────────────────────────────────────────── */\r
/* 앱 globals·tokens.css와 Tailwind 매핑이 쓰는 기존 이름. 값은 위 계층에서만 관리한다. */\r
:root,\r
.dark {\r
  --background: var(--sys-color-background);\r
  --foreground: var(--sys-color-foreground);\r
  --card: var(--sys-color-card);\r
  --card-foreground: var(--sys-color-card-foreground);\r
  --popover: var(--sys-color-popover);\r
  --popover-foreground: var(--sys-color-popover-foreground);\r
  --primary: var(--sys-color-primary);\r
  --primary-foreground: var(--sys-color-primary-foreground);\r
  --primary-soft: var(--sys-color-primary-soft);\r
  --primary-soft-foreground: var(--sys-color-primary-soft-foreground);\r
  --secondary: var(--sys-color-secondary);\r
  --secondary-foreground: var(--sys-color-secondary-foreground);\r
  --muted: var(--sys-color-muted);\r
  --muted-foreground: var(--sys-color-muted-foreground);\r
  --accent: var(--sys-color-accent);\r
  --accent-foreground: var(--sys-color-accent-foreground);\r
  --destructive: var(--sys-color-destructive);\r
  --destructive-foreground: var(--sys-color-destructive-foreground);\r
  --success: var(--sys-color-success);\r
  --warning: var(--sys-color-warning);\r
  --border: var(--sys-color-border);\r
  --input: var(--sys-color-input);\r
  --ring: var(--sys-color-ring);\r
}\r
/* 앱 tokens.css가 사이드바·차트 색에 쓰는 원시 이름. 새 코드는 --ref-*를 쓴다. */\r
:root {\r
  --radius: var(--sys-radius-control);\r
  --palette-zinc-50: var(--ref-zinc-50);\r
  --palette-zinc-100: var(--ref-zinc-100);\r
  --palette-zinc-200: var(--ref-zinc-200);\r
  --palette-zinc-900: var(--ref-zinc-900);\r
  --palette-ink-16: var(--ref-ink-16);\r
  --palette-ink-20: var(--ref-ink-20);\r
  --palette-ink-26: var(--ref-ink-26);\r
  --palette-violet-400: var(--ref-violet-400);\r
  --palette-violet-500: var(--ref-violet-500);\r
  --palette-violet-600: var(--ref-violet-600);\r
  --palette-white-a9: var(--ref-white-a9);\r
}\r
\r
.dark {\r
  --comp-button-reaction-fg: var(--ref-rose-400);\r
}\r
`})))()}var w;function T(){return(T=e((()=>{w=`/* NemoDrop 테마 · nemo-ui에서 관리합니다. 앱에서 직접 고치지 말고 원본을 바꾼 뒤 동기화하세요.\r
 *\r
 * 1. 원시   --ref-*   값 자체. 컴포넌트에서 직접 쓰지 않는다.\r
 * 2. 의미   --sys-*   역할 이름. 라이트·다크는 이 계층에서만 갈린다.\r
 * 3. 컴포넌트 --comp-* Button·Input·Textarea·Card·Dialog·Badge·Tabs·Toast 규격. 세 서비스가 같은 이름을 쓴다.\r
 *\r
 * 다른 토큰을 참조하는 값은 \`:root, .dark\`에 둔다. 일부 영역에만 \`.dark\`를 붙여도\r
 * 그 안에서 다크 값으로 다시 계산된다. 제품 전용 토큰은 앱의 styles/tokens에 둔다. */\r
\r
/* ─── 1. 원시 ─────────────────────────────────────────────────────────── */\r
:root {\r
  --ref-ink-0: oklch(1 0 0);\r
  --ref-ink-50: oklch(0.972 0.004 260);\r
  --ref-ink-100: oklch(0.945 0.006 260);\r
  --ref-ink-150: oklch(0.92 0.008 260);\r
  --ref-ink-200: oklch(0.89 0.01 260);\r
  --ref-ink-300: oklch(0.82 0.013 260);\r
  --ref-ink-400: oklch(0.7 0.017 260);\r
  --ref-ink-500: oklch(0.585 0.02 260);\r
  --ref-ink-600: oklch(0.48 0.022 260);\r
  --ref-ink-700: oklch(0.385 0.022 260);\r
  --ref-ink-800: oklch(0.3 0.02 260);\r
  --ref-ink-850: oklch(0.255 0.018 260);\r
  --ref-ink-900: oklch(0.215 0.016 260);\r
  --ref-ink-925: oklch(0.19 0.014 260);\r
  --ref-ink-950: oklch(0.165 0.012 260);\r
  --ref-ink-1000: oklch(0.135 0.01 260);\r
  --ref-cobalt-50: oklch(0.97 0.018 265);\r
  --ref-cobalt-100: oklch(0.935 0.04 265);\r
  --ref-cobalt-300: oklch(0.785 0.125 265);\r
  --ref-cobalt-400: oklch(0.69 0.17 265);\r
  --ref-cobalt-500: oklch(0.605 0.2 265);\r
  --ref-cobalt-600: oklch(0.535 0.215 265);\r
  --ref-cobalt-700: oklch(0.465 0.195 265);\r
  --ref-cobalt-900: oklch(0.3 0.11 265);\r
  --ref-mint-300: oklch(0.84 0.12 178);\r
  --ref-mint-400: oklch(0.77 0.14 178);\r
  --ref-mint-600: oklch(0.58 0.115 178);\r
  --ref-mint-700: oklch(0.48 0.095 178);\r
  --ref-coral-50: oklch(0.97 0.018 25);\r
  --ref-coral-400: oklch(0.71 0.165 25);\r
  --ref-coral-500: oklch(0.635 0.2 25);\r
  --ref-coral-600: oklch(0.565 0.205 25);\r
  --ref-coral-700: oklch(0.49 0.18 25);\r
  --ref-amber-400: oklch(0.83 0.15 80);\r
  --ref-amber-600: oklch(0.67 0.15 62);\r
  --ref-font-size-12: 0.75rem;\r
  --ref-font-size-13: 0.8125rem;\r
  --ref-font-size-15: 0.9375rem;\r
  --ref-radius-4: 4px;\r
  --ref-radius-6: 6px;\r
  --ref-radius-10: 10px;\r
  --ref-radius-12: 12px;\r
  --ref-radius-16: 16px;\r
  --ref-duration-120: 120ms;\r
}\r
\r
/* ─── 2. 의미 · 라이트 ────────────────────────────────────────────────── */\r
:root {\r
  --sys-color-background: var(--ref-ink-50);\r
  --sys-color-card: var(--ref-ink-0);\r
  --sys-color-muted: var(--ref-ink-50);\r
  --sys-color-accent: var(--ref-ink-100);\r
  --sys-color-popover: var(--ref-ink-0);\r
  --sys-color-foreground: var(--ref-ink-950);\r
  --sys-color-muted-foreground: var(--ref-ink-600);\r
  --sys-color-subtle-foreground: var(--ref-ink-500);\r
  --sys-color-border-subtle: var(--ref-ink-150);\r
  --sys-color-border: var(--ref-ink-200);\r
  --sys-color-border-strong: var(--ref-ink-300);\r
  --sys-color-primary: var(--ref-cobalt-600);\r
  --sys-color-primary-hover: var(--ref-cobalt-700);\r
  --sys-color-primary-soft: var(--ref-cobalt-50);\r
  --sys-color-primary-soft-hover: var(--ref-cobalt-100);\r
  --sys-color-primary-soft-foreground: var(--ref-cobalt-700);\r
  --sys-color-primary-foreground: var(--ref-ink-0);\r
  --sys-color-success: var(--ref-mint-600);\r
  --sys-color-destructive: var(--ref-coral-600);\r
  --sys-color-destructive-soft: var(--ref-coral-50);\r
  --sys-color-destructive-foreground: var(--ref-ink-0);\r
  --sys-color-destructive-hover: var(--ref-coral-700);\r
  --sys-color-warning: var(--ref-amber-600);\r
  --sys-color-ring: var(--ref-cobalt-500);\r
  /* 사진·앨범 아트 위의 글자. 사진은 테마와 상관없으므로 라이트·다크 모두 흰색이다. */\r
  --sys-color-on-media: var(--ref-ink-0);\r
  --sys-shadow-xs: 0 1px 2px 0\r
    color-mix(in oklch, var(--ref-ink-900) 7%, transparent);\r
  --sys-shadow-raised:\r
    0 1px 2px color-mix(in oklch, var(--ref-ink-900) 5%, transparent),\r
    0 4px 12px -2px color-mix(in oklch, var(--ref-ink-900) 6%, transparent);\r
  --sys-shadow-overlay:\r
    0 4px 12px color-mix(in oklch, var(--ref-ink-1000) 8%, transparent),\r
    0 32px 64px -16px color-mix(in oklch, var(--ref-ink-1000) 28%, transparent);\r
  --sys-shadow-brand:\r
    0 1px 2px color-mix(in oklch, var(--ref-cobalt-900) 22%, transparent),\r
    inset 0 1px 0 color-mix(in oklch, var(--ref-ink-0) 18%, transparent);\r
  --sys-radius-xs: var(--ref-radius-4);\r
  --sys-radius-sm: var(--ref-radius-6);\r
  --sys-radius-control: var(--ref-radius-10);\r
  --sys-radius-tile: var(--ref-radius-12);\r
  --sys-radius-panel: var(--ref-radius-16);\r
  --sys-text-body: var(--ref-font-size-15);\r
  --sys-text-body-leading: 1.6;\r
  --sys-text-label: var(--ref-font-size-13);\r
  --sys-text-label-leading: 1.4;\r
  --sys-text-caption: var(--ref-font-size-12);\r
  --sys-text-caption-leading: 1.45;\r
  --sys-motion-fast: var(--ref-duration-120);\r
}\r
\r
/* ─── 2. 의미 · 다크 ──────────────────────────────────────────────────── */\r
.dark {\r
  --sys-color-background: var(--ref-ink-1000);\r
  --sys-color-card: var(--ref-ink-925);\r
  --sys-color-muted: var(--ref-ink-950);\r
  --sys-color-accent: var(--ref-ink-850);\r
  --sys-color-popover: var(--ref-ink-900);\r
  --sys-color-foreground: var(--ref-ink-50);\r
  --sys-color-muted-foreground: var(--ref-ink-400);\r
  --sys-color-subtle-foreground: var(--ref-ink-500);\r
  --sys-color-border-subtle: var(--ref-ink-850);\r
  --sys-color-border: var(--ref-ink-800);\r
  --sys-color-border-strong: var(--ref-ink-700);\r
  --sys-color-primary: var(--ref-cobalt-500);\r
  --sys-color-primary-hover: var(--ref-cobalt-400);\r
  --sys-color-primary-soft: color-mix(\r
    in oklch,\r
    var(--ref-cobalt-500) 16%,\r
    transparent\r
  );\r
  --sys-color-primary-soft-hover: color-mix(\r
    in oklch,\r
    var(--ref-cobalt-500) 24%,\r
    transparent\r
  );\r
  --sys-color-primary-soft-foreground: var(--ref-cobalt-300);\r
  --sys-color-primary-foreground: var(--ref-ink-0);\r
  --sys-color-success: var(--ref-mint-400);\r
  --sys-color-destructive: var(--ref-coral-400);\r
  --sys-color-destructive-soft: color-mix(\r
    in oklch,\r
    var(--ref-coral-500) 14%,\r
    transparent\r
  );\r
  --sys-color-destructive-hover: var(--ref-coral-400);\r
  --sys-color-warning: var(--ref-amber-400);\r
  --sys-color-ring: var(--ref-cobalt-400);\r
  --sys-shadow-xs: 0 1px 2px 0 color-mix(in oklch, black 30%, transparent);\r
  --sys-shadow-raised:\r
    inset 0 1px 0 color-mix(in oklch, var(--ref-ink-0) 4%, transparent),\r
    0 1px 2px color-mix(in oklch, black 40%, transparent);\r
  --sys-shadow-overlay:\r
    inset 0 1px 0 color-mix(in oklch, var(--ref-ink-0) 5%, transparent),\r
    0 32px 64px -16px color-mix(in oklch, black 70%, transparent);\r
  --sys-shadow-brand:\r
    0 1px 2px color-mix(in oklch, black 40%, transparent),\r
    inset 0 1px 0 color-mix(in oklch, var(--ref-ink-0) 16%, transparent);\r
}\r
\r
/* NemoDrop은 보조 면과 입력 테두리를 따로 두지 않는다. 같은 역할을 가리킨다. */\r
:root,\r
.dark {\r
  --sys-color-card-foreground: var(--sys-color-foreground);\r
  --sys-color-popover-foreground: var(--sys-color-foreground);\r
  --sys-color-secondary: var(--sys-color-muted);\r
  --sys-color-secondary-foreground: var(--sys-color-foreground);\r
  --sys-color-accent-foreground: var(--sys-color-foreground);\r
  --sys-color-input: var(--sys-color-border);\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  :root {\r
    --sys-motion-fast: 0ms;\r
  }\r
}\r
\r
/* ─── 3. 컴포넌트 ─────────────────────────────────────────────────────── */\r
:root,\r
.dark {\r
  --comp-control-h-xs: 1.75rem;\r
  --comp-control-h-sm: 2rem;\r
  --comp-control-h-md: 2.5rem;\r
  --comp-control-h-lg: 3rem;\r
  --comp-control-radius: var(--sys-radius-control);\r
  --comp-control-radius-xs: var(--sys-radius-sm);\r
\r
  --comp-focus-ring-width: 2px;\r
  --comp-focus-ring-color: var(--sys-color-ring);\r
  --comp-focus-ring-offset: 2px;\r
  --comp-focus-ring-offset-color: var(--sys-color-card);\r
\r
  --comp-button-font-weight: 600;\r
  --comp-button-font-size-xs: var(--sys-text-caption);\r
  --comp-button-font-size-sm: var(--sys-text-label);\r
  --comp-button-font-size-md: var(--sys-text-label);\r
  --comp-button-font-size-lg: var(--sys-text-body);\r
  --comp-button-leading-xs: var(--sys-text-caption-leading);\r
  --comp-button-leading-sm: var(--sys-text-label-leading);\r
  --comp-button-leading-md: var(--sys-text-label-leading);\r
  --comp-button-leading-lg: var(--sys-text-body-leading);\r
  --comp-button-px-xs: 0.5rem;\r
  --comp-button-px-sm: 0.75rem;\r
  --comp-button-px-md: 1rem;\r
  --comp-button-px-lg: 1.25rem;\r
  --comp-button-py: 0px;\r
  --comp-button-icon-px-xs: var(--comp-button-px-xs);\r
  --comp-button-icon-px-sm: var(--comp-button-px-sm);\r
  --comp-button-icon-px-md: var(--comp-button-px-md);\r
  --comp-button-icon-px-lg: var(--comp-button-px-lg);\r
  --comp-button-square-xs: var(--comp-control-h-xs);\r
  --comp-button-square-sm: var(--comp-control-h-sm);\r
  --comp-button-square-md: var(--comp-control-h-md);\r
  --comp-button-square-lg: var(--comp-control-h-lg);\r
  --comp-button-icon-size: 1rem;\r
  --comp-button-icon-size-xs: 0.875rem;\r
\r
  --comp-button-primary-bg: var(--sys-color-primary);\r
  --comp-button-primary-bg-hover: var(--sys-color-primary-hover);\r
  --comp-button-primary-fg: var(--sys-color-primary-foreground);\r
  --comp-button-reaction-fg: var(--sys-color-primary-soft-foreground);\r
  --comp-button-floating-bg: var(--ref-cobalt-600);\r
  --comp-button-floating-bg-hover: var(--ref-cobalt-700);\r
  --comp-button-primary-shadow: var(--sys-shadow-brand);\r
  --comp-button-outline-bg: var(--sys-color-card);\r
  --comp-button-outline-bg-hover: var(--sys-color-accent);\r
  --comp-button-outline-fg: var(--sys-color-foreground);\r
  --comp-button-outline-fg-hover: var(--sys-color-foreground);\r
  --comp-button-outline-border: var(--sys-color-border);\r
  --comp-button-outline-border-hover: var(--sys-color-border-strong);\r
  --comp-button-outline-shadow: var(--sys-shadow-xs);\r
  --comp-button-ghost-fg: var(--sys-color-muted-foreground);\r
  --comp-button-ghost-bg-hover: var(--sys-color-accent);\r
  --comp-button-ghost-fg-hover: var(--sys-color-foreground);\r
  --comp-button-overlay-fg: color-mix(\r
    in oklab,\r
    var(--sys-color-on-media) 90%,\r
    transparent\r
  );\r
  --comp-button-overlay-fg-hover: var(--sys-color-on-media);\r
  --comp-button-overlay-bg-hover: color-mix(\r
    in oklab,\r
    var(--sys-color-on-media) 10%,\r
    transparent\r
  );\r
\r
  --comp-field-h: var(--comp-control-h-lg);\r
  --comp-field-px: 0.875rem;\r
  --comp-field-radius: var(--comp-control-radius);\r
  --comp-field-font-size: var(--sys-text-body);\r
  --comp-field-leading: var(--sys-text-body-leading);\r
  --comp-field-bg: var(--sys-color-muted);\r
  --comp-field-bg-focus: var(--sys-color-card);\r
  --comp-field-border: var(--sys-color-border);\r
  --comp-field-border-hover: var(--sys-color-border-strong);\r
  --comp-field-border-focus: var(--sys-color-primary);\r
  --comp-field-placeholder: var(--sys-color-subtle-foreground);\r
  --comp-field-shadow: 0 0 #0000;\r
  --comp-field-focus-ring-width: 4px;\r
  --comp-field-focus-ring-color: var(--sys-color-primary-soft);\r
  --comp-field-invalid-ring-color: var(--sys-color-destructive-soft);\r
\r
  --comp-textarea-py: 0.75rem;\r
  --comp-textarea-min-h: auto;\r
  --comp-textarea-radius: var(--comp-field-radius);\r
  --comp-textarea-leading: 1.625;\r
\r
  --comp-panel-radius: var(--sys-radius-panel);\r
  --comp-panel-padding: 1.25rem;\r
  --comp-card-gap: 1.25rem;\r
  --sys-color-media: var(--sys-color-card);\r
  --comp-card-media-bg: var(--sys-color-media);\r
  --comp-card-bg: var(--sys-color-card);\r
  --comp-card-fg: var(--sys-color-card-foreground);\r
  --comp-card-border: var(--sys-color-border);\r
  --comp-card-shadow: var(--sys-shadow-raised);\r
  --comp-card-header-gap: 0.375rem;\r
  --comp-card-title-font-size: 1.0625rem;\r
  --comp-card-title-leading: 1.4;\r
  --comp-card-title-weight: 600;\r
  --comp-card-title-tracking: normal;\r
\r
  --comp-dialog-scrim: color-mix(\r
    in oklch,\r
    var(--ref-ink-1000) 40%,\r
    transparent\r
  );\r
  --comp-dialog-fullscreen-bg: color-mix(in oklab, black 95%, transparent);\r
  --comp-dialog-bg: var(--sys-color-popover);\r
  --comp-dialog-fg: var(--sys-color-foreground);\r
  --comp-dialog-radius: var(--comp-panel-radius);\r
  --comp-dialog-padding: 1.5rem;\r
  --comp-dialog-duration: 200ms;\r
  --comp-dialog-title-font-size: 1.0625rem;\r
  --comp-dialog-title-leading: 1.4;\r
  --comp-dialog-title-weight: 600;\r
  /* 자간은 부모 값을 그대로 따른다(letter-spacing에만 쓴다). */\r
  --comp-dialog-title-tracking: inherit;\r
\r
  --comp-badge-radius: calc(infinity * 1px);\r
  --comp-badge-px: 0.625rem;\r
  --comp-badge-py: 0.25rem;\r
  --comp-badge-font-weight: 600;\r
  --comp-badge-primary-bg: var(--sys-color-primary-soft);\r
  --comp-badge-primary-bg-hover: var(--comp-badge-primary-bg);\r
  --comp-badge-primary-fg: var(--sys-color-primary-soft-foreground);\r
  --comp-badge-destructive-bg: var(--sys-color-destructive-soft);\r
  --comp-badge-destructive-bg-hover: var(--comp-badge-destructive-bg);\r
  --comp-badge-destructive-fg: var(--ref-coral-700);\r
\r
  --comp-tabs-radius: var(--comp-control-radius);\r
  --comp-tabs-gap: 0.25rem;\r
  --comp-tabs-trigger-fg: var(--sys-color-subtle-foreground);\r
  --comp-tabs-trigger-font-weight: 600;\r
  --comp-tabs-disabled-opacity: 0.45;\r
  --comp-tabs-indicator-radius: calc(var(--comp-control-radius) - 3px);\r
  --comp-tabs-indicator-bg: var(--sys-color-card);\r
  --comp-tabs-indicator-duration: 320ms;\r
  --comp-tabs-indicator-ease: cubic-bezier(0.25, 1, 0.5, 1);\r
  /* 선택 표시가 준비되기 전(하이드레이션 전) 선택된 탭이 직접 그리는 그림자. 표시 요소의 그림자와 같다. */\r
  --comp-tabs-selected-shadow:\r
    0 0 0 1px var(--sys-color-border), var(--sys-shadow-xs);\r
  --comp-tabs-content-duration: 200ms;\r
\r
  --comp-tooltip-bg: var(--sys-color-foreground);\r
  --comp-tooltip-fg: var(--sys-color-background);\r
  --comp-tooltip-radius: var(--sys-radius-sm);\r
\r
  --comp-toast-bg: var(--sys-color-popover);\r
  --comp-toast-fg: var(--sys-color-foreground);\r
  --comp-toast-border: var(--sys-color-border);\r
  --comp-toast-radius: var(--sys-radius-tile);\r
  /* richColors에서도 바탕과 테두리는 그대로 두고 글자색만 바꾼다. */\r
  --comp-toast-success-bg: var(--sys-color-popover);\r
  --comp-toast-success-fg: var(--ref-mint-700);\r
  --comp-toast-success-border: var(--sys-color-border);\r
  --comp-toast-error-bg: var(--sys-color-popover);\r
  --comp-toast-error-fg: var(--ref-coral-700);\r
  --comp-toast-error-border: var(--sys-color-border);\r
}\r
.dark {\r
  --comp-dialog-scrim: color-mix(\r
    in oklch,\r
    var(--ref-ink-1000) 72%,\r
    transparent\r
  );\r
  --comp-badge-destructive-fg: var(--ref-coral-400);\r
  --comp-toast-success-fg: var(--ref-mint-300);\r
  --comp-toast-error-fg: var(--ref-coral-400);\r
}\r
@media (prefers-reduced-motion: reduce) {\r
  :root,\r
  .dark {\r
    --comp-dialog-duration: 0ms;\r
    --comp-tabs-indicator-duration: 0ms;\r
    --comp-tabs-content-duration: 0ms;\r
  }\r
}\r
@media (min-width: 40rem) {\r
  :root,\r
  .dark {\r
    --comp-panel-padding: 1.5rem;\r
  }\r
}\r
`})))()}var E;function D(){return(D=e((()=>{E=`/* JukeRoom 테마 · nemo-ui에서 관리합니다. 앱에서 직접 고치지 말고 원본을 바꾼 뒤 동기화하세요.\r
 *\r
 * 음악 플레이어처럼 면은 조용하게 두고 오렌지 한 색으로 재생·선택·주요 동작을 가리킨다.\r
 * 라이트는 따뜻한 오프화이트, 다크는 짙은 차콜. 그라데이션·유리 효과·색 그림자는 쓰지 않는다.\r
 *\r
 * 1. 원시   --ref-*   값 자체. 컴포넌트에서 직접 쓰지 않는다.\r
 * 2. 의미   --sys-*   역할 이름. 라이트·다크는 이 계층에서만 갈린다.\r
 * 3. 컴포넌트 --comp-* Button·Input·Textarea·Card·Dialog·Badge·Tabs·Toast 규격. 세 서비스가 같은 이름을 쓴다.\r
 * 4. 호환   --primary 등 shadcn 이름. 앱의 기존 Tailwind 매핑과 컴포넌트를 위해서만 둔다.\r
 *\r
 * 다른 토큰을 참조하는 값은 \`:root, .dark\`에 둔다. 일부 영역에만 \`.dark\`를 붙여도\r
 * 그 안에서 다크 값으로 다시 계산된다. */\r
\r
/* ─── 1. 원시 ─────────────────────────────────────────────────────────── */\r
:root {\r
  --ref-white: oklch(1 0 0);\r
  /* Paper · 따뜻한 뉴트럴 (hue 75) */\r
  --ref-paper-0: oklch(0.997 0.002 80);\r
  --ref-paper-50: oklch(0.982 0.005 80);\r
  --ref-paper-100: oklch(0.955 0.007 75);\r
  --ref-paper-150: oklch(0.935 0.009 75);\r
  --ref-paper-200: oklch(0.9 0.011 75);\r
  --ref-paper-300: oklch(0.82 0.014 70);\r
  --ref-paper-500: oklch(0.6 0.014 65);\r
  --ref-paper-600: oklch(0.47 0.015 60);\r
  /* Charcoal · 다크 면과 글자 (hue 60) */\r
  --ref-charcoal-300: oklch(0.74 0.01 70);\r
  --ref-charcoal-500: oklch(0.58 0.01 65);\r
  --ref-charcoal-650: oklch(0.38 0.009 60);\r
  --ref-charcoal-700: oklch(0.32 0.009 60);\r
  --ref-charcoal-750: oklch(0.29 0.009 60);\r
  --ref-charcoal-800: oklch(0.26 0.008 60);\r
  --ref-charcoal-850: oklch(0.235 0.008 60);\r
  --ref-charcoal-900: oklch(0.205 0.007 60);\r
  --ref-charcoal-950: oklch(0.17 0.006 60);\r
  --ref-charcoal-ink: oklch(0.21 0.012 60);\r
  /* Orange · 레코드 라벨에서 가져온 강조색 */\r
  --ref-orange-50: oklch(0.94990 0.03046 57.92);\r
  --ref-orange-100: oklch(0.92468 0.04529 55.33);\r
  --ref-orange-200: oklch(0.83234 0.09680 40.37);\r
  --ref-orange-300: oklch(0.80296 0.11938 44.07);\r
  --ref-orange-400: oklch(0.74817 0.15857 41.49);\r
  --ref-orange-500: oklch(0.59177 0.19423 36.22);\r
  --ref-orange-600: oklch(0.54939 0.18621 35.51);\r
  --ref-orange-700: oklch(0.48678 0.16693 35.28);\r
  --ref-orange-800: oklch(0.46060 0.14320 37.28);\r
  /* Status */\r
  --ref-red-400: oklch(0.7 0.17 25);\r
  --ref-red-600: oklch(0.55 0.2 27);\r
  --ref-red-700: oklch(0.49 0.18 27);\r
  --ref-green-400: oklch(0.76 0.14 160);\r
  --ref-green-600: oklch(0.55 0.12 160);\r
  --ref-amber-400: oklch(0.82 0.14 80);\r
  --ref-amber-600: oklch(0.63 0.14 65);\r
  /* Shape · Type · Motion */\r
  --ref-font-size-12: 0.75rem;\r
  --ref-font-size-14: 0.875rem;\r
  --ref-font-size-16: 1rem;\r
  --ref-radius-4: 4px;\r
  --ref-radius-6: 6px;\r
  --ref-radius-10: 10px;\r
  --ref-radius-12: 12px;\r
  --ref-radius-16: 16px;\r
  --ref-radius-full: 9999px;\r
  --ref-duration-150: 150ms;\r
}\r
\r
/* ─── 2. 의미 · 라이트 ────────────────────────────────────────────────── */\r
:root {\r
  --sys-color-background: var(--ref-paper-50);\r
  --sys-color-foreground: var(--ref-charcoal-ink);\r
  --sys-color-card: var(--ref-paper-0);\r
  --sys-color-popover: var(--ref-paper-0);\r
  --sys-color-primary: var(--ref-orange-600);\r
  --sys-color-primary-foreground: var(--ref-paper-0);\r
  --sys-color-primary-hover: var(--ref-orange-700);\r
  --sys-color-primary-soft: var(--ref-orange-50);\r
  --sys-color-primary-soft-foreground: var(--ref-orange-800);\r
  --sys-color-primary-soft-hover: var(--ref-orange-100);\r
  --sys-color-secondary: var(--ref-paper-100);\r
  --sys-color-muted: var(--ref-paper-100);\r
  --sys-color-muted-foreground: var(--ref-paper-600);\r
  --sys-color-subtle-foreground: var(--ref-paper-500);\r
  --sys-color-accent: var(--ref-paper-150);\r
  --sys-color-border: var(--ref-paper-200);\r
  --sys-color-border-subtle: var(--ref-paper-150);\r
  --sys-color-border-strong: var(--ref-paper-300);\r
  --sys-color-ring: var(--ref-orange-500);\r
  --sys-color-destructive: var(--ref-red-600);\r
  --sys-color-destructive-foreground: var(--ref-paper-0);\r
  --sys-color-destructive-hover: var(--ref-red-700);\r
  --sys-color-success: var(--ref-green-600);\r
  --sys-color-warning: var(--ref-amber-600);\r
  /* 사진·앨범 아트 위의 글자. 사진은 테마와 상관없으므로 라이트·다크 모두 흰색이다. */\r
  --sys-color-on-media: var(--ref-white);\r
\r
  --sys-radius-xs: var(--ref-radius-4);\r
  --sys-radius-sm: var(--ref-radius-6);\r
  --sys-radius-control: var(--ref-radius-full);\r
  --sys-radius-tile: var(--ref-radius-10);\r
  --sys-radius-panel: var(--ref-radius-16);\r
\r
  --sys-text-caption: var(--ref-font-size-12);\r
  --sys-text-caption-leading: calc(1 / 0.75);\r
  --sys-text-label: var(--ref-font-size-14);\r
  --sys-text-label-leading: calc(1.25 / 0.875);\r
  --sys-text-body: var(--ref-font-size-16);\r
  --sys-text-body-leading: 1.5;\r
\r
  --sys-shadow-xs: 0 1px 2px 0\r
    color-mix(in oklch, var(--ref-charcoal-ink) 6%, transparent);\r
  --sys-shadow-raised:\r
    0 1px 2px color-mix(in oklch, var(--ref-charcoal-ink) 5%, transparent),\r
    0 2px 8px -2px color-mix(in oklch, var(--ref-charcoal-ink) 7%, transparent);\r
  --sys-shadow-overlay:\r
    0 4px 12px color-mix(in oklch, var(--ref-charcoal-ink) 8%, transparent),\r
    0 24px 48px -12px\r
      color-mix(in oklch, var(--ref-charcoal-ink) 22%, transparent);\r
  --sys-shadow-brand: 0 1px 2px 0\r
    color-mix(in oklch, var(--ref-orange-800) 18%, transparent);\r
\r
  --sys-motion-fast: var(--ref-duration-150);\r
}\r
\r
/* ─── 2. 의미 · 다크 ──────────────────────────────────────────────────── */\r
.dark {\r
  --sys-color-background: var(--ref-charcoal-950);\r
  --sys-color-foreground: var(--ref-paper-50);\r
  --sys-color-card: var(--ref-charcoal-900);\r
  --sys-color-popover: var(--ref-charcoal-850);\r
  --sys-color-primary: var(--ref-orange-400);\r
  --sys-color-primary-foreground: var(--ref-charcoal-950);\r
  --sys-color-primary-hover: var(--ref-orange-300);\r
  --sys-color-primary-soft: color-mix(\r
    in oklch,\r
    var(--ref-orange-400) 16%,\r
    transparent\r
  );\r
  --sys-color-primary-soft-foreground: var(--ref-orange-200);\r
  --sys-color-primary-soft-hover: color-mix(\r
    in oklch,\r
    var(--ref-orange-400) 24%,\r
    transparent\r
  );\r
  --sys-color-secondary: var(--ref-charcoal-800);\r
  --sys-color-muted: var(--ref-charcoal-800);\r
  --sys-color-muted-foreground: var(--ref-charcoal-300);\r
  --sys-color-subtle-foreground: var(--ref-charcoal-500);\r
  --sys-color-accent: var(--ref-charcoal-750);\r
  --sys-color-border: var(--ref-charcoal-700);\r
  --sys-color-border-subtle: var(--ref-charcoal-800);\r
  --sys-color-border-strong: var(--ref-charcoal-650);\r
  --sys-color-ring: var(--ref-orange-400);\r
  --sys-color-destructive: var(--ref-red-400);\r
  --sys-color-destructive-foreground: var(--ref-charcoal-950);\r
  --sys-color-destructive-hover: var(--ref-red-400);\r
  --sys-color-success: var(--ref-green-400);\r
  --sys-color-warning: var(--ref-amber-400);\r
\r
  --sys-shadow-xs: 0 1px 2px 0 color-mix(in oklch, black 30%, transparent);\r
  --sys-shadow-raised:\r
    inset 0 1px 0 color-mix(in oklch, var(--ref-paper-0) 4%, transparent),\r
    0 1px 2px color-mix(in oklch, black 40%, transparent);\r
  --sys-shadow-overlay:\r
    inset 0 1px 0 color-mix(in oklch, var(--ref-paper-0) 5%, transparent),\r
    0 24px 48px -12px color-mix(in oklch, black 60%, transparent);\r
  --sys-shadow-brand: 0 1px 2px 0 color-mix(in oklch, black 35%, transparent);\r
}\r
\r
:root,\r
.dark {\r
  --sys-color-card-foreground: var(--sys-color-foreground);\r
  --sys-color-popover-foreground: var(--sys-color-foreground);\r
  --sys-color-secondary-foreground: var(--sys-color-foreground);\r
  --sys-color-accent-foreground: var(--sys-color-foreground);\r
  --sys-color-input: var(--sys-color-border);\r
  --sys-color-destructive-soft: color-mix(\r
    in oklch,\r
    var(--sys-color-destructive) 16%,\r
    transparent\r
  );\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  :root {\r
    --sys-motion-fast: 0ms;\r
  }\r
}\r
\r
/* ─── 3. 컴포넌트 ─────────────────────────────────────────────────────── */\r
/* 높이와 크기 이름은 기존 JukeRoom과 같다(버튼 40px, 작은 버튼 36px, 입력 40px). */\r
:root,\r
.dark {\r
  --comp-control-h-xs: 1.5rem;\r
  --comp-control-h-sm: 2.25rem;\r
  --comp-control-h-md: 2.5rem;\r
  --comp-control-h-lg: 3rem;\r
  --comp-control-radius: var(--sys-radius-control);\r
  --comp-control-radius-xs: var(--sys-radius-control);\r
\r
  --comp-focus-ring-width: 2px;\r
  --comp-focus-ring-color: var(--sys-color-ring);\r
  --comp-focus-ring-offset: 2px;\r
  --comp-focus-ring-offset-color: var(--sys-color-background);\r
\r
  --comp-button-font-weight: 600;\r
  --comp-button-font-size-xs: var(--sys-text-caption);\r
  --comp-button-font-size-sm: var(--sys-text-label);\r
  --comp-button-font-size-md: var(--sys-text-label);\r
  --comp-button-font-size-lg: var(--sys-text-body);\r
  --comp-button-leading-xs: var(--sys-text-caption-leading);\r
  --comp-button-leading-sm: var(--sys-text-label-leading);\r
  --comp-button-leading-md: var(--sys-text-label-leading);\r
  --comp-button-leading-lg: var(--sys-text-body-leading);\r
  --comp-button-px-xs: 0.625rem;\r
  --comp-button-px-sm: 0.875rem;\r
  --comp-button-px-md: 1.125rem;\r
  --comp-button-px-lg: 1.5rem;\r
  --comp-button-py: 0px;\r
  --comp-button-icon-px-xs: 0.5rem;\r
  --comp-button-icon-px-sm: 0.75rem;\r
  --comp-button-icon-px-md: 0.875rem;\r
  --comp-button-icon-px-lg: 1.25rem;\r
  --comp-button-square-xs: var(--comp-control-h-xs);\r
  --comp-button-square-sm: var(--comp-control-h-sm);\r
  --comp-button-square-md: var(--comp-control-h-md);\r
  --comp-button-square-lg: var(--comp-control-h-lg);\r
  --comp-button-icon-size: 1rem;\r
  --comp-button-icon-size-xs: 0.75rem;\r
\r
  --comp-button-primary-bg: var(--sys-color-primary);\r
  --comp-button-primary-bg-hover: var(--sys-color-primary-hover);\r
  --comp-button-primary-fg: var(--sys-color-primary-foreground);\r
  --comp-button-reaction-fg: var(--sys-color-primary-soft-foreground);\r
  --comp-button-floating-bg: var(--sys-color-primary);\r
  --comp-button-floating-bg-hover: var(--sys-color-primary-hover);\r
  --comp-button-primary-shadow: var(--sys-shadow-brand);\r
  --comp-button-outline-bg: var(--sys-color-card);\r
  --comp-button-outline-bg-hover: var(--sys-color-accent);\r
  --comp-button-outline-fg: var(--sys-color-foreground);\r
  --comp-button-outline-fg-hover: var(--sys-color-foreground);\r
  --comp-button-outline-border: var(--sys-color-border);\r
  --comp-button-outline-border-hover: var(--sys-color-border-strong);\r
  --comp-button-outline-shadow: 0 0 #0000;\r
  --comp-button-ghost-fg: var(--sys-color-muted-foreground);\r
  --comp-button-ghost-bg-hover: var(--sys-color-accent);\r
  --comp-button-ghost-fg-hover: var(--sys-color-foreground);\r
  --comp-button-overlay-fg: color-mix(\r
    in oklab,\r
    var(--sys-color-on-media) 90%,\r
    transparent\r
  );\r
  --comp-button-overlay-fg-hover: var(--sys-color-on-media);\r
  --comp-button-overlay-bg-hover: color-mix(\r
    in oklab,\r
    var(--sys-color-on-media) 10%,\r
    transparent\r
  );\r
\r
  --comp-field-h: var(--comp-control-h-md);\r
  --comp-field-px: 0.875rem;\r
  --comp-field-radius: var(--comp-control-radius);\r
  --comp-field-font-size: var(--sys-text-body);\r
  --comp-field-leading: var(--sys-text-body-leading);\r
  --comp-field-bg: var(--sys-color-card);\r
  --comp-field-bg-focus: var(--sys-color-card);\r
  --comp-field-border: var(--sys-color-input);\r
  --comp-field-border-hover: var(--sys-color-border-strong);\r
  --comp-field-border-focus: var(--sys-color-primary);\r
  --comp-field-placeholder: var(--sys-color-muted-foreground);\r
  --comp-field-shadow: 0 0 #0000;\r
  --comp-field-focus-ring-width: 3px;\r
  --comp-field-focus-ring-color: var(--sys-color-primary-soft-hover);\r
  --comp-field-invalid-ring-color: var(--sys-color-destructive-soft);\r
\r
  --comp-textarea-py: 0.625rem;\r
  --comp-textarea-min-h: 5rem;\r
  --comp-textarea-radius: var(--ref-radius-12);\r
  --comp-textarea-leading: var(--comp-field-leading);\r
\r
  --comp-panel-radius: var(--sys-radius-panel);\r
  --comp-panel-padding: 1.25rem;\r
  --comp-card-gap: 1.25rem;\r
  --sys-color-media: var(--sys-color-card);\r
  --comp-card-media-bg: var(--sys-color-media);\r
  --comp-card-bg: var(--sys-color-card);\r
  --comp-card-fg: var(--sys-color-card-foreground);\r
  --comp-card-border: var(--sys-color-border-subtle);\r
  --comp-card-shadow: var(--sys-shadow-raised);\r
  --comp-card-header-gap: 0.375rem;\r
  --comp-card-title-font-size: 1.0625rem;\r
  --comp-card-title-leading: 1.35;\r
  --comp-card-title-weight: 650;\r
  --comp-card-title-tracking: -0.01em;\r
\r
  --comp-dialog-scrim: color-mix(\r
    in oklch,\r
    var(--ref-charcoal-ink) 45%,\r
    transparent\r
  );\r
  --comp-dialog-fullscreen-bg: color-mix(in oklab, black 95%, transparent);\r
  --comp-dialog-bg: var(--sys-color-popover);\r
  --comp-dialog-fg: var(--sys-color-popover-foreground);\r
  --comp-dialog-radius: var(--sys-radius-panel);\r
  --comp-dialog-padding: 1.25rem;\r
  --comp-dialog-duration: 200ms;\r
  --comp-dialog-title-font-size: 1.125rem;\r
  --comp-dialog-title-leading: 1.375;\r
  --comp-dialog-title-weight: 700;\r
  --comp-dialog-title-tracking: -0.025em;\r
\r
  --comp-badge-radius: calc(infinity * 1px);\r
  --comp-badge-px: 0.5rem;\r
  --comp-badge-py: 0.125rem;\r
  --comp-badge-font-weight: 500;\r
  --comp-badge-primary-bg: var(--sys-color-primary);\r
  --comp-badge-primary-bg-hover: var(--sys-color-primary-hover);\r
  --comp-badge-primary-fg: var(--sys-color-primary-foreground);\r
  --comp-badge-destructive-bg: var(--sys-color-destructive);\r
  --comp-badge-destructive-bg-hover: var(--sys-color-destructive-hover);\r
  --comp-badge-destructive-fg: var(--sys-color-destructive-foreground);\r
\r
  --comp-tabs-radius: calc(infinity * 1px);\r
  --comp-tabs-gap: 0rem;\r
  --comp-tabs-trigger-fg: var(--sys-color-muted-foreground);\r
  --comp-tabs-trigger-font-weight: 600;\r
  --comp-tabs-disabled-opacity: 0.5;\r
  --comp-tabs-indicator-radius: calc(infinity * 1px);\r
  --comp-tabs-indicator-bg: var(--sys-color-card);\r
  --comp-tabs-indicator-duration: 300ms;\r
  --comp-tabs-indicator-ease: cubic-bezier(0.32, 0.72, 0, 1);\r
  /* 선택 표시가 준비되기 전(하이드레이션 전) 선택된 탭이 직접 그리는 그림자. 표시 요소의 그림자와 같다. */\r
  --comp-tabs-selected-shadow: var(--sys-shadow-xs);\r
  --comp-tabs-content-duration: 0ms;\r
\r
  --comp-tooltip-bg: var(--sys-color-foreground);\r
  --comp-tooltip-fg: var(--sys-color-background);\r
  --comp-tooltip-radius: var(--sys-radius-sm);\r
\r
  --comp-toast-bg: var(--sys-color-popover);\r
  --comp-toast-fg: var(--sys-color-foreground);\r
  --comp-toast-border: var(--sys-color-border);\r
  --comp-toast-radius: var(--sys-radius-tile);\r
  /* richColors의 성공·오류 색. Sonner 기본값이다. */\r
  --comp-toast-success-bg: hsl(143 85% 96%);\r
  --comp-toast-success-fg: hsl(140 100% 27%);\r
  --comp-toast-success-border: hsl(145 92% 87%);\r
  --comp-toast-error-bg: hsl(359 100% 97%);\r
  --comp-toast-error-fg: hsl(360 100% 45%);\r
  --comp-toast-error-border: hsl(359 100% 94%);\r
}\r
@media (min-width: 40rem) {\r
  :root,\r
  .dark {\r
    --comp-dialog-padding: 1.5rem;\r
  }\r
}\r
.dark {\r
  --comp-field-bg: var(--sys-color-muted);\r
  --comp-field-bg-focus: var(--sys-color-muted);\r
  --comp-dialog-scrim: color-mix(in oklch, black 62%, transparent);\r
  --comp-tabs-indicator-bg: var(--sys-color-accent);\r
  --comp-toast-success-bg: hsl(150 100% 6%);\r
  --comp-toast-success-fg: hsl(150 86% 65%);\r
  --comp-toast-success-border: hsl(147 100% 12%);\r
  --comp-toast-error-bg: hsl(358 76% 10%);\r
  --comp-toast-error-fg: hsl(358 100% 81%);\r
  --comp-toast-error-border: hsl(357 89% 16%);\r
}\r
@media (min-width: 48rem) {\r
  :root,\r
  .dark {\r
    --comp-field-font-size: var(--sys-text-label);\r
    --comp-field-leading: var(--sys-text-label-leading);\r
  }\r
}\r
\r
/* ─── 4. 호환 ─────────────────────────────────────────────────────────── */\r
/* 앱 globals.css의 Tailwind 매핑과 shadcn 컴포넌트가 쓰는 이름. 값은 위 계층에서만 관리한다. */\r
:root,\r
.dark {\r
  --background: var(--sys-color-background);\r
  --foreground: var(--sys-color-foreground);\r
  --card: var(--sys-color-card);\r
  --card-foreground: var(--sys-color-card-foreground);\r
  --popover: var(--sys-color-popover);\r
  --popover-foreground: var(--sys-color-popover-foreground);\r
  --primary: var(--sys-color-primary);\r
  --primary-foreground: var(--sys-color-primary-foreground);\r
  --secondary: var(--sys-color-secondary);\r
  --secondary-foreground: var(--sys-color-secondary-foreground);\r
  --muted: var(--sys-color-muted);\r
  --muted-foreground: var(--sys-color-muted-foreground);\r
  --accent: var(--sys-color-accent);\r
  --accent-foreground: var(--sys-color-accent-foreground);\r
  --destructive: var(--sys-color-destructive);\r
  --border: var(--sys-color-border);\r
  --input: var(--sys-color-input);\r
  --ring: var(--sys-color-ring);\r
}\r
:root {\r
  --radius: var(--sys-radius-tile);\r
}\r
`})))()}var O;function k(){return(k=e((()=>{O=`/* 네모 노트 테마 · nemo-ui에서 관리합니다. 앱에서 직접 고치지 말고 원본을 바꾼 뒤 동기화하세요.\r
 *\r
 * 종이 같은 면에 잉크 블루 한 색으로 선택·링크·주요 동작을 가리킨다. 색 말고는 JukeRoom과 같은 규격이다.\r
 * 라이트는 따뜻한 오프화이트, 다크는 짙은 차콜. 그라데이션·유리 효과·색 그림자는 쓰지 않는다.\r
 *\r
 * 1. 원시   --ref-*   값 자체. 컴포넌트에서 직접 쓰지 않는다.\r
 * 2. 의미   --sys-*   역할 이름. 라이트·다크는 이 계층에서만 갈린다.\r
 * 3. 컴포넌트 --comp-* Button·Input·Textarea·Card·Dialog·Badge·Tabs·Toast 규격. 세 서비스가 같은 이름을 쓴다.\r
 * 4. 호환   --primary 등 shadcn 이름. 앱의 기존 Tailwind 매핑과 컴포넌트를 위해서만 둔다.\r
 *\r
 * 다른 토큰을 참조하는 값은 \`:root, .dark\`에 둔다. 일부 영역에만 \`.dark\`를 붙여도\r
 * 그 안에서 다크 값으로 다시 계산된다. */\r
\r
/* ─── 1. 원시 ─────────────────────────────────────────────────────────── */\r
:root {\r
  --ref-white: oklch(1 0 0);\r
  /* Paper · 따뜻한 뉴트럴 (hue 75) */\r
  --ref-paper-0: oklch(0.997 0.002 80);\r
  --ref-paper-50: oklch(0.982 0.005 80);\r
  --ref-paper-100: oklch(0.955 0.007 75);\r
  --ref-paper-150: oklch(0.935 0.009 75);\r
  --ref-paper-200: oklch(0.9 0.011 75);\r
  --ref-paper-300: oklch(0.82 0.014 70);\r
  --ref-paper-500: oklch(0.6 0.014 65);\r
  --ref-paper-600: oklch(0.47 0.015 60);\r
  /* Charcoal · 다크 면과 글자 (hue 60) */\r
  --ref-charcoal-300: oklch(0.74 0.01 70);\r
  --ref-charcoal-500: oklch(0.58 0.01 65);\r
  --ref-charcoal-650: oklch(0.38 0.009 60);\r
  --ref-charcoal-700: oklch(0.32 0.009 60);\r
  --ref-charcoal-750: oklch(0.29 0.009 60);\r
  --ref-charcoal-800: oklch(0.26 0.008 60);\r
  --ref-charcoal-850: oklch(0.235 0.008 60);\r
  --ref-charcoal-900: oklch(0.205 0.007 60);\r
  --ref-charcoal-950: oklch(0.17 0.006 60);\r
  --ref-charcoal-ink: oklch(0.21 0.012 60);\r
  /* Ink · 만년필 잉크에서 가져온 강조색 */\r
  --ref-ink-50: oklch(0.945 0.022 262);\r
  --ref-ink-100: oklch(0.915 0.035 262);\r
  --ref-ink-200: oklch(0.85 0.07 260);\r
  --ref-ink-300: oklch(0.82 0.085 260);\r
  --ref-ink-400: oklch(0.75 0.11 260);\r
  --ref-ink-500: oklch(0.53 0.15 262);\r
  --ref-ink-600: oklch(0.46 0.14 262);\r
  --ref-ink-700: oklch(0.4 0.13 262);\r
  --ref-ink-800: oklch(0.38 0.12 262);\r
  /* Status */\r
  --ref-red-400: oklch(0.7 0.17 25);\r
  --ref-red-600: oklch(0.55 0.2 27);\r
  --ref-red-700: oklch(0.49 0.18 27);\r
  --ref-green-400: oklch(0.76 0.14 160);\r
  --ref-green-600: oklch(0.55 0.12 160);\r
  --ref-amber-400: oklch(0.82 0.14 80);\r
  --ref-amber-600: oklch(0.63 0.14 65);\r
  /* Shape · Type · Motion */\r
  --ref-font-size-12: 0.75rem;\r
  --ref-font-size-14: 0.875rem;\r
  --ref-font-size-16: 1rem;\r
  --ref-radius-4: 4px;\r
  --ref-radius-6: 6px;\r
  --ref-radius-10: 10px;\r
  --ref-radius-12: 12px;\r
  --ref-radius-16: 16px;\r
  --ref-radius-full: 9999px;\r
  --ref-duration-150: 150ms;\r
}\r
\r
/* ─── 2. 의미 · 라이트 ────────────────────────────────────────────────── */\r
:root {\r
  --sys-color-background: var(--ref-paper-50);\r
  --sys-color-foreground: var(--ref-charcoal-ink);\r
  --sys-color-card: var(--ref-paper-0);\r
  --sys-color-popover: var(--ref-paper-0);\r
  --sys-color-primary: var(--ref-ink-600);\r
  --sys-color-primary-foreground: var(--ref-paper-0);\r
  --sys-color-primary-hover: var(--ref-ink-700);\r
  --sys-color-primary-soft: var(--ref-ink-50);\r
  --sys-color-primary-soft-foreground: var(--ref-ink-800);\r
  --sys-color-primary-soft-hover: var(--ref-ink-100);\r
  --sys-color-secondary: var(--ref-paper-100);\r
  --sys-color-muted: var(--ref-paper-100);\r
  --sys-color-muted-foreground: var(--ref-paper-600);\r
  --sys-color-subtle-foreground: var(--ref-paper-500);\r
  --sys-color-accent: var(--ref-paper-150);\r
  --sys-color-border: var(--ref-paper-200);\r
  --sys-color-border-subtle: var(--ref-paper-150);\r
  --sys-color-border-strong: var(--ref-paper-300);\r
  --sys-color-ring: var(--ref-ink-500);\r
  --sys-color-destructive: var(--ref-red-600);\r
  --sys-color-destructive-foreground: var(--ref-paper-0);\r
  --sys-color-destructive-hover: var(--ref-red-700);\r
  --sys-color-success: var(--ref-green-600);\r
  --sys-color-warning: var(--ref-amber-600);\r
  /* 사진·앨범 아트 위의 글자. 사진은 테마와 상관없으므로 라이트·다크 모두 흰색이다. */\r
  --sys-color-on-media: var(--ref-white);\r
\r
  --sys-radius-xs: var(--ref-radius-4);\r
  --sys-radius-sm: var(--ref-radius-6);\r
  --sys-radius-control: var(--ref-radius-full);\r
  --sys-radius-tile: var(--ref-radius-10);\r
  --sys-radius-panel: var(--ref-radius-16);\r
\r
  --sys-text-caption: var(--ref-font-size-12);\r
  --sys-text-caption-leading: calc(1 / 0.75);\r
  --sys-text-label: var(--ref-font-size-14);\r
  --sys-text-label-leading: calc(1.25 / 0.875);\r
  --sys-text-body: var(--ref-font-size-16);\r
  --sys-text-body-leading: 1.5;\r
\r
  --sys-shadow-xs: 0 1px 2px 0\r
    color-mix(in oklch, var(--ref-charcoal-ink) 6%, transparent);\r
  --sys-shadow-raised:\r
    0 1px 2px color-mix(in oklch, var(--ref-charcoal-ink) 5%, transparent),\r
    0 2px 8px -2px color-mix(in oklch, var(--ref-charcoal-ink) 7%, transparent);\r
  --sys-shadow-overlay:\r
    0 4px 12px color-mix(in oklch, var(--ref-charcoal-ink) 8%, transparent),\r
    0 24px 48px -12px\r
      color-mix(in oklch, var(--ref-charcoal-ink) 22%, transparent);\r
  --sys-shadow-brand: 0 1px 2px 0\r
    color-mix(in oklch, var(--ref-ink-800) 18%, transparent);\r
\r
  --sys-motion-fast: var(--ref-duration-150);\r
}\r
\r
/* ─── 2. 의미 · 다크 ──────────────────────────────────────────────────── */\r
.dark {\r
  --sys-color-background: var(--ref-charcoal-950);\r
  --sys-color-foreground: var(--ref-paper-50);\r
  --sys-color-card: var(--ref-charcoal-900);\r
  --sys-color-popover: var(--ref-charcoal-850);\r
  --sys-color-primary: var(--ref-ink-400);\r
  --sys-color-primary-foreground: var(--ref-charcoal-950);\r
  --sys-color-primary-hover: var(--ref-ink-300);\r
  --sys-color-primary-soft: color-mix(\r
    in oklch,\r
    var(--ref-ink-400) 16%,\r
    transparent\r
  );\r
  --sys-color-primary-soft-foreground: var(--ref-ink-200);\r
  --sys-color-primary-soft-hover: color-mix(\r
    in oklch,\r
    var(--ref-ink-400) 24%,\r
    transparent\r
  );\r
  --sys-color-secondary: var(--ref-charcoal-800);\r
  --sys-color-muted: var(--ref-charcoal-800);\r
  --sys-color-muted-foreground: var(--ref-charcoal-300);\r
  --sys-color-subtle-foreground: var(--ref-charcoal-500);\r
  --sys-color-accent: var(--ref-charcoal-750);\r
  --sys-color-border: var(--ref-charcoal-700);\r
  --sys-color-border-subtle: var(--ref-charcoal-800);\r
  --sys-color-border-strong: var(--ref-charcoal-650);\r
  --sys-color-ring: var(--ref-ink-400);\r
  --sys-color-destructive: var(--ref-red-400);\r
  --sys-color-destructive-foreground: var(--ref-charcoal-950);\r
  --sys-color-destructive-hover: var(--ref-red-400);\r
  --sys-color-success: var(--ref-green-400);\r
  --sys-color-warning: var(--ref-amber-400);\r
\r
  --sys-shadow-xs: 0 1px 2px 0 color-mix(in oklch, black 30%, transparent);\r
  --sys-shadow-raised:\r
    inset 0 1px 0 color-mix(in oklch, var(--ref-paper-0) 4%, transparent),\r
    0 1px 2px color-mix(in oklch, black 40%, transparent);\r
  --sys-shadow-overlay:\r
    inset 0 1px 0 color-mix(in oklch, var(--ref-paper-0) 5%, transparent),\r
    0 24px 48px -12px color-mix(in oklch, black 60%, transparent);\r
  --sys-shadow-brand: 0 1px 2px 0 color-mix(in oklch, black 35%, transparent);\r
}\r
\r
:root,\r
.dark {\r
  --sys-color-card-foreground: var(--sys-color-foreground);\r
  --sys-color-popover-foreground: var(--sys-color-foreground);\r
  --sys-color-secondary-foreground: var(--sys-color-foreground);\r
  --sys-color-accent-foreground: var(--sys-color-foreground);\r
  --sys-color-input: var(--sys-color-border);\r
  --sys-color-destructive-soft: color-mix(\r
    in oklch,\r
    var(--sys-color-destructive) 16%,\r
    transparent\r
  );\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  :root {\r
    --sys-motion-fast: 0ms;\r
  }\r
}\r
\r
/* ─── 3. 컴포넌트 ─────────────────────────────────────────────────────── */\r
/* 높이와 크기 이름은 JukeRoom과 같다(버튼 40px, 작은 버튼 36px, 입력 40px). */\r
:root,\r
.dark {\r
  --comp-control-h-xs: 1.5rem;\r
  --comp-control-h-sm: 2.25rem;\r
  --comp-control-h-md: 2.5rem;\r
  --comp-control-h-lg: 3rem;\r
  --comp-control-radius: var(--sys-radius-control);\r
  --comp-control-radius-xs: var(--sys-radius-control);\r
\r
  --comp-focus-ring-width: 2px;\r
  --comp-focus-ring-color: var(--sys-color-ring);\r
  --comp-focus-ring-offset: 2px;\r
  --comp-focus-ring-offset-color: var(--sys-color-background);\r
\r
  --comp-button-font-weight: 600;\r
  --comp-button-font-size-xs: var(--sys-text-caption);\r
  --comp-button-font-size-sm: var(--sys-text-label);\r
  --comp-button-font-size-md: var(--sys-text-label);\r
  --comp-button-font-size-lg: var(--sys-text-body);\r
  --comp-button-leading-xs: var(--sys-text-caption-leading);\r
  --comp-button-leading-sm: var(--sys-text-label-leading);\r
  --comp-button-leading-md: var(--sys-text-label-leading);\r
  --comp-button-leading-lg: var(--sys-text-body-leading);\r
  --comp-button-px-xs: 0.625rem;\r
  --comp-button-px-sm: 0.875rem;\r
  --comp-button-px-md: 1.125rem;\r
  --comp-button-px-lg: 1.5rem;\r
  --comp-button-py: 0px;\r
  --comp-button-icon-px-xs: 0.5rem;\r
  --comp-button-icon-px-sm: 0.75rem;\r
  --comp-button-icon-px-md: 0.875rem;\r
  --comp-button-icon-px-lg: 1.25rem;\r
  --comp-button-square-xs: var(--comp-control-h-xs);\r
  --comp-button-square-sm: var(--comp-control-h-sm);\r
  --comp-button-square-md: var(--comp-control-h-md);\r
  --comp-button-square-lg: var(--comp-control-h-lg);\r
  --comp-button-icon-size: 1rem;\r
  --comp-button-icon-size-xs: 0.75rem;\r
\r
  --comp-button-primary-bg: var(--sys-color-primary);\r
  --comp-button-primary-bg-hover: var(--sys-color-primary-hover);\r
  --comp-button-primary-fg: var(--sys-color-primary-foreground);\r
  --comp-button-reaction-fg: var(--sys-color-primary-soft-foreground);\r
  --comp-button-floating-bg: var(--sys-color-primary);\r
  --comp-button-floating-bg-hover: var(--sys-color-primary-hover);\r
  --comp-button-primary-shadow: var(--sys-shadow-brand);\r
  --comp-button-outline-bg: var(--sys-color-card);\r
  --comp-button-outline-bg-hover: var(--sys-color-accent);\r
  --comp-button-outline-fg: var(--sys-color-foreground);\r
  --comp-button-outline-fg-hover: var(--sys-color-foreground);\r
  --comp-button-outline-border: var(--sys-color-border);\r
  --comp-button-outline-border-hover: var(--sys-color-border-strong);\r
  --comp-button-outline-shadow: 0 0 #0000;\r
  --comp-button-ghost-fg: var(--sys-color-muted-foreground);\r
  --comp-button-ghost-bg-hover: var(--sys-color-accent);\r
  --comp-button-ghost-fg-hover: var(--sys-color-foreground);\r
  --comp-button-overlay-fg: color-mix(\r
    in oklab,\r
    var(--sys-color-on-media) 90%,\r
    transparent\r
  );\r
  --comp-button-overlay-fg-hover: var(--sys-color-on-media);\r
  --comp-button-overlay-bg-hover: color-mix(\r
    in oklab,\r
    var(--sys-color-on-media) 10%,\r
    transparent\r
  );\r
\r
  --comp-field-h: var(--comp-control-h-md);\r
  --comp-field-px: 0.875rem;\r
  --comp-field-radius: var(--comp-control-radius);\r
  --comp-field-font-size: var(--sys-text-body);\r
  --comp-field-leading: var(--sys-text-body-leading);\r
  --comp-field-bg: var(--sys-color-card);\r
  --comp-field-bg-focus: var(--sys-color-card);\r
  --comp-field-border: var(--sys-color-input);\r
  --comp-field-border-hover: var(--sys-color-border-strong);\r
  --comp-field-border-focus: var(--sys-color-primary);\r
  --comp-field-placeholder: var(--sys-color-muted-foreground);\r
  --comp-field-shadow: 0 0 #0000;\r
  --comp-field-focus-ring-width: 3px;\r
  --comp-field-focus-ring-color: var(--sys-color-primary-soft-hover);\r
  --comp-field-invalid-ring-color: var(--sys-color-destructive-soft);\r
\r
  --comp-textarea-py: 0.625rem;\r
  --comp-textarea-min-h: 5rem;\r
  --comp-textarea-radius: var(--ref-radius-12);\r
  --comp-textarea-leading: var(--comp-field-leading);\r
\r
  --comp-panel-radius: var(--sys-radius-panel);\r
  --comp-panel-padding: 1.25rem;\r
  --comp-card-gap: 1.25rem;\r
  --sys-color-media: var(--sys-color-card);\r
  --comp-card-media-bg: var(--sys-color-media);\r
  --comp-card-bg: var(--sys-color-card);\r
  --comp-card-fg: var(--sys-color-card-foreground);\r
  --comp-card-border: var(--sys-color-border-subtle);\r
  --comp-card-shadow: var(--sys-shadow-raised);\r
  --comp-card-header-gap: 0.375rem;\r
  --comp-card-title-font-size: 1.0625rem;\r
  --comp-card-title-leading: 1.35;\r
  --comp-card-title-weight: 650;\r
  --comp-card-title-tracking: -0.01em;\r
\r
  --comp-dialog-scrim: color-mix(\r
    in oklch,\r
    var(--ref-charcoal-ink) 45%,\r
    transparent\r
  );\r
  --comp-dialog-fullscreen-bg: color-mix(in oklab, black 95%, transparent);\r
  --comp-dialog-bg: var(--sys-color-popover);\r
  --comp-dialog-fg: var(--sys-color-popover-foreground);\r
  --comp-dialog-radius: var(--sys-radius-panel);\r
  --comp-dialog-padding: 1.25rem;\r
  --comp-dialog-duration: 200ms;\r
  --comp-dialog-title-font-size: 1.125rem;\r
  --comp-dialog-title-leading: 1.375;\r
  --comp-dialog-title-weight: 700;\r
  --comp-dialog-title-tracking: -0.025em;\r
\r
  --comp-badge-radius: calc(infinity * 1px);\r
  --comp-badge-px: 0.5rem;\r
  --comp-badge-py: 0.125rem;\r
  --comp-badge-font-weight: 500;\r
  --comp-badge-primary-bg: var(--sys-color-primary);\r
  --comp-badge-primary-bg-hover: var(--sys-color-primary-hover);\r
  --comp-badge-primary-fg: var(--sys-color-primary-foreground);\r
  --comp-badge-destructive-bg: var(--sys-color-destructive);\r
  --comp-badge-destructive-bg-hover: var(--sys-color-destructive-hover);\r
  --comp-badge-destructive-fg: var(--sys-color-destructive-foreground);\r
\r
  --comp-tabs-radius: calc(infinity * 1px);\r
  --comp-tabs-gap: 0rem;\r
  --comp-tabs-trigger-fg: var(--sys-color-muted-foreground);\r
  --comp-tabs-trigger-font-weight: 600;\r
  --comp-tabs-disabled-opacity: 0.5;\r
  --comp-tabs-indicator-radius: calc(infinity * 1px);\r
  --comp-tabs-indicator-bg: var(--sys-color-card);\r
  --comp-tabs-indicator-duration: 300ms;\r
  --comp-tabs-indicator-ease: cubic-bezier(0.32, 0.72, 0, 1);\r
  /* 선택 표시가 준비되기 전(하이드레이션 전) 선택된 탭이 직접 그리는 그림자. 표시 요소의 그림자와 같다. */\r
  --comp-tabs-selected-shadow: var(--sys-shadow-xs);\r
  --comp-tabs-content-duration: 0ms;\r
\r
  --comp-tooltip-bg: var(--sys-color-foreground);\r
  --comp-tooltip-fg: var(--sys-color-background);\r
  --comp-tooltip-radius: var(--sys-radius-sm);\r
\r
  --comp-toast-bg: var(--sys-color-popover);\r
  --comp-toast-fg: var(--sys-color-foreground);\r
  --comp-toast-border: var(--sys-color-border);\r
  --comp-toast-radius: var(--sys-radius-tile);\r
  /* richColors의 성공·오류 색. Sonner 기본값이다. */\r
  --comp-toast-success-bg: hsl(143 85% 96%);\r
  --comp-toast-success-fg: hsl(140 100% 27%);\r
  --comp-toast-success-border: hsl(145 92% 87%);\r
  --comp-toast-error-bg: hsl(359 100% 97%);\r
  --comp-toast-error-fg: hsl(360 100% 45%);\r
  --comp-toast-error-border: hsl(359 100% 94%);\r
}\r
@media (min-width: 40rem) {\r
  :root,\r
  .dark {\r
    --comp-dialog-padding: 1.5rem;\r
  }\r
}\r
.dark {\r
  --comp-field-bg: var(--sys-color-muted);\r
  --comp-field-bg-focus: var(--sys-color-muted);\r
  --comp-dialog-scrim: color-mix(in oklch, black 62%, transparent);\r
  --comp-tabs-indicator-bg: var(--sys-color-accent);\r
  --comp-toast-success-bg: hsl(150 100% 6%);\r
  --comp-toast-success-fg: hsl(150 86% 65%);\r
  --comp-toast-success-border: hsl(147 100% 12%);\r
  --comp-toast-error-bg: hsl(358 76% 10%);\r
  --comp-toast-error-fg: hsl(358 100% 81%);\r
  --comp-toast-error-border: hsl(357 89% 16%);\r
}\r
@media (min-width: 48rem) {\r
  :root,\r
  .dark {\r
    --comp-field-font-size: var(--sys-text-label);\r
    --comp-field-leading: var(--sys-text-label-leading);\r
  }\r
}\r
\r
/* ─── 4. 호환 ─────────────────────────────────────────────────────────── */\r
/* 앱 globals.css의 Tailwind 매핑과 shadcn 컴포넌트가 쓰는 이름. 값은 위 계층에서만 관리한다. */\r
:root,\r
.dark {\r
  --background: var(--sys-color-background);\r
  --foreground: var(--sys-color-foreground);\r
  --card: var(--sys-color-card);\r
  --card-foreground: var(--sys-color-card-foreground);\r
  --popover: var(--sys-color-popover);\r
  --popover-foreground: var(--sys-color-popover-foreground);\r
  --primary: var(--sys-color-primary);\r
  --primary-foreground: var(--sys-color-primary-foreground);\r
  --secondary: var(--sys-color-secondary);\r
  --secondary-foreground: var(--sys-color-secondary-foreground);\r
  --muted: var(--sys-color-muted);\r
  --muted-foreground: var(--sys-color-muted-foreground);\r
  --accent: var(--sys-color-accent);\r
  --accent-foreground: var(--sys-color-accent-foreground);\r
  --destructive: var(--sys-color-destructive);\r
  --border: var(--sys-color-border);\r
  --input: var(--sys-color-input);\r
  --ring: var(--sys-color-ring);\r
}\r
:root {\r
  --radius: var(--sys-radius-tile);\r
}\r
`})))()}function A(){return(0,W.jsxs)(`div`,{className:`fields`,children:[(0,W.jsxs)(`div`,{className:`row`,children:[(0,W.jsx)(a,{children:`저장`}),(0,W.jsx)(a,{variant:`outline`,children:`취소`}),(0,W.jsx)(a,{variant:`ghost`,children:`초기화`}),(0,W.jsx)(a,{disabled:!0,children:`비활성`})]}),(0,W.jsxs)(`div`,{className:`row`,children:[(0,W.jsx)(a,{size:`sm`,children:`작게`}),(0,W.jsx)(a,{children:`기본`}),(0,W.jsx)(a,{size:`lg`,children:`크게`})]})]})}function j(){let e=(0,U.useId)();return(0,W.jsxs)(`div`,{className:`fields`,children:[(0,W.jsxs)(`label`,{children:[`이름`,(0,W.jsx)(o,{placeholder:`이름을 입력하세요`})]}),(0,W.jsxs)(`div`,{children:[(0,W.jsxs)(`label`,{children:[`표시 이름`,(0,W.jsx)(o,{defaultValue:`가`,"aria-invalid":!0,"aria-describedby":e})]}),(0,W.jsx)(`small`,{id:e,role:`alert`,children:`두 글자 이상 입력하세요.`})]}),(0,W.jsxs)(`label`,{children:[`그룹`,(0,W.jsx)(o,{disabled:!0,defaultValue:`기본 그룹`})]})]})}function M(){return(0,W.jsxs)(d,{children:[(0,W.jsx)(`h2`,{children:`기본 정보`}),(0,W.jsx)(j,{}),(0,W.jsx)(A,{})]})}function N(e,t){return RegExp(`(?:^|[;{\\s])`+t+`:\\s*([^;]+);`).exec(G[e])?.[1].replace(/\s+/g,` `).trim()??``}function P(e){let t=(0,U.useContext)(i),n=(0,U.useRef)(null),[r,a]=(0,U.useState)({}),o=e.join();return(0,U.useLayoutEffect)(()=>{let t=document.documentElement;function r(){if(!n.current)return;let t=getComputedStyle(n.current);a(Object.fromEntries(e.map(e=>[e,t.getPropertyValue(e).trim()])))}let i=new MutationObserver(()=>requestAnimationFrame(r));i.observe(t,{attributes:!0}),i.observe(document.head,{childList:!0,subtree:!0,characterData:!0});let o=requestAnimationFrame(r);return()=>{i.disconnect(),cancelAnimationFrame(o)}},[t,o]),{root:n,values:r,theme:t}}function F({name:e,value:t}){return(0,W.jsxs)(`div`,{className:`sample`,children:[(0,W.jsx)(`span`,{className:`chip`,style:{background:t}}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`code`,{children:e}),(0,W.jsx)(`br`,{}),(0,W.jsx)(`small`,{children:t})]})]})}function I({compact:e=!1}){let t=e?Y.slice(0,7):Y,{root:n,values:r}=P(t);return(0,W.jsx)(`div`,{ref:n,className:`tokens`,children:t.map(e=>(0,W.jsx)(F,{name:e,value:r[e]},e))})}function L({caption:e,rows:t,values:n,theme:r}){return(0,W.jsxs)(`table`,{className:`token-table`,children:[(0,W.jsx)(`caption`,{children:e}),(0,W.jsx)(`thead`,{children:(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`th`,{scope:`col`,children:`이름`}),(0,W.jsx)(`th`,{scope:`col`,children:`원본 선언(첫 값)`}),(0,W.jsx)(`th`,{scope:`col`,children:`적용 값`})]})}),(0,W.jsx)(`tbody`,{children:t.map(e=>(0,W.jsxs)(`tr`,{children:[(0,W.jsx)(`th`,{scope:`row`,children:(0,W.jsx)(`code`,{children:e})}),(0,W.jsx)(`td`,{children:(0,W.jsx)(`small`,{children:N(r,e)})}),(0,W.jsxs)(`td`,{children:[/color/.test(e)&&(0,W.jsx)(`span`,{className:`dot`,style:{background:n[e]}}),(0,W.jsx)(`small`,{children:n[e]})]})]},e))})]})}function R(){let e=(0,U.useContext)(i),t=[...G[e].matchAll(/(--ref-[\w-]+):/g)].map(e=>e[1]),n=b.aliases[e],{root:r,values:a}=P([...t,...q.flatMap(e=>e.names),...J.flatMap(e=>e.names),...n]);return(0,W.jsxs)(`div`,{ref:r,className:`layers`,children:[(0,W.jsxs)(`section`,{"aria-labelledby":`layer-ref`,children:[(0,W.jsx)(`h2`,{id:`layer-ref`,children:`1. 원시 --ref-*`}),(0,W.jsx)(`p`,{children:`서비스마다 이름이 다릅니다. 컴포넌트에서 직접 쓰지 않고 의미 토큰이 가리킵니다.`}),(0,W.jsx)(`div`,{className:`tokens grid-tokens`,children:t.filter(e=>!/font|radius|duration|size/.test(e)).map(e=>(0,W.jsx)(F,{name:e,value:a[e]},e))})]}),(0,W.jsxs)(`section`,{"aria-labelledby":`layer-sys`,children:[(0,W.jsx)(`h2`,{id:`layer-sys`,children:`2. 의미 --sys-*`}),(0,W.jsx)(`p`,{children:`모든 서비스가 같은 이름을 씁니다. 라이트와 다크는 이 계층에서 갈립니다.`}),q.map(({group:t,names:n})=>(0,W.jsx)(L,{caption:t,rows:n,values:a,theme:e},t))]}),(0,W.jsxs)(`section`,{"aria-labelledby":`layer-comp`,children:[(0,W.jsx)(`h2`,{id:`layer-comp`,children:`3. 컴포넌트 --comp-*`}),(0,W.jsx)(`p`,{children:`Button, Input, Textarea, Card가 이 값만 읽어 크기와 모양을 정합니다.`}),J.map(({group:t,names:n})=>(0,W.jsx)(L,{caption:t,rows:n,values:a,theme:e},t))]}),(0,W.jsxs)(`section`,{"aria-labelledby":`layer-alias`,children:[(0,W.jsx)(`h2`,{id:`layer-alias`,children:`호환 별칭`}),(0,W.jsx)(`p`,{children:n.length?`앱의 기존 사용처를 위해 남긴 이름입니다. 새 코드는 --sys-*와 --comp-*를 씁니다.`:`이 서비스는 별칭 없이 --sys-*와 --comp-*를 직접 씁니다.`}),n.length>0&&(0,W.jsx)(L,{caption:`alias`,rows:n,values:a,theme:e})]})]})}function z(){return(0,W.jsxs)(`div`,{className:`matrix`,children:[X.map(e=>(0,W.jsxs)(`div`,{className:`row`,children:[(0,W.jsx)(`code`,{className:`label`,children:e}),Z.map(t=>(0,W.jsx)(a,{variant:e,size:t,children:t},t)),Q.map(t=>(0,W.jsx)(a,{variant:e,size:t,"aria-label":t,children:(0,W.jsx)(B,{})},t)),(0,W.jsx)(a,{variant:e,disabled:!0,children:`비활성`})]},e)),(0,W.jsxs)(`div`,{className:`row photo`,children:[(0,W.jsx)(`code`,{className:`label`,children:`overlay`}),(0,W.jsxs)(a,{variant:`overlay`,size:`sm`,children:[(0,W.jsx)(B,{}),` 좋아요`]}),(0,W.jsx)(a,{variant:`overlay`,size:`icon`,"aria-label":`공유`,children:(0,W.jsx)(B,{})})]})]})}function B(){return(0,W.jsx)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":!0,fill:`none`,stroke:`currentColor`,children:(0,W.jsx)(`path`,{d:`M8 3v10M3 8h10`,strokeWidth:`1.5`,strokeLinecap:`round`})})}function V(){let e=(0,U.useId)();return(0,W.jsxs)(`div`,{className:`fields`,children:[(0,W.jsx)(o,{"aria-label":`기본`,placeholder:`기본`}),(0,W.jsx)(o,{"aria-label":`값`,defaultValue:`입력한 값`}),(0,W.jsx)(o,{"aria-label":`오류`,defaultValue:`가`,"aria-invalid":!0,"aria-describedby":e}),(0,W.jsx)(`small`,{id:e,role:`alert`,children:`두 글자 이상 입력하세요.`}),(0,W.jsx)(o,{"aria-label":`비활성`,disabled:!0,defaultValue:`비활성`}),(0,W.jsx)(m,{"aria-label":`메모`,placeholder:`여러 줄 입력`}),(0,W.jsx)(m,{"aria-label":`오류 메모`,"aria-invalid":!0,defaultValue:`오류`})]})}function H({className:e}){return(0,W.jsxs)(d,{className:e,children:[(0,W.jsxs)(ee,{children:[(0,W.jsx)(c,{children:`재생 목록`}),(0,W.jsx)(s,{children:`카드 머리글, 동작, 본문, 바닥글`}),(0,W.jsx)(u,{children:(0,W.jsx)(a,{variant:`ghost`,size:`icon-sm`,"aria-label":`추가`,children:(0,W.jsx)(B,{})})})]}),(0,W.jsx)(l,{children:(0,W.jsx)(o,{"aria-label":`제목`,placeholder:`제목`})}),(0,W.jsxs)(p,{className:`gap-2`,children:[(0,W.jsx)(a,{size:`sm`,children:`저장`}),(0,W.jsx)(a,{size:`sm`,variant:`outline`,children:`취소`})]})]})}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{U=t(),n(),x(),C(),T(),D(),k(),f(),W=r(),G={imagen:S,nemodrop:w,jukeroom:E,nemonote:O},K=(e,t)=>Object.entries(t).map(([t,n])=>({group:t,names:n.map(n=>e+t+`-`+n)})),q=K(`--sys-`,b.sys),J=K(`--comp-`,b.comp),Y=[`--sys-color-background`,`--sys-color-card`,`--sys-color-foreground`,`--sys-color-muted-foreground`,`--sys-color-primary`,`--sys-color-primary-foreground`,`--sys-color-primary-soft`,`--sys-color-accent`,`--sys-color-border`,`--sys-color-ring`,`--sys-color-destructive`,`--sys-color-success`,`--sys-color-warning`],X=[`default`,`secondary`,`outline`,`ghost`,`muted`,`danger-ghost`,`reaction`,`solid`,`floating`,`glass`,`soft`,`destructive`,`link`],Z=[`xs`,`sm`,`default`,`lg`],Q=[`icon-xs`,`icon-sm`,`icon`,`icon-lg`],A.__docgenInfo={description:``,methods:[],displayName:`Buttons`},j.__docgenInfo={description:``,methods:[],displayName:`Fields`},M.__docgenInfo={description:``,methods:[],displayName:`ExampleCard`},I.__docgenInfo={description:``,methods:[],displayName:`Tokens`,props:{compact:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}},R.__docgenInfo={description:``,methods:[],displayName:`TokenLayers`},z.__docgenInfo={description:``,methods:[],displayName:`ButtonMatrix`},B.__docgenInfo={description:``,methods:[],displayName:`PlusIcon`},V.__docgenInfo={description:``,methods:[],displayName:`FieldMatrix`},H.__docgenInfo={description:``,methods:[],displayName:`CardAnatomy`,props:{className:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{w as _,V as a,R as c,P as d,k as f,T as g,E as h,M as i,I as l,D as m,A as n,j as o,O as p,H as r,B as s,z as t,$ as u,C as v,S as y};