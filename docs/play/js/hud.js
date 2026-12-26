import{skin as a}from"./sheet.js?v=6c048e36";a(`
body #base{bottom:max(4px,calc(var(--sb) - 16px));width:min(420px,calc(100vw - 20px))}
body #hot{margin:0;padding:0;gap:4px;background:none;clip-path:none}
body #hot .slot{background:rgba(8,44,60,.5);box-shadow:inset 0 0 0 1px rgba(150,236,255,.22)}body #hot .slot.full{background:rgba(8,44,60,.72)}body #hot .slot.on{transform:translateY(-3px);background:linear-gradient(rgba(255,208,140,.92),rgba(255,169,63,.92))}body #hot .slot b{font-size:13px}
body #held{margin-bottom:5px;font-size:14px}
/* fingers and thumbs */
.touch #tb .tbn{background:rgba(6,40,54,.3);box-shadow:inset 0 0 0 1.5px rgba(190,242,255,.42);font-size:13.5px;text-shadow:0 1px 3px rgba(0,16,24,.95)}.touch #tb #bhit{box-shadow:inset 0 0 0 2px rgba(255,150,84,.85)}.touch #tb .tbn.on{background:rgba(255,178,92,.85);text-shadow:none}
.touch #bbag,.touch #bpause,.touch #bview{background:rgba(6,40,54,.5)!important;height:44px!important;font-size:13.5px!important}.touch #tb #bbag{box-shadow:inset 0 -2px 0 #ee7a3c}
.touch #stick{background:rgba(20,86,108,.16);box-shadow:inset 0 0 0 1.5px rgba(190,242,255,.34);opacity:.75}.touch #nub{background:rgba(255,206,160,.62)}.touch #stick.on #nub{background:rgba(255,190,130,.9)}
.touch #where{padding:0;background:none;box-shadow:none;clip-path:none;font-size:19px;opacity:.9}.touch #when,.touch #fps{padding:1px 0 0;font-size:12px;opacity:.85}.touch #where.new1{animation:none}
@media(orientation:landscape) and (max-height:520px){
body.touch #base{width:min(318px,41vw);bottom:max(3px,calc(var(--sb) - 17px))}body #hot .slot b{font-size:12px;right:4px}
#bhit{--z:72px;inset-inline-end:calc(var(--e) + 78px*var(--k));bottom:calc(var(--sb)*.5 + 30px)}#bjump{--z:62px;inset-inline-end:calc(var(--e) + 6px);bottom:calc(var(--sb)*.5 + 10px)}#buse{--z:62px;inset-inline-end:calc(var(--e) + 8px);bottom:calc(var(--sb)*.5 + 16px + 66px*var(--k))}#bhook{--z:52px;inset-inline-end:calc(var(--e) + 80px*var(--k));bottom:calc(var(--sb)*.5 + 36px + 76px*var(--k))}#bdown{--z:50px;inset-inline-end:calc(var(--e) + 156px*var(--k));bottom:calc(var(--sb)*.5 + 58px)}
#stick{width:100px;height:100px;margin:-50px;top:calc(100% - 78px - var(--sb)*.5);left:calc(74px + var(--sl))}#nub{width:42px;height:42px;margin:-21px}
#tl{top:calc(8px + var(--st));left:calc(12px + var(--sl))}}
`);
