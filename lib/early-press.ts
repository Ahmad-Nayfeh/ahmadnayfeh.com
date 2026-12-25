/**
 * Runs in the head, before anything else: the page is readable before its scripts have arrived, and a button pressed
 * in that time did nothing. The last press is remembered here. A press on a link needs no help and cancels it.
 */
export const rememberPress = `(function(){function on(e){var t=e.target,l=t.closest&&t.closest("label"),b=l?l.control:t.closest&&t.closest("button,input,a");if(!b)return;window.earlyPress.last=!b.form&&(b.tagName==="BUTTON"||b.type==="radio")?{control:b,state:b.ariaExpanded+"/"+b.ariaPressed,at:Date.now()}:null}window.earlyPress={last:null,stop:function(){removeEventListener("click",on,true)}};addEventListener("click",on,true)})()`

declare global {
  interface Window {
    earlyPress?: { last: { control: HTMLElement; state: string; at: number } | null; stop: () => void }
  }
}
