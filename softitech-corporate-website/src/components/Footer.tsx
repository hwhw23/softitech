import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white tracking-tight">SOFTITECH</h2>
            <div className="flex flex-wrap gap-4 text-sm font-medium">
              <Link to="/company" className="hover:text-white transition-colors">회사소개</Link>
              <Link to="/support/inquiry" className="hover:text-white transition-colors">문의하기</Link>
              <Link to="/privacy" className="hover:text-white transition-colors">개인정보처리방침</Link>
              <Link to="/notice" className="hover:text-white transition-colors">전자공고</Link>
            </div>
            <div className="text-sm space-y-2 text-slate-400 leading-relaxed">
              <p>대전광역시 유성구 죽동로 69 (죽동, 소프트아이텍빌딩)</p>
              <p>대표번호: 042-485-8551 | 팩스: 042-486-8551</p>
              <p className="pt-4">Copyright@ SOFTITECH.CO.,Ltd. ALL RIGHTS RESERVED.</p>
            </div>
          </div>

          {/* Recruitment */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">인재채용</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/recruitment/system" className="hover:text-white transition-colors">인사제도</Link></li>
              <li><Link to="/recruitment/welfare" className="hover:text-white transition-colors">복지</Link></li>
              <li><Link to="/recruitment/job" className="hover:text-white transition-colors">채용정보</Link></li>
            </ul>
          </div>

          {/* PR/IR */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">PR/IR</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/support/notice" className="hover:text-white transition-colors">공지사항</Link></li>
              <li><Link to="/pr/news" className="hover:text-white transition-colors">보도자료</Link></li>
              <li><Link to="/pr/clients" className="hover:text-white transition-colors">고객사</Link></li>
            </ul>
          </div>

          {/* Quick Links / Contact */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">Contact Us</h3>
              <p className="text-sm text-slate-400">
                비즈니스 문의 및 파트너십 제안을 기다립니다.
              </p>
            </div>
            <Link 
              to="/support/inquiry"
              className="mt-6 inline-flex items-center justify-center px-6 py-3 border border-blue-500 text-blue-500 font-medium rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300"
            >
              문의하기
            </Link>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex space-x-6">
            {/* Social icons could go here */}
          </div>
          <div className="text-xs text-slate-500">
            Designed for Excellence in Digital Transformation.
          </div>
        </div>
      </div>
    </footer>
  );
}
