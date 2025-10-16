import { Inter, Lusitana } from 'next/font/google';
 
export const inter = Inter({ subsets: ['latin'] });
// Lusitanaは可変フォントではなく、固定ウェイト(400, 700)のみを持つ
export const lusitana = Lusitana({
	subsets: ["latin"],
	weight: ['400']
});