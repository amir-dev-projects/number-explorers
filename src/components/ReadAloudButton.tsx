import {useEffect,useState} from 'react'

type Props={text:string;label?:string}
export function ReadAloudButton({text,label='Read aloud'}:Props){
 const [speaking,setSpeaking]=useState(false)
 const supported=typeof window!=='undefined'&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined'
 useEffect(()=>()=>{if(typeof window!=='undefined'&&'speechSynthesis' in window)window.speechSynthesis.cancel()},[])
 useEffect(()=>{if(typeof window!=='undefined'&&'speechSynthesis' in window){window.speechSynthesis.cancel();setSpeaking(false)}},[text])
 function read(){
  if(!supported)return
  if(speaking){window.speechSynthesis.cancel();setSpeaking(false);return}
  window.speechSynthesis.cancel()
  const utterance=new SpeechSynthesisUtterance(text)
  utterance.lang='en-CA'
  utterance.rate=0.88
  utterance.onend=()=>setSpeaking(false)
  utterance.onerror=()=>setSpeaking(false)
  window.speechSynthesis.speak(utterance)
  setSpeaking(true)
 }
 if(!supported)return null
 return <button type="button" className="read-aloud-button" aria-pressed={speaking} onClick={read}>{speaking?'Stop reading':label}</button>
}
