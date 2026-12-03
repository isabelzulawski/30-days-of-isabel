import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'a day in pieces',description:'A living quilt of photographs. Gently stir a collection of memories.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
