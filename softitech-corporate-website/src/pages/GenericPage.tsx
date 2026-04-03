import { useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { NAVIGATION_DATA } from "@/src/constants/navigation";

export default function GenericPage() {
  const location = useLocation();
  const path = location.pathname;

  // Find the current menu item title
  const findTitle = (items: any[]): string | null => {
    for (const item of items) {
      if (item.href === path) return item.title;
      if (item.children) {
        const found = findTitle(item.children);
        if (found) return found;
      }
    }
    return null;
  };

  const title = findTitle(NAVIGATION_DATA) || "페이지";

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-12"
        >
          {/* Breadcrumbs */}
          <nav className="text-sm text-slate-500 mb-8">
            홈 &gt; {title}
          </nav>

          <header className="border-b border-slate-200 pb-8">
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight">{title}</h1>
            <p className="mt-4 text-lg text-slate-600 max-w-3xl">
              {title}에 대한 상세 정보와 서비스를 준비 중입니다. SOFTITECH는 최고의 기술력으로 최상의 가치를 제공합니다.
            </p>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-blue-600 rounded-xl mb-6 flex items-center justify-center text-white font-bold">
                  0{i}
                </div>
                <h3 className="text-xl font-semibold mb-4">{title} 관련 서비스 {i}</h3>
                <p className="text-slate-600 leading-relaxed">
                  고객의 비즈니스 가치를 극대화하기 위한 {title} 분야의 전문 솔루션을 제공합니다.
                </p>
              </div>
            ))}
          </section>

          <div className="bg-blue-50 rounded-3xl p-12 text-center">
            <h2 className="text-2xl font-bold mb-4">더 자세한 정보가 필요하신가요?</h2>
            <p className="text-slate-600 mb-8">전문가와의 상담을 통해 귀하의 비즈니스에 최적화된 솔루션을 찾아보세요.</p>
            <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors">
              문의하기 바로가기
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
