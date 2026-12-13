import { preview } from 'vite'
import { execFile } from 'node:child_process'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const server = await preview({preview:{host:'127.0.0.1', port:5180, strictPort:false}})
const url = 'http://localhost:' + server.httpServer.address().port + '/'
console.log('La Encantada: '+url+'  Deja esta ventana abierta.')
if(process.argv.includes('--open')) execFile('explorer.exe',[url])
export {url,server}
