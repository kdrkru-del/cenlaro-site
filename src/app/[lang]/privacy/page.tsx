'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function PrivacyPage() {
  const params = useParams();
  const lang = (params?.lang as string) || 'ru';

  return (
    <div className="bg-[#FAF7F2] text-[#20150F] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 border border-[#E8DFD1] shadow-sm rounded-sm">
        <div className="mb-8 pb-6 border-b border-[#E8DFD1]">
          <Link href={`/${lang}`} className="text-xs uppercase tracking-widest text-[#98733C] hover:underline font-semibold">
            ← {lang === 'ru' ? 'На главную' : 'Back to Home'}
          </Link>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#20150F] mt-4 font-light">
            {lang === 'ru' ? 'Политика конфиденциальности и защиты персональных данных' : 'Privacy Policy & Data Protection'}
          </h1>
          <p className="text-xs text-stone-500 mt-2 font-mono">
            {lang === 'ru' ? 'Редакция от 8 ноября 2026 года' : 'Effective date: November 8, 2026'}
          </p>
        </div>

        <div className="bg-[#F4EFE7] p-6 border-l-4 border-[#C7A05A] text-xs leading-relaxed space-y-1 mb-8">
          <div className="font-bold text-[#20150F]">VIET BRIDGE TRADING IMPORT EXPORT COMPANY LIMITED</div>
          <div>Mã số thuế / Tax Code: <strong>0319519047</strong></div>
          <div>Commercial Brand: <strong>CENLARO SELECTED ORIGINS</strong> (cenlaro.com)</div>
          <div>Registered address: 2/11 Ba Diem 4D Street, Tien Lan 3 Hamlet, Ba Diem Commune, Ho Chi Minh City, Vietnam</div>
          <div>Email: <a href="mailto:export@cenlaro.com" className="text-[#98733C] underline">export@cenlaro.com</a></div>
        </div>

        {lang === 'ru' ? (
          <div className="space-y-6 text-sm leading-relaxed text-stone-700">
            <section>
              <h2 className="font-serif text-xl text-[#20150F] font-semibold mb-2">1. Общие положения</h2>
              <p>
                Настоящая Политика определяет порядок обработки и защиты персональных данных, получаемых компанией VIET BRIDGE TRADING IMPORT EXPORT CO. LTD через сайт <code>cenlaro.com</code> от представителей ритейла, обжарщиков и B2B-клиентов из Российской Федерации, стран СНГ и других государств.
              </p>
              <p className="mt-2">
                Обработка данных резидентов РФ осуществляется с учетом требований Федерального закона № 152-ФЗ «О персональных данных», а также Декрета Правительства Вьетнама № 13/2023/ND-CP.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#20150F] font-semibold mb-2">2. Цели обработки</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Обработка входящих запросов на расчет стоимости экспортных партий зеленого и жареного кофе;</li>
                <li>Согласование спецификаций (скрининг, дефекты, влажность, профиль обжарки), предоставление образцов;</li>
                <li>Заключение и исполнение внешнеторговых контрактов (FCL/LCL, Incoterms: FOB, CIF, DAP);</li>
                <li>Обеспечение оперативной связи через корпоративную почту и мессенджеры.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#20150F] font-semibold mb-2">3. Состав данных</h2>
              <p>Имя контактного лица, номер телефона / WhatsApp / Telegram, адрес электронной почты, название компании, запрашиваемый сорт и объем кофе, технические параметры визита (cookie, IP-адрес).</p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#20150F] font-semibold mb-2">4. Локализация и трансграничная передача (ст. 12, ст. 18 152-ФЗ)</h2>
              <p>
                При сборе обращений субъектов из РФ оператор использует схему первичной фиксации данных в базах данных на территории Российской Федерации перед их отправкой в экспортный отдел компании во Вьетнаме. Трансграничная передача осуществляется на основании ст. 12 152-ФЗ для исполнения преддоговорных процедур и внешнеторговых контрактов по инициативе заявителя.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#20150F] font-semibold mb-2">5. Права субъекта</h2>
              <p>
                Субъект вправе в любой момент направить запрос на уточнение, блокирование или уничтожение своих данных, а также отозвать согласие по адресу электронной почты <code>export@cenlaro.com</code>.
              </p>
            </section>
          </div>
        ) : (
          <div className="space-y-6 text-sm leading-relaxed text-stone-700">
            <section>
              <h2 className="font-serif text-xl text-[#20150F] font-semibold mb-2">1. General Information</h2>
              <p>
                This Privacy Policy sets forth how VIET BRIDGE TRADING IMPORT EXPORT CO. LTD collects, processes, and safeguards personal data submitted by B2B buyers, roasters, and distributors via <code>cenlaro.com</code>.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#20150F] font-semibold mb-2">2. Processing Purposes</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Processing commercial inquiries, price calculations, and coffee sample requests;</li>
                <li>Negotiation and fulfillment of international export supply contracts (FCL/LCL, Incoterms);</li>
                <li>Direct business communication regarding lot availability and harvest updates.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#20150F] font-semibold mb-2">3. Contact & Rights</h2>
              <p>
                To request data deletion or exercise data privacy rights under applicable trade laws and Vietnam Decree 13/2023/ND-CP, contact our compliance desk at <code>export@cenlaro.com</code>.
              </p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
