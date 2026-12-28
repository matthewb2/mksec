import React from 'react';
import {
  Shield,
  SearchCode,
  GlobeLock,
  ArrowRight,
  CheckCircle2,
  Mail,
  Building2,
  Lock,
} from 'lucide-react';

export default function Home() {
  const products = [
    {
      id: 'minipent',
      name: 'MiniPent',
      subtitle: '침입 탐지 솔루션 (IDS)',
      description:
        '실시간 네트워크 트래픽을 정밀 분석하여 비정상적인 접근과 지능형 침입 시도를 즉각 탐지하고 차단하는 경량·고성능 침입 탐지 시스템입니다.',
      features: [
        '실시간 패킷 모니터링 및 이상 징후 탐지',
        '저사양·엣지 환경에도 최적화된 경량 엔진',
        '위협 발생 시 즉각적인 알림 및 로그 분석',
      ],
      icon: <Shield className="w-7 h-7 text-slate-900" />,
      tag: 'Network Security',
    },
    {
      id: 'nodesence',
      name: 'NodeSence',
      subtitle: '정적 코드 분석기 (SAST)',
      description:
        'AST(추상 구문 트리) 기반의 정밀 분석과 CVE 취약점 데이터베이스를 결합하여, 소스코드 내 잠재적 보안 약점과 실수를 빌드 전 단계에서 찾아냅니다.',
      features: [
        '오픈소스 AST 파서 기반의 정교한 코드 분석',
        '최신 CVE 취약점 DB 연동 및 로컬 스캔 지원',
        'CI/CD 파이프라인 연동 및 자동 리포팅',
      ],
      icon: <SearchCode className="w-7 h-7 text-slate-900" />,
      tag: 'AppSec / SAST',
    },
    {
      id: 'zerodaynet',
      name: 'ZeroDayNet',
      subtitle: '제로데이 위협 대응 네트워크',
      description:
        '아직 패치가 발표되지 않은 제로데이 취약점을 조기에 식별하고, 글로벌 위협 인텔리전스를 실시간으로 공유하여 선제적 방어 체계를 구축합니다.',
      features: [
        'AI 기반 신·변종 악성 행위 및 제로데이 예측',
        '실시간 위협 인텔리전스 피드(TI) 제공',
        '취약점 발견 즉시 대응 시나리오 및 룰셋 배포',
      ],
      icon: <GlobeLock className="w-7 h-7 text-slate-900" />,
      tag: 'Threat Intelligence',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-slate-900 selection:text-white">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-white">
            <img src="/mklogo.svg" alt="엠케이시큐리티" className="h-8 w-auto shrink-0 brightness-0 invert" />
            <span>엠케이시큐리티</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#solutions" className="hover:text-white transition-colors">
              제품 및 서비스
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              기업 소개
            </a>
            <a href="/inquiry" className="hover:text-white transition-colors">
              도입 문의
            </a>
          </nav>

        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              AI 시대를 선도하는 차세대 보안 전문기업
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              복잡해지는 위협 속,
              <br />
              가장 본질적이고 강력한 보안
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-600 leading-relaxed">
              엠케이시큐리티는 침입 탐지부터 정적 코드 분석, 제로데이 위협 대응까지
              기업의 디지털 자산을 빈틈없이 보호하는 엔드투엔드 보안 솔루션을 제공합니다.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#solutions"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                핵심 솔루션 살펴보기
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/inquiry"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
              >
                도입 및 데모 문의
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions / Products Section */}
      <section id="solutions" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Products & Services
            </h2>
            <p className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              3대 핵심 보안 솔루션
            </p>
            <p className="mt-4 text-slate-600">
              개발 단계의 취약점 제거부터 운영 환경의 침입 탐지, 미지의 위협 대응까지 하나의 체계로 연결합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
                      {product.icon}
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                      {product.tag}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{product.name}</h3>
                  <p className="text-sm font-medium text-slate-500 mt-1">{product.subtitle}</p>
                  <p className="mt-4 text-slate-600 text-sm leading-relaxed">
                    {product.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100">
                  <a
                    href="/inquiry"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:underline"
                  >
                    상세 도입 문의
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Core Values Section */}
      <section id="about" className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                About 엠케이시큐리티
              </h2>
              <p className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                기술로 신뢰를 설계합니다
              </p>
              <p className="mt-6 text-slate-600 leading-relaxed">
                AI가 일상화된 시대에는 공격의 속도와 정교함 또한 비약적으로 증가합니다.
                엠케이시큐리티는 단순한 패턴 매칭에 의존하지 않고, 코드의 구조와 네트워크의 본질을
                분석하는 기술력으로 기업이 안전하게 혁신에 집중할 수 있도록 돕습니다.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-3xl font-bold text-slate-900">24/7</p>
                <p className="mt-2 text-sm text-slate-600">실시간 침입 탐지 및 이상 징후 모니터링</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-3xl font-bold text-slate-900">AST + CVE</p>
                <p className="mt-2 text-sm text-slate-600">구문 분석과 취약점 DB 기반 정밀 스캔</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-3xl font-bold text-slate-900">Zero-Day</p>
                <p className="mt-2 text-sm text-slate-600">미지의 취약점에 대한 선제적 대응 체계</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-3xl font-bold text-slate-900">Lightweight</p>
                <p className="mt-2 text-sm text-slate-600">운영 환경에 부담을 주지 않는 경량 아키텍처</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <Lock className="w-4 h-4" />
            <span>엠케이시큐리티</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-4 h-4" />
              contact@mksecurity.io
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="w-4 h-4" />
              경기도 성남시
            </span>
          </div>
          <p>© 2026 엠케이시큐리티. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}