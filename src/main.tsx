import {useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {Menu,X,ShoppingBag,ArrowRight,ArrowUpRight,ArrowLeft,MapPin,Phone,Mail,Plus,Expand,Flower2,Leaf,Hexagon,Sun} from 'lucide-react'
import {asset,business as b,products,faq,links,wa,gallery,topics} from './config'
import {Modal,useOrder} from './Order'
import '@fontsource-variable/manrope/index.css'
import '@fontsource/dm-serif-display/latin-400.css'
import '@fontsource/dm-serif-display/latin-400-italic.css'
import './style.css'

function WhatsApp(){
 return <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.7 17A10 10 0 1 1 7.2 20.6L2 22Z" stroke="currentColor" strokeWidth="1.8" fill="none"/><path fill="currentColor" d="M7 7q1-1 2-.4l1.3 3q.1.4-1 1.7 1.2 2.4 3.8 3.3l1.4-1.6 3.2 1.5q.3 2.5-2.5 3C11 18 4 10 7 7"/></svg>
}
function Brand(){return <a href="#inicio" className="brand" aria-label={b.name}><img src={asset("/bee.svg")} width="54" alt=""/><span>La Encantada<small>MIEL DE ABEJA</small></span></a>}
function Contact(){return <div className="contacts">
 <a href={wa()} target="_blank" rel="noreferrer"><WhatsApp/>{b.whatsapp}</a>
 <a href={'tel:'+b.phone.replace(/[^+0-9]/g,'')}><Phone/>{b.phone}</a>
 <a href={'mailto:'+b.email}><Mail/>{b.email}</a>
 <div className="flex gap-6">{['Instagram','Facebook'].map((name,i)=><a key={name} target="_blank" rel="noreferrer" href={i?b.facebook:b.instagram}>{name}<ArrowUpRight/></a>)}</div></div>}
function Gallery(){
 const [index,set]=useState<number|null>(null)
 function step(n:number){set(i=>((i??0)+n+gallery.length)%gallery.length)}
 useEffect(()=>{
  if(index===null)return
  function key(e:KeyboardEvent){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
  window.addEventListener('keydown',key)
  return ()=>window.removeEventListener('keydown',key)
 },[index])
 return <section className="wrap blockspace text-center"><div className="eyebrow">Galería</div><h2>Entre flores y panales</h2>
 <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-9">{gallery.map(([img,title],i)=><button key={img} className="picture" onClick={()=>set(i)} aria-label={'Ampliar '+title}><img src={asset('/'+img+'.webp')} loading="lazy" alt={title}/><Expand/></button>)}</div>
 <small>Imágenes ilustrativas de la apicultura y sus productos.</small>
 {index!==null&&<Modal kind="viewer" label="Galería" close={()=>set(null)}><img src={asset('/'+gallery[index][0]+'.webp')} alt={gallery[index][1]}/><div className="flex justify-between items-center p-4"><button aria-label="Anterior" onClick={()=>step(-1)}><ArrowLeft/></button><span aria-live="polite">{gallery[index][1]}</span><button aria-label="Siguiente" onClick={()=>step(1)}><ArrowRight/></button></div></Modal>}
 </section>
}
function App(){
 const [menu,toggle]=useState(false)
 const [active,setActive]=useState('inicio')
 const order=useOrder()
 useEffect(()=>{
  const sections=links.map(([id])=>document.getElementById(id)!)
  function track(){setActive(sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.35).at(-1)?.id||'inicio')}
  track()
  window.addEventListener('scroll',track,{passive:true})
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(!e.isIntersecting)return
   observer.unobserve(e.target)
   if(e.boundingClientRect.top<innerHeight-90)return
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
   const frames={opacity:[0,1],transform:['translateY(18px)','translateY(0px)']}
   if(window.Motion)window.Motion.animate(e.target,frames,{duration:.6})
   else e.target.animate(frames,{duration:600,easing:'ease-out'})
  }))
  document.querySelectorAll('main>section:not(:first-child)').forEach(s=>observer.observe(s))
  return ()=>{observer.disconnect();window.removeEventListener('scroll',track)}
 },[])
 const nav=links.map(([id,name])=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined} onClick={()=>toggle(false)}>{name}</a>)
 return <>
 <a className="skip" href="#productos">Ir al catálogo</a>
 <header onKeyDown={e=>{if(e.key==='Escape')toggle(false)}}><div className="wrap flex items-center justify-between">
 <div onClick={()=>toggle(false)}><Brand/></div><nav id="nav" aria-label="Principal" className={menu?'open':''}>{nav}</nav>
 <button className="btn bag" aria-label={'Hacer un pedido, '+order.count+' unidades'} onClick={()=>{toggle(false);order.show(true)}}><ShoppingBag size={19}/><span>Hacer un pedido</span>{order.count>0&&<b>{order.count}</b>}</button>
 <button className="burger" aria-label="Menú" aria-expanded={menu} aria-controls="nav" onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
 <main onClick={()=>toggle(false)}>
 <section id="inicio" className="hero">
 <picture><source media="(max-width:760px)" srcSet={b.mobile}/><img src={b.hero} fetchPriority="high" alt="Miel dorada sobre un frasco y trozos de panal entre flores"/></picture>
 <div className="wrap"><div className="intro">
 <div className="eyebrow"><MapPin size={16}/>Puriscal, Costa Rica</div>
 <h1>El sabor de la<br/><em>naturaleza,</em> desde<br/>Puriscal hasta tu mesa.</h1>
 <p>Descubre los productos de Miel de Abeja La Encantada, un emprendimiento familiar costarricense dedicado a la apicultura.</p>
 <div className="actions flex gap-4"><a className="btn" href="#productos">Explorar productos <ArrowRight size={19}/></a><a className="btn outlineBtn" href={wa()} target="_blank" rel="noreferrer"><WhatsApp/>Pedir por WhatsApp</a></div>
 </div></div>
 </section>
 <section id="productos" className="wrap blockspace">
 <div className="ornament"><img src={asset("/bee.svg")} alt="" width="36"/></div>
 <h2 className="text-center">Nuestros productos</h2>
 <div className="catalog grid md:grid-cols-3 gap-7">{products.map(p=><article key={p.id}>
 <div className="photo"><img src={p.image} alt={p.name} loading="lazy"/></div>
 <h3>{p.name}</h3><p>{p.description}</p>
 {[p.formats,p.price,p.availability].map(v=>v&&<p key={v}>{v}</p>)}
 <a className="query" href={wa('¡Hola! Estaba viendo su página web y me gustaría '+p.query+'.')} target="_blank" rel="noreferrer">{p.action}<ArrowUpRight size={17}/></a>
 <button className="btn outlineBtn" onClick={()=>order.add(p.id)}><Plus size={18}/>Agregar al pedido</button>
 </article>)}</div><small className="block text-center mt-7">Imágenes ilustrativas. Las presentaciones se confirman por WhatsApp.</small></section>
 <section id="historia" className="tint"><div className="wrap split blockspace">
 <img src={b.story} alt="Imagen ilustrativa de la revisión de un panal" loading="lazy"/>
 <div><div className="eyebrow">Nuestra historia</div><h2>Una familia, un oficio y un lugar <em>llamado Puriscal.</em></h2>
 <p>En Puriscal, San José, nuestra familia comparte un oficio que nos acerca al ritmo de las flores y las abejas. De ese vínculo nace Miel de Abeja La Encantada.</p>
 <p>Hoy, la miel, el polen y la cera son nuestra manera de compartir un pedacito de Puriscal con vos.</p>
 <a className="query" href="#contacto">Hablemos <ArrowRight size={18}/></a></div></div></section>
 <section id="apicultura" className="olive"><div className="wrap blockspace"><div className="eyebrow">Apicultura</div><h2>El mundo de las abejas</h2>
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-9 mt-12">{topics.map(([t,d],i)=>{const Icon=[Leaf,Flower2,Sun,Hexagon][i];return <div key={t}><Icon size={33} strokeWidth={1.3}/><h3>{t}</h3><p>{d}</p></div>})}</div></div></section>
 <Gallery/>
 <section className="tint"><div className="wrap blockspace split faq"><div><div className="eyebrow">Antes de pedir</div><h2>Preguntas frecuentes</h2><a href={wa('¡Hola! Tengo una consulta sobre sus productos.')} className="query" target="_blank" rel="noreferrer"><WhatsApp/>Consultar por WhatsApp</a></div>
 <div>{faq.map(([q,a])=><details key={q}><summary>{q}<Plus size={19}/></summary><p>{a}</p><a href={wa('¡Hola! '+q)} className="query" target="_blank" rel="noreferrer">Consultar <ArrowUpRight size={16}/></a></details>)}</div></div></section>
 <section id="contacto" className="wrap split blockspace"><div><div className="eyebrow">Contacto</div><h2>Hablemos de miel</h2><p>{b.location}</p><Contact/></div>
 <div><iframe src={b.map+'&output=embed'} loading="lazy" title="Mapa general de Puriscal" referrerPolicy="no-referrer-when-downgrade"/><a href={b.map} className="query" target="_blank" rel="noreferrer">Ver zona en Google Maps <ArrowUpRight size={16}/></a></div></section>
 </main>
 <footer><div className="wrap"><div className="flex flex-wrap justify-between gap-10 items-start"><Brand/><nav aria-label="Pie de página">{nav}</nav><Contact/></div><small>© {new Date().getFullYear()} {b.name} · {b.location}</small></div></footer>
 <a className="float" aria-label="Abrir WhatsApp" href={wa()} target="_blank" rel="noreferrer"><WhatsApp/></a>
 {order.dialog}</>
}
declare global {interface Window{Motion?:{animate:(el:Element,frames:PropertyIndexedKeyframes,options:{duration:number})=>void}}}
createRoot(document.getElementById('root')!).render(<App/>)


