import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteDoc, doc, getDoc, serverTimestamp, setDoc, type DocumentSnapshot } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../services/firebase';

export default function FavoriteButton({ itemId,compact=false }: { itemId:string; compact?:boolean }) {
  const { user } = useAuth(); const navigate = useNavigate(); const [saved,setSaved] = useState(false); const [busy,setBusy] = useState(false); const documentId = user ? `${user.uid}_${itemId}` : '';
  useEffect(()=>{let active=true;if(user&&db)getDoc(doc(db,'favorites',documentId)).then((snapshot:DocumentSnapshot)=>{if(active)setSaved(snapshot.exists());}).catch(()=>undefined);return()=>{active=false};},[user,documentId]);
  const toggle=async()=>{if(!user){navigate('/auth');return;}if(!db||busy)return;setBusy(true);try{const document=doc(db,'favorites',documentId);if(saved)await deleteDoc(document);else await setDoc(document,{ownerId:user.uid,contentId:itemId,createdAt:serverTimestamp()});setSaved(value=>!value);}finally{setBusy(false);}};
  return <button type="button" onClick={toggle} disabled={busy} className={compact?'grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-brown/60 text-ivory backdrop-blur hover:bg-maroon':'btn-secondary'} aria-label={saved?'Remove from favourites':'Add to favourites'} aria-pressed={saved}><Heart size={18} fill={saved?'currentColor':'none'}/>{!compact&&(saved?'Saved':'Save')}</button>;
}
