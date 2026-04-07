import React, { Suspense } from 'react';
import Header from '../components/Header';
import MainHeroPanel from '../components/MainHeroPanel';
import Footer from '../components/Footer';

const FeatureOverviewCards = React.lazy(() => import('../components/FeatureOverviewCards'));

function Home() {
  return (
    <div className="min-h-screen w-full bg-[#0b1220] flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col w-full">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col">
          <section
            id="hero"
            className="w-full"
            aria-label="Hero section"
          >
            <MainHeroPanel />
          </section>
          <div
            className="w-full h-px bg-gradient-to-r from-transparent via-[#34a3ff]/20 to-transparent"
            aria-hidden="true"
          />
          <section
            id="modules"
            className="w-full"
            aria-label="Feature modules overview"
          >
            <Suspense
              fallback={
                <div className="w-full py-32 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 rounded-full border-2 border-[#34a3ff]/40 border-t-[#34a3ff] animate-spin" />
                    <span className="font-jakarta text-sm text-slate-500 tracking-wide">Loading modules...</span>
                  </div>
                </div>
              }
            >
              <FeatureOverviewCards />
            </Suspense>
          </section>
          <div className="h-40" aria-hidden="true" />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
