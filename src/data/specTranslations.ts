import type { Locale } from '@/dictionaries/types';

/** Technical values are stored in English in products.ts; this is their Russian and Vietnamese wording. */
const SPECS: Record<string, [ru: string, vi: string]> = {
  // MOQ
  '1 x 20ft FCL (~18 MT)': ['1 контейнер 20 футов (~18 т)', '1 container 20ft (~18 tấn)'],
  '1 x 20ft FCL (~19.2 MT)': ['1 контейнер 20 футов (~19,2 т)', '1 container 20ft (~19,2 tấn)'],
  '100 kg (Roasted Wholesale) / Flexible for trial orders': ['100 кг (жареный опт), меньше для пробного заказа', '100 kg (cà phê rang sỉ), linh hoạt cho đơn thử'],
  '100 kg (Wholesale)': ['100 кг (опт)', '100 kg (bán sỉ)'],
  '100 kg': ['100 кг', '100 kg'],
  '500 kg / Air freight or Ocean Container': ['500 кг, авиа или морской контейнер', '500 kg, hàng không hoặc container đường biển'],
  '500 kg / Pallet or Container': ['500 кг, паллета или контейнер', '500 kg, pallet hoặc container'],
  // Screen
  'Screen 16 (6.3mm min 90%)': ['Скрин 16 (6,3 мм, мин. 90%)', 'Sàng 16 (6,3 mm, tối thiểu 90%)'],
  'Screen 16/18 Mix': ['Смесь скринов 16/18', 'Sàng 16/18 hỗn hợp'],
  'Screen 16/18': ['Скрин 16/18', 'Sàng 16/18'],
  'Screen 18 (7.1mm min 90%)': ['Скрин 18 (7,1 мм, мин. 90%)', 'Sàng 18 (7,1 mm, tối thiểu 90%)'],
  'Screen 18 Strictly High Grown': ['Скрин 18, высокогорный (SHG)', 'Sàng 18, trồng vùng cao (SHG)'],
  'Screen 18': ['Скрин 18', 'Sàng 18'],
  // Grade
  'Commercial Grade 1': ['Коммерческий, Grade 1', 'Thương mại, Loại 1'],
  'Export Grade 1': ['Экспортный, Grade 1', 'Xuất khẩu, Loại 1'],
  'Grade 1 / Commercial Standard': ['Grade 1, коммерческий стандарт', 'Loại 1, tiêu chuẩn thương mại'],
  'Premium Grade 1 Export Spec': ['Премиум Grade 1, экспортный', 'Cao cấp Loại 1, xuất khẩu'],
  'Specialty Grade / Zero Primary Defects': ['Спешелти, без первичных дефектов', 'Specialty, không lỗi sơ cấp'],
  'Specialty Grade': ['Спешелти', 'Specialty'],
  // Moisture, crop
  'Max 11.5%': ['Макс. 11,5%', 'Tối đa 11,5%'],
  'Max 11.8%': ['Макс. 11,8%', 'Tối đa 11,8%'],
  'Max 12.0%': ['Макс. 12,0%', 'Tối đa 12,0%'],
  'Max 12.5%': ['Макс. 12,5%', 'Tối đa 12,5%'],
  'Current Crop 2025/2026': ['Текущий урожай 2025/2026', 'Vụ mùa 2025/2026'],
  // Packaging
  '250g': ['250 г', '250 g'],
  '500g': ['500 г', '500 g'],
  '1kg': ['1 кг', '1 kg'],
  '5kg': ['5 кг', '5 kg'],
  '10kg': ['10 кг', '10 kg'],
  '25kg': ['25 кг', '25 kg'],
  Custom: ['Индивидуальная', 'Theo yêu cầu'],
  'Custom OEM': ['Под вашим брендом (СТМ)', 'Thương hiệu riêng (OEM)'],
  'Custom Packaging': ['Индивидуальная упаковка', 'Bao bì theo yêu cầu'],
  'Custom Packaging Available': ['Индивидуальная упаковка', 'Bao bì theo yêu cầu'],
  'Custom Private Label Packaging': ['Упаковка под вашим брендом (СТМ)', 'Bao bì thương hiệu riêng (OEM)'],
  '1kg Vacuum Bags with Valve': ['1 кг, вакуумный пакет с клапаном', '1 kg, túi hút chân không có van'],
  '1kg Vacuum Bags': ['1 кг, вакуумный пакет', '1 kg, túi hút chân không'],
  '1kg Vacuum Valve Bags': ['1 кг, вакуумный пакет с клапаном', '1 kg, túi hút chân không có van'],
  '1kg Valve Bags': ['1 кг, пакет с клапаном', '1 kg, túi có van'],
  '25kg B2B Bags': ['25 кг, оптовый мешок', '25 kg, bao sỉ'],
  '30 kg / 60 kg GrainPro bags in cartons': ['30 / 60 кг, мешки GrainPro в коробах', '30 / 60 kg, bao GrainPro trong thùng'],
  '30 kg / 60 kg GrainPro bags in export cartons': ['30 / 60 кг, мешки GrainPro в экспортных коробах', '30 / 60 kg, bao GrainPro trong thùng xuất khẩu'],
  '30 kg / 60 kg GrainPro bags': ['30 / 60 кг, мешки GrainPro', '30 / 60 kg, bao GrainPro'],
  '60 kg Jute Bags with GrainPro liners': ['60 кг, джутовые мешки с вкладышем GrainPro', '60 kg, bao đay có lót GrainPro'],
  '1000 kg Big Bags / Bulk Container': ['1000 кг, биг-бэги или насыпью в контейнере', '1000 kg, bao jumbo hoặc xá trong container'],
  '1000 kg Big Bags / Bulk in Container': ['1000 кг, биг-бэги или насыпью в контейнере', '1000 kg, bao jumbo hoặc xá trong container'],
  '60kg Jute / GrainPro': ['60 кг, джут + GrainPro', '60 kg, bao đay + GrainPro'],
  'FOB HCMC / CIF Global': ['FOB Хошимин / CIF любой порт', 'FOB TP.HCM / CIF mọi cảng'],
  // Species
  Arabica: ['Арабика', 'Arabica'],
  Robusta: ['Робуста', 'Robusta'],
  Green: ['зелёный', 'nhân xanh'],
};

export function localizeSpec(value: string, lang: Locale): string {
  if (lang === 'en') return value;
  return SPECS[value]?.[lang === 'ru' ? 0 : 1] ?? value;
}

export const COUNTRY: Record<Locale, string> = { ru: 'Вьетнам', en: 'Vietnam', vi: 'Việt Nam' };

export const CATEGORY_LABELS: Record<Locale, Record<string, string>> = {
  ru: { 'Green Coffee': 'Зелёный кофе', 'Roasted Coffee': 'Жареный кофе', 'Signature Blends': 'Фирменные бленды', 'Ground Coffee': 'Молотый кофе' },
  en: { 'Green Coffee': 'Green Coffee', 'Roasted Coffee': 'Roasted Coffee', 'Signature Blends': 'Signature Blends', 'Ground Coffee': 'Ground Coffee' },
  vi: { 'Green Coffee': 'Cà phê nhân xanh', 'Roasted Coffee': 'Cà phê rang', 'Signature Blends': 'Dòng Blend đặc trưng', 'Ground Coffee': 'Cà phê xay sẵn' },
};
