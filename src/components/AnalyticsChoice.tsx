import {useEffect,useState} from 'react';
import {choose, configured, readChoice} from '../utils/measurement';

export default function AnalyticsChoice() {
  const [open,setOpen] = useState(() => !readChoice());
  useEffect(() => {
    function sync(e:StorageEvent) {
      if (e.key === 'sabor:analytics:v1' || e.key === null) location.reload();
    }
    window.addEventListener('storage',sync);
    return () => window.removeEventListener('storage',sync);
  },[]);
  if (!configured) return null;
  function save(value:boolean) { setOpen(false); choose(value); }
  const style = 'rounded border border-white/60 px-3 py-2 text-sm';
  return open ? (
    <aside aria-label="Preferências de cookies" className="fixed bottom-3 left-3 right-3 z-[100] max-w-md rounded-lg bg-[#141210] p-4 text-sm text-white shadow-lg">
      <p>Com sua autorização, usamos cookies do Google Analytics para medir visitas, cliques e início de orçamentos. Você pode recusar ou mudar de ideia em Cookies a qualquer momento.</p>
      <div className="mt-3 flex gap-3">
        <button className={style} onClick={()=>save(false)}>Recusar</button>
        <button className={style} onClick={()=>save(true)}>Aceitar análise</button>
      </div>
    </aside>
  ) : <button className="fixed bottom-2 left-2 z-50 rounded bg-black/80 px-3 py-2 text-xs text-white" onClick={()=>setOpen(true)}>Cookies</button>;
}
