import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = {
 title: 'Acy Klyne Aguilar — AI Engineer',
 description: 'AI engineering, sales forecasting and ERP integration from Cabuyao, Philippines. Selected work by Acy Klyne Aguilar, founder of The Techsmith.',
 icons: {icon:'/Com.ico'}
}
export default function Layout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>
}