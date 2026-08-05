    'use client'
    import { useState } from 'react'
    import { createClient } from '@supabase/supabase-js'

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    export default function Home() {
      const [saldo, setSaldo] = useState(10000000)
      const [spinning, setSpinning] = useState(false)
      const [result, setResult] = useState('')

      const spin = () => {
        if(spinning) return
        setSpinning(true)
        setResult('SPINNING...')
        
        setTimeout(() => {
          const win = Math.random() > 0.5
          if(win) {
            const menang = Math.floor(Math.random() * 5000000) + 1000000
            setSaldo(saldo + menang)
            setResult(`JACKPOT! +Rp${menang.toLocaleString('id-ID')}`)
          } else {
            setSaldo(saldo - 50000)
            setResult('Zonk. Coba lagi!')
          }
          setSpinning(false)
        }, 2000)
      }

      return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-purple-900 via-black to-yellow-900 text-white p-4">
          <h1 className="text-5xl font-bold text-yellow-400 mb-2">GATE OF ZEUS</h1>
          <p className="text-gray-300 mb-8">Slot Demo</p>
          
          <div className="bg-black/50 border-2 border-yellow-500 rounded-xl p-6 w-full max-w-md text-center mb-6">
            <p className="text-gray-400">Saldo Jackpot</p>
            <p className="text-3xl font-bold text-green-400">Rp {saldo.toLocaleString('id-ID')}</p>
          </div>

          <button 
            onClick={spin}
            disabled={spinning}
            className="bg-yellow-500 hover:bg-yellow-400 disabled:bg-gray-500 text-black font-bold py-4 px-12 rounded-full text-2xl"
          >
            {spinning ? '...' : 'SPIN'}
          </button>

          <p className="mt-6 text-xl text-yellow-300 h-8">{result}</p>
        </main>
      )
    }
