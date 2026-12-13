import {useState,useEffect,useRef,type ReactNode} from 'react'
import {Minus,Plus,Trash2,X,ShoppingBag} from 'lucide-react'
import {products,wa} from './config'

export function Modal({label,close,children,kind='drawer'}:{label:string,close:()=>void,children:ReactNode,kind?:string}){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
  const dialog=ref.current!
  dialog.showModal()
  return ()=>dialog.close()
 },[])
 return <dialog className={kind} aria-label={label} ref={ref} onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
  <div className="panel"><button className="close" aria-label="Cerrar" onClick={close}><X/></button>{children}</div>
 </dialog>
}
type Order={items:Record<string,number>,note:string}
const key='encantada.order.v1'
function restore():Order{
 const order:Order={items:{},note:''}
 try{
  const data=JSON.parse(localStorage.getItem(key)||'{}')
  for(const {id} of products) if(Number.isSafeInteger(data.items?.[id])&&data.items[id]>0)order.items[id]=data.items[id]
  if(typeof data.note==='string')order.note=data.note.slice(0,500)
 }catch{}
 return order
}
export function useOrder(){
 const [order,set]=useState(restore)
 const [open,show]=useState(false)
 const {items,note}=order
 const selected=products.filter(p=>items[p.id])
 const count=selected.reduce((n,p)=>n+items[p.id],0)
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(order))}catch{}},[order])
 function update(id:string,value:number){
  set({...order,items:{...items,[id]:value}})
 }
 const summary=['¡Hola, La Encantada! Quisiera consultar este pedido:',...selected.map(p=>items[p.id]+' × '+p.name),note.trim()&&'Observaciones: '+note.trim(),'¿Me confirman las presentaciones, disponibilidad, precio total y opciones de entrega?'].filter(Boolean).join('\n')
 return {count,show,add:(id:string)=>{update(id,(items[id]||0)+1);show(true)},dialog:open&&<Modal label="Mi pedido" close={()=>show(false)}>
 <h2>Mi pedido</h2>
 {count===0?<div className="my-12 grid justify-items-center gap-6"><ShoppingBag size={42} strokeWidth={1.2}/>Tu lista está vacía.</div>:<>
 {selected.map(p=><div key={p.id} className="line flex gap-4 items-center">
 <img width="76" height="76" className="rounded-xl" src={p.image} alt=""/>
 <div><h3>{p.name}</h3><div className="flex items-center gap-2">
 <button aria-label={'Restar '+p.name} disabled={items[p.id]===1} onClick={()=>update(p.id,items[p.id]-1)}><Minus/></button>
 <output>{items[p.id]}</output>
 <button aria-label={'Sumar '+p.name} onClick={()=>update(p.id,items[p.id]+1)}><Plus/></button></div></div>
 <button className="ml-auto" aria-label={'Eliminar '+p.name} onClick={()=>update(p.id,0)}><Trash2/></button></div>)}
 <label className="block mt-7">Observaciones (opcional)<textarea value={note} maxLength={500} onChange={e=>set({...order,note:e.target.value})} placeholder="Presentación preferida, zona de entrega…"/></label>
 <p className="text-sm my-5">Las cantidades indican unidades. La Encantada confirmará presentación, disponibilidad, precio y entrega antes de la compra.</p>
 <a className="btn green w-full" href={wa(summary)} target="_blank" rel="noreferrer">Enviar por WhatsApp</a></>}
 <a href="#productos" className="block text-center underline my-6" onClick={()=>show(false)}>{count?'Agregar más productos':'Explorar productos'}</a>
 </Modal>}
}
