import {readFileSync as read,writeFileSync,readdirSync} from 'node:fs'
const data=(path,mime)=>'data:'+mime+';base64,'+read('dist'+path).toString('base64')
const images=Object.fromEntries(readdirSync('public').map(n=>['/'+n,data('/'+n,n.endsWith('.svg')?'image/svg+xml':'image/webp')]))
const html=read('dist/index.html','utf8')
 .replace('href="/bee.svg"','href="'+images['/bee.svg']+'"')
 .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/,(_,src)=>'<script>window.demoImages='+JSON.stringify(images)+'</script><script type="module">'+read('dist'+src,'utf8').replaceAll('</script','<\\/script')+'</script>')
 .replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/,(_,src)=>'<style>'+read('dist'+src,'utf8').replace(/\/assets\/[\w.-]+\.woff2?/g,p=>data(p,'font/'+p.split('.').pop())).replaceAll('/comb.svg',images['/comb.svg'])+'</style>')
writeFileSync('La-Encantada.html',html)
import {execFileSync} from 'node:child_process'
import {copyFileSync} from 'node:fs'
copyFileSync('La-Encantada.html','dist/La-Encantada.html')
if(process.platform==='win32') execFileSync('tar.exe',['-a','-cf','La-Encantada.zip','La-Encantada.html'],{windowsHide:true})
else execFileSync('zip',['-q','-j','La-Encantada.zip','La-Encantada.html'])
copyFileSync('La-Encantada.zip','dist/La-Encantada.zip')


