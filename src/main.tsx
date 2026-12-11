import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

async function bootstrap(){
  if(import.meta.env.DEV && import.meta.env.VITE_ARCHIVE_PREVIEW==='1'){
    await new Promise<void>((resolve,reject)=>{
      const script=document.createElement('script')
      script.src='/catalog.js'
      script.onload=()=>resolve()
      script.onerror=()=>reject(new Error('Private archive preview service is not running on port 8190.'))
      document.head.appendChild(script)
    })
  }
  const { default: App } = await import('./App.tsx')
  createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
}
void bootstrap().catch(error=>{
  const root=document.getElementById('root')
  if(root)root.textContent=error instanceof Error?error.message:'Preview initialization failed.'
})
