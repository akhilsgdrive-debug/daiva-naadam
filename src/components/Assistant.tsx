import { useState, type FormEvent } from 'react';
import { Bot, Send, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

type Message = { role: 'user' | 'assistant'; text: string };
export function Assistant() {
  const { language, text } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const endpoint = import.meta.env.VITE_AI_ASSISTANT_URL as string | undefined;
  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); const form = event.currentTarget; const data = new FormData(form); const prompt = String(data.get('prompt') || '').trim(); if (!prompt || busy) return;
    setMessages(value => [...value, { role: 'user', text: prompt }]); form.reset();
    if (!endpoint) { setMessages(value => [...value, { role: 'assistant', text: text('AI సేవ ఇంకా కాన్ఫిగర్ కాలేదు. Firebase Function URL మరియు సర్వర్ రహస్య కీ అవసరం.', 'The AI service is not configured yet. A Firebase Function URL and server-side secret are required.') }]); return; }
    setBusy(true);
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt, language }) });
      const payload = await response.json() as { reply?: string; error?: string };
      if (!response.ok) throw new Error(payload.error || 'Request failed');
      setMessages(value => [...value, { role: 'assistant', text: payload.reply || text('సమాధానం అందలేదు.', 'No answer was returned.') }]);
    } catch { setMessages(value => [...value, { role: 'assistant', text: text('సహాయకుడు ప్రస్తుతం అందుబాటులో లేరు. దయచేసి తర్వాత ప్రయత్నించండి.', 'The assistant is unavailable right now. Please try again later.') }]); }
    finally { setBusy(false); }
  };
  return <div className="assistant-wrap">
    {open && <section className="assistant-panel" aria-label={text('ఆధ్యాత్మిక సహాయకుడు', 'Spiritual assistant')}><header><div><Bot /><span><strong>దైవనాదం</strong><small>{text('ఆధ్యాత్మిక సహాయకుడు', 'Spiritual assistant')}</small></span></div><button className="icon-button" onClick={() => setOpen(false)}><X /></button></header><div className="assistant-messages">{!messages.length && <p className="assistant-intro">{text('ఆధ్యాత్మిక భావనలు, పండుగలు, మంత్రాల సందర్భం గురించి అడగండి. సమాధానాలను విద్యా మార్గదర్శకంగా మాత్రమే పరిగణించండి.', 'Ask about spiritual concepts, festivals or mantra context. Treat answers as educational guidance, not authoritative scripture.')}</p>}{messages.map((message,index) => <div key={index} className={`message ${message.role}`}>{message.text}</div>)}{busy && <div className="message assistant">•••</div>}</div><form onSubmit={send}><input name="prompt" maxLength={800} required placeholder={text('మీ ప్రశ్న...', 'Your question...')} /><button className="icon-button" disabled={busy}><Send /></button></form></section>}
    <button className="assistant-button" onClick={() => setOpen(!open)} aria-label={text('ఆధ్యాత్మిక సహాయకుడిని తెరవండి', 'Open spiritual assistant')}><Bot /><span>{text('సహాయకుడు', 'Ask')}</span></button>
  </div>;
}
