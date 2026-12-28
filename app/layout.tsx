import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '엠케이시큐리티 | AI 시대를 선도하는 보안 전문기업',
  description: 'MiniPent 침입 탐지 솔루션, NodeSence 정적분석기, 제로데이넷을 제공하는 차세대 보안 기업 엠케이시큐리티입니다.',
  icons: {
    icon: '/mklogo.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className="antialiased bg-white text-slate-900">{children}</body>
    </html>
  );
}