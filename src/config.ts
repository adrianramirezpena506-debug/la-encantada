declare global {interface Window{demoImages?:Record<string,string>}}
export const asset=(path:string)=>window.demoImages?.[path]??path
export const business = {
 name:'Miel de Abeja La Encantada', location:'Puriscal, San José, Costa Rica',
 whatsapp:'+506 8863-9082', phone:'+506 2416-8252', email:'mieldeabejalaencantada@gmail.com',
 instagram:'https://www.instagram.com/miel_de_abeja_la_encantada/',
 facebook:'https://www.facebook.com/Miel-de-Abeja-La-Encantada-164059634378132',
 map:'https://www.google.com/maps?q=Puriscal%2C+San+Jos%C3%A9%2C+Costa+Rica&z=10',
 hero:asset('/hero.webp'), mobile:asset('/mobile.webp'), story:asset('/oficio.webp')
}
export const wa=(msg='¡Hola, La Encantada! Me gustaría hacer un pedido. ¿Me pueden ayudar?')=>'https://wa.me/'+business.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(msg)
export const links=[['inicio','Inicio'],['productos','Productos'],['historia','Nuestra historia'],['apicultura','Apicultura'],['contacto','Contacto']]
export type Product={id:string,name:string,image:string,description:string,action:string,query:string,price?:string,formats?:string,availability?:string}
export const products:Product[]=[
 {id:'miel',name:'Miel de abeja',image:asset('/miel.webp'),description:'Un toque dulce para el café de la mañana, una tostada o tu receta favorita.',action:'Consultar presentaciones',query:'conocer las presentaciones y precios de la miel de abeja'},
 {id:'polen',name:'Polen de abeja',image:asset('/polen.webp'),description:'Pequeños granos que las abejas recogen de las flores y llevan a la colmena.',action:'Consultar disponibilidad',query:'saber si tienen polen de abeja disponible y cuánto cuesta'},
 {id:'cera',name:'Cera de abeja',image:asset('/cera.webp'),description:'El material con el que las abejas construyen los panales, también usado en velas y artesanías.',action:'Solicitar información',query:'recibir información sobre la cera de abeja, sus presentaciones y precios'}
]
export const gallery=[['abeja','Una abeja entre flores'],['gota','Miel recién salida del panal'],['colmenas','Colmenas entre árboles'],['panal','Las celdas del panal'],['polen','Granos de polen'],['valle','Montañas al amanecer']]
export const faq=[
 ['¿Cómo puedo hacer un pedido?','Elige los productos, ajusta las cantidades y abre el resumen en WhatsApp. Envía el mensaje para que podamos confirmar contigo las presentaciones, el precio y la entrega.'],
 ['¿Qué productos ofrecen?','Miel de abeja, polen de abeja y cera de abeja. Puedes combinar los tres en un mismo pedido.'],
 ['¿Qué presentaciones tienen disponibles?','Cuéntanos qué producto te interesa y qué cantidad buscas. Te indicaremos por WhatsApp las opciones disponibles.'],
 ['¿Realizan entregas?','Indícanos tu distrito y cantón por WhatsApp para consultar si hay entrega en tu zona, el costo y los plazos.'],
 ['¿Dónde están ubicados?','Estamos en '+business.location+'. Escríbenos antes de visitarnos para coordinar.'],
 ['¿Cómo puedo consultar los precios?','En cada producto encontrarás un enlace directo a WhatsApp. Si te interesan varios, agrégalos al pedido para cotizarlos juntos.']
]
export const topics=[
 ['Un jardín lleno de vida','Las abejas encuentran alimento en las flores. Sus visitas también ayudan a que muchas plantas silvestres y cultivos se reproduzcan.'],
 ['De flor en flor','Al buscar néctar, la abeja lleva granos de polen en su cuerpo. Cuando llegan a otra flor compatible, pueden dar inicio a la formación de frutos y semillas.'],
 ['El oficio de la apicultura','Quien practica la apicultura observa la actividad de las abejas, revisa los panales y cuida las condiciones de la colmena.'],
 ['Dentro de la colmena','Las abejas transforman el néctar en miel, almacenan polen como alimento y producen cera para construir las celdas del panal.']
]
