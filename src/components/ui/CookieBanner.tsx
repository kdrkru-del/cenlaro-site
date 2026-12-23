'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export const CookieBanner: React.FC<{ lang?: string }> = ({ lang = 'ru' }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('cenlaro_cookie_consent')) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleAccept = () => {
    localStorage.setItem('cenlaro_cookie_consent', 'true');
    setVisible(false);
  };

  return (
    // Sits above the sticky contact bar (shown below xl), so it never hides the messenger buttons
    <div className="fixed bottom-[4.5rem] xl:bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md bg-[#20150F] text-[#F4EFE7] border border-[#C7A05A]/40 p-4 shadow-2xl z-50 text-xs rounded-sm">
      <p className="leading-relaxed text-stone-300">
        {lang === 'ru' ? (
          <>
            Мы используем cookie для корректной работы сайта и анализа трафика. Подробнее в{' '}
            <Link href={`/${lang}/privacy`} className="text-[#C7A05A] underline hover:text-white">
              Политике конфиденциальности
            </Link>.
          </>
        ) : lang === 'vi' ? (
          <>
            Chúng tôi sử dụng cookie để website hoạt động ổn định và phân tích lưu lượng truy cập. Xem thêm tại{' '}
            <Link href={`/${lang}/privacy`} className="text-[#C7A05A] underline hover:text-white">
              Chính sách bảo mật
            </Link>.
          </>
        ) : (
          <>
            We use cookies to enhance navigation and analyze website traffic. Learn more in our{' '}
            <Link href={`/${lang}/privacy`} className="text-[#C7A05A] underline hover:text-white">
              Privacy Policy
            </Link>.
          </>
        )}
      </p>
      <div className="mt-3 flex justify-end">
        <button
          onClick={handleAccept}
          className="px-4 py-1.5 bg-[#C7A05A] text-[#20150F] font-semibold text-[11px] uppercase tracking-wider hover:bg-[#98733C] transition-colors rounded-xs"
        >
          {lang === 'ru' ? 'Принять' : lang === 'vi' ? 'Đồng ý' : 'Accept'}
        </button>
      </div>
    </div>
  );
};
