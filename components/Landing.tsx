"use client";

import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';

// ==================== ICONS ====================
const ToothIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2C9.5 2 7 3.5 7 6c0 2-1 4-1.5 6-.5 2-.5 4 .5 6s2.5 4 4 4c1 0 1.5-1 2-2s1-2 2-2 1.5 1 2 2 1 2 2 2c1.5 0 3-2 4-4s1-4 .5-6C22 10 21 8 21 6c0-2.5-2.5-4-5-4-1.5 0-2.5.5-4 .5S10.5 2 12 2z" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ShieldIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PercentIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="7" cy="7" r="3"/>
    <circle cx="17" cy="17" r="3"/>
    <path d="M5 19L19 5" strokeLinecap="round"/>
  </svg>
);

const ClockIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const StarIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

const HeartIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChildIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="4" r="2"/>
    <path d="M12 6v2m0 0c-2 0-4 2-4 4v4h2v4h4v-4h2v-4c0-2-2-4-4-4z" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const MapPinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const MailIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="M22 6l-10 7L2 6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const MenuIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round"/>
  </svg>
);

const CloseIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round"/>
  </svg>
);

const CalendarIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="4" width="18" height="18" rx="2"/>
    <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round"/>
  </svg>
);

const LabIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M9 3h6v5l4 9H5l4-9V3z" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 3h4" strokeLinecap="round"/>
  </svg>
);

const SparkleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" strokeLinecap="round"/>
  </svg>
);

const TeethCleanIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2C9.5 2 7 3.5 7 6c0 2-1 4-1.5 6-.5 2-.5 4 .5 6s2.5 4 4 4c1 0 1.5-1 2-2s1-2 2-2 1.5 1 2 2 1 2 2 2c1.5 0 3-2 4-4s1-4 .5-6C22 10 21 8 21 6c0-2.5-2.5-4-5-4-1.5 0-2.5.5-4 .5S10.5 2 12 2z"/>
    <path d="M9 9h6M9 13h6" strokeLinecap="round"/>
  </svg>
);

const ImplantIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2v4M12 6c-2 0-3 1-3 2v2c0 1 1 2 3 2s3-1 3-2V8c0-1-1-2-3-2z"/>
    <path d="M10 12l-1 10h6l-1-10" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 15h4M10 18h4" strokeLinecap="round"/>
  </svg>
);

const VineerIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="6" y="3" width="12" height="18" rx="3"/>
    <path d="M6 8h12M6 16h12" strokeLinecap="round"/>
    <path d="M12 3v18" strokeDasharray="2 2"/>
  </svg>
);

const BracesIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="8" width="4" height="6" rx="1"/>
    <rect x="10" y="8" width="4" height="6" rx="1"/>
    <rect x="17" y="8" width="4" height="6" rx="1"/>
    <path d="M7 11h3M14 11h3" strokeLinecap="round"/>
  </svg>
);

const WhiteningIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2C9.5 2 7 3.5 7 6c0 2-1 4-1.5 6-.5 2-.5 4 .5 6s2.5 4 4 4c1 0 1.5-1 2-2s1-2 2-2 1.5 1 2 2 1 2 2 2c1.5 0 3-2 4-4s1-4 .5-6C22 10 21 8 21 6c0-2.5-2.5-4-5-4-1.5 0-2.5.5-4 .5S10.5 2 12 2z"/>
    <path d="M8 6l2 2M14 6l2 2M12 4v2" strokeLinecap="round"/>
  </svg>
);

// ==================== LOGO ====================
const Logo = ({ light = false }: { light?: boolean }) => (
  <div className="flex items-center gap-2">
    <div className="relative w-10 h-10">
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <path 
          d="M20 4C15 4 11 7 11 11c0 3.5-1.5 7-2.5 10.5-1 3.5-1 7 1 10.5s4.5 7 7.5 7c1.5 0 2.5-1.5 3-3.5.5-2 1.5-3.5 3.5-3.5s3 1.5 3.5 3.5c.5 2 1.5 3.5 3 3.5 3 0 5.5-3.5 7.5-7s2-7 1-10.5C37 17.5 35.5 14 35.5 11c0-4-4-7-9-7-2.5 0-4.5 1-6.5 1S17 4 20 4z"
          className={cn("transition-colors", light ? "fill-white" : "fill-accent")}
          fillOpacity="0.15"
          stroke={light ? "#fff" : "#2B7FE0"}
          strokeWidth="1.5"
        />
        <path
          d="M16 16h8M18 21h4"
          stroke={light ? "#fff" : "#2B7FE0"}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="8" r="4" className={cn(light ? "fill-accent-mint" : "fill-accent")} fillOpacity="0.3"/>
        <path d="M30 8h4M32 6v4" stroke={light ? "#fff" : "#2B7FE0"} strokeWidth="1" strokeLinecap="round"/>
      </svg>
    </div>
    <span className={cn("font-manrope font-bold text-xl", light ? "text-white" : "text-text-primary")}>
      Astra<span className="text-accent">Dent</span>
    </span>
  </div>
);

// ==================== WAVE DIVIDER ====================
const WaveDivider = ({ flip = false, color = "#F8FAFC" }: { flip?: boolean; color?: string }) => (
  <div className={cn("w-full overflow-hidden leading-[0]", flip && "rotate-180")}>
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 md:h-24">
      <path 
        d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
        fill={color}
        opacity=".25"
      />
      <path 
        d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" 
        fill={color}
        opacity=".5"
      />
      <path 
        d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" 
        fill={color}
      />
    </svg>
  </div>
);

// ==================== ANIMATED SECTION ====================
const AnimatedSection = ({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

// ==================== DATA ====================
const services = [
  {
    id: 1,
    icon: ToothIcon,
    name: "Лечение кариеса",
    price: "от 4 500 ₽",
    desc: "Современные пломбировочные материалы, безболезненное лечение",
    color: "accent",
    image: "/images/site/clinic/procedure.png",
  },
  {
    id: 2,
    icon: TeethCleanIcon,
    name: "Профессиональная чистка",
    price: "5 500 ₽",
    desc: "Ультразвук + Air Flow. Полировка. Фторирование",
    color: "accent",
    image: "/images/site/clinic/room-a.png",
  },
  {
    id: 3,
    icon: WhiteningIcon,
    name: "Отбеливание ZOOM",
    price: "18 000 ₽",
    desc: "До 8 тонов за 1 час. Безопасно для эмали",
    color: "accent-gold",
    image: "/images/site/clinic/room-b.png",
  },
  {
    id: 4,
    icon: VineerIcon,
    name: "Виниры E-max",
    price: "от 35 000 ₽/шт",
    desc: "Голливудская улыбка. Минимальная обточка зубов",
    color: "accent-gold",
    image: "/images/site/clinic/room-b.png",
  },
  {
    id: 5,
    icon: ImplantIcon,
    name: "Имплантация Straumann",
    price: "от 55 000 ₽",
    desc: "Швейцарское качество. Пожизненная гарантия на имплант",
    color: "accent-gold",
    image: "/images/site/clinic/xray.png",
  },
  {
    id: 6,
    icon: BracesIcon,
    name: "Брекеты / Элайнеры",
    price: "от 120 000 ₽",
    desc: "Исправление прикуса любой сложности",
    color: "accent",
    image: "/images/site/clinic/aligners.png",
  },
  {
    id: 7,
    icon: ChildIcon,
    name: "Детская стоматология",
    price: "от 2 500 ₽",
    desc: "Адаптация, игровая комната, мультики",
    color: "accent-mint",
    image: "/images/site/hero.png",
  },
];

const doctors = [
  {
    id: 1,
    name: "Ирина Сергеевна Павлова",
    role: "Главный врач",
    specialty: "Терапевт-ортопед",
    experience: "15 лет",
    education: "Первый МГМУ им. И.М. Сеченова",
    image: "/images/site/doctors/irina.png"
  },
  {
    id: 2,
    name: "Алексей Викторович Миронов",
    role: "Хирург-имплантолог",
    specialty: "Имплантация, костная пластика",
    experience: "12 лет",
    education: "МГМСУ им. А.И. Евдокимова",
    image: "/images/site/doctors/alexey.png"
  },
  {
    id: 3,
    name: "Ольга Андреевна Белова",
    role: "Детский стоматолог",
    specialty: "Детская терапия, профилактика",
    experience: "8 лет",
    education: "РНИМУ им. Н.И. Пирогова",
    image: "/images/site/doctors/olga.png"
  }
];

const clinicPhotos = [
  { id: 1, src: "/images/site/clinic/reception.png", title: "Ресепшн" },
  { id: 2, src: "/images/site/clinic/room-a.png", title: "Кабинет с оборудованием" },
  { id: 3, src: "/images/site/clinic/room-b.png", title: "Кабинет терапевта" },
  { id: 4, src: "/images/site/clinic/xray.png", title: "Диагностика (рентген)" },
  { id: 5, src: "/images/site/clinic/procedure.png", title: "Процедурный кабинет" },
  { id: 6, src: "/images/site/clinic/aligners.png", title: "Ортодонтия (элайнеры)" },
];

const advantages = [
  { icon: HeartIcon, title: "Без боли", desc: "Современная анестезия и седация для комфортного лечения" },
  { icon: PercentIcon, title: "Рассрочка 0%", desc: "Платите частями без переплат до 12 месяцев" },
  { icon: ShieldIcon, title: "Гарантия 5 лет", desc: "Официальная гарантия на все виды работ" },
  { icon: LabIcon, title: "Своя лаборатория", desc: "Изготовление протезов и коронок за 3 дня" },
  { icon: ChildIcon, title: "Детская зона", desc: "Игровая комната и мультики во время приёма" },
  { icon: CalendarIcon, title: "7 дней в неделю", desc: "Работаем ежедневно с 9:00 до 21:00" },
];

const testimonials = [
  {
    id: 1,
    name: "Анна К.",
    service: "Детский приём",
    text: "Дочка (5 лет) раньше боялась стоматологов. Ольга Андреевна нашла подход — теперь ребёнок сам просится на приём! Спасибо за терпение и профессионализм.",
    avatar: "/images/site/testimonials/anna.png",
    rating: 5
  },
  {
    id: 2,
    name: "Николай В.",
    service: "Имплантация",
    text: "Потерял зуб в аварии. Алексей Викторович установил имплант — даже не заметил как прошла операция. Через 3 месяца поставили коронку. Как родной!",
    avatar: "/images/site/testimonials/nikolay.png",
    rating: 5
  },
  {
    id: 3,
    name: "Екатерина М.",
    service: "Виниры E-max",
    text: "Наконец-то улыбаюсь без стеснения! Поставила 8 виниров у Ирины Сергеевны. Результат превзошёл все ожидания — естественно и очень красиво.",
    avatar: "/images/site/testimonials/ekaterina.png",
    rating: 5
  }
];

const faqData = [
  { q: "Больно ли лечить зубы в AstraDent?", a: "Мы используем современные анестетики последнего поколения (Ультракаин, Убистезин). Также доступна седация — лечение во сне. 98% наших пациентов отмечают, что не почувствовали боли." },
  { q: "Как оформить рассрочку?", a: "Рассрочка 0% оформляется в клинике за 15 минут. Нужен только паспорт. Срок — до 12 месяцев. Первоначальный взнос — от 0%. Одобрение в 95% случаев." },
  { q: "Сколько длится имплантация?", a: "Установка одного импланта занимает 30-40 минут. Приживление — 3-4 месяца. После этого устанавливается коронка. Существует также экспресс-имплантация — зуб за 1 день." },
  { q: "Какая гарантия на работы?", a: "Мы даём 5 лет гарантии на все виды работ. На импланты Straumann — пожизненная гарантия производителя. Гарантия действует при соблюдении рекомендаций врача." },
  { q: "Можно ли вылечить несколько зубов за один визит?", a: "Да, мы практикуем комплексное лечение за один визит. При необходимости используем седацию, чтобы вы отдохнули, пока мы работаем." },
  { q: "С какого возраста принимаете детей?", a: "Принимаем детей с 1 года. В клинике есть детская игровая зона, мультики, подарки после приёма. Наши детские стоматологи специализируются на работе с малышами." },
];

const beforeAfterData = [
  {
    id: 1,
    title: "Виниры E-max",
    before: "/images/before-after/veneers-before.png",
    after: "/images/before-after/veneers-after.png"
  },
  {
    id: 2,
    title: "Отбеливание ZOOM",
    before: "/images/before-after/whitening-before.png",
    after: "/images/before-after/whitening-after.png"
  }
];

// ==================== HEADER ====================
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: "Услуги", href: "#services" },
    { label: "Врачи", href: "#doctors" },
    { label: "Клиника", href: "#clinic" },
    { label: "Отзывы", href: "#testimonials" },
    { label: "Контакты", href: "#contacts" },
  ];

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-white shadow-lg py-3" : "bg-transparent py-5"
    )}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Logo light={!scrolled} />
        
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map(item => (
            <a 
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-accent",
                scrolled ? "text-text-primary" : "text-white"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a 
            href="tel:+74952134567" 
            className={cn(
              "flex items-center gap-2 font-semibold transition-colors",
              scrolled ? "text-text-primary" : "text-white"
            )}
          >
            <PhoneIcon className="w-5 h-5" />
            +7 (495) 213-45-67
          </a>
          <a 
            href="#appointment"
            className="bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded-full font-medium transition-all animate-pulse-shadow"
          >
            Записаться
          </a>
        </div>

        <button 
          onClick={() => setMobileMenuOpen(true)}
          className={cn("lg:hidden p-2", scrolled ? "text-text-primary" : "text-white")}
        >
          <MenuIcon className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-white z-50 lg:hidden"
          >
            <div className="p-4 flex justify-between items-center border-b">
              <Logo />
              <button onClick={() => setMobileMenuOpen(false)} className="p-2">
                <CloseIcon className="w-6 h-6" />
              </button>
            </div>
            <nav className="p-6 space-y-4">
              {navItems.map(item => (
                <a 
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-lg font-medium py-2"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-6 border-t">
                <a href="tel:+74952134567" className="flex items-center gap-2 text-lg font-semibold mb-4">
                  <PhoneIcon className="w-5 h-5 text-accent" />
                  +7 (495) 213-45-67
                </a>
                <a 
                  href="#appointment"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center bg-accent text-white px-6 py-3 rounded-full font-medium"
                >
                  Записаться на приём
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

// ==================== HERO ====================
const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="relative w-full h-full">
         <Image
          src="/images/site/hero.png"
          alt="Приём в стоматологической клинике"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 via-background-dark/60 to-background-dark/40" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-accent-mint/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-accent/20 text-accent-light px-4 py-2 rounded-full text-sm font-medium mb-6">
              Первичная консультация — бесплатно
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-manrope font-bold text-4xl sm:text-5xl md:text-7xl text-white leading-tight mb-6"
          >
            Улыбка, которой
            <br />
            <span className="text-accent-light">вы гордитесь</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8"
          >
            Без боли. Рассрочка 0%. Гарантия на все работы — 5 лет.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="#appointment"
              className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all animate-pulse-shadow"
            >
              Записаться на приём
            </a>
            <a 
              href="#services"
              className="inline-flex items-center justify-center border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-full font-semibold text-lg transition-all"
            >
              Рассчитать стоимость
            </a>
          </motion.div>
        </div>
      </div>

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
      >
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-1">7</div>
          <div className="text-sm text-gray-300">лет работы</div>
        </div>
        <div className="w-full h-px bg-white/20 my-4" />
        <div className="text-center">
          <div className="text-4xl font-bold text-accent-light mb-1">12K+</div>
          <div className="text-sm text-gray-300">пациентов</div>
        </div>
        <div className="w-full h-px bg-white/20 my-4" />
        <div className="text-center">
          <div className="text-4xl font-bold text-accent-mint mb-1">5</div>
          <div className="text-sm text-gray-300">врачей</div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
        >
          <motion.div className="w-1.5 h-3 bg-white/60 rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>
  );
};

// ==================== SERVICES ====================
const Services = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Наши услуги</span>
          <h2 className="font-manrope font-bold text-3xl md:text-5xl text-text-primary mt-3 mb-4">
            Полный спектр стоматологических услуг
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            От профилактики до сложной имплантации — решаем любые задачи
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <AnimatedSection key={service.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(43, 127, 224, 0.15)" }}
                className="group relative overflow-hidden bg-white rounded-2xl p-6 border border-border hover:border-accent/30 transition-all cursor-pointer h-full"
              >
                {/* Photo background on hover */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/85 to-white/70" />
                </div>

                <div className="relative z-10">
                  <div className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-colors",
                    service.color === "accent" && "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white",
                    service.color === "accent-gold" && "bg-accent-gold/10 text-accent-gold group-hover:bg-accent-gold group-hover:text-white",
                    service.color === "accent-mint" && "bg-accent-mint/10 text-accent-mint group-hover:bg-accent-mint group-hover:text-white"
                  )}>
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-manrope font-semibold text-lg text-text-primary mb-2">
                    {service.name}
                  </h3>
                  <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                    {service.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className={cn(
                      "font-bold text-lg",
                      service.color === "accent" && "text-accent",
                      service.color === "accent-gold" && "text-accent-gold",
                      service.color === "accent-mint" && "text-accent-mint"
                    )}>
                      {service.price}
                    </span>
                    <span className="text-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Подробнее →
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== PARALLAX STATS ====================
const ParallaxStats = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const stats = [
    { value: "12 000+", label: "пациентов доверились нам" },
    { value: "5 лет", label: "гарантии на работы" },
    { value: "0%", label: "рассрочка без переплат" },
    { value: "7 лет", label: "успешной работы" },
  ];

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <motion.div 
        style={{ y }}
        className="absolute inset-0"
      >
        <div className="relative w-full h-full">
        <Image
          src="/images/site/parallax.png"
          alt="Современный кабинет стоматологии"
          fill
          sizes="100vw"
          className="object-cover"
        />
        </div>
      </motion.div>
      <div className="absolute inset-0 bg-background-dark/80" />
      
      <div className="relative z-10 container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-manrope font-bold text-3xl md:text-5xl text-white">
            12 000 пациентов <span className="text-accent-light">улыбаются шире</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <AnimatedSection key={index} delay={index * 0.1} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent-light mb-2">
                {stat.value}
              </div>
              <div className="text-gray-300">{stat.label}</div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== BEFORE/AFTER ====================
const BeforeAfterSlider = ({ data }: { data: typeof beforeAfterData[0] }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current || !isDragging.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleMouseMove = (e: React.MouseEvent) => handleMove(e.clientX);
  const handleTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX);

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  return (
    <div className="space-y-4">
      <h3 className="font-manrope font-semibold text-xl text-center">{data.title}</h3>
      <div 
        ref={containerRef}
        className="relative aspect-[3/2] rounded-2xl overflow-hidden cursor-ew-resize select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onTouchStart={handleMouseDown}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
      >
        {/* After image (full width) */}
        <Image
          src={data.after}
          alt={` — после`}
          fill
          sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        
        {/* Before image (clipped) */}
        <div 
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <div className="relative w-full h-full">
          <Image
            src={data.before}
            alt={` — до`}
            fill
            sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        </div>

        {/* Slider line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
            <div className="flex gap-0.5">
              <ChevronDownIcon className="w-4 h-4 rotate-90 text-accent" />
              <ChevronDownIcon className="w-4 h-4 -rotate-90 text-accent" />
            </div>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">До</div>
        <div className="absolute bottom-4 right-4 bg-white/90 text-text-primary px-3 py-1 rounded-full text-sm">После</div>
      </div>
    </div>
  );
};

const BeforeAfter = () => {
  return (
    <section className="py-20 bg-background-light">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Результаты</span>
          <h2 className="font-manrope font-bold text-3xl md:text-5xl text-text-primary mt-3 mb-4">
            До и После
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Реальные результаты наших пациентов. Потяните слайдер, чтобы увидеть разницу
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {beforeAfterData.map((item, index) => (
            <AnimatedSection key={item.id} delay={index * 0.2}>
              <BeforeAfterSlider data={item} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== DOCTORS ====================
const Doctors = () => {
  return (
    <section id="doctors" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Команда</span>
          <h2 className="font-manrope font-bold text-3xl md:text-5xl text-text-primary mt-3 mb-4">
            Наши врачи
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Опытные специалисты с многолетним стажем и постоянным повышением квалификации
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {doctors.map((doctor, index) => (
            <AnimatedSection key={doctor.id} delay={index * 0.15}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <div className="relative w-full h-full">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-accent text-sm font-medium mb-1">{doctor.role}</div>
                  <h3 className="font-manrope font-semibold text-lg text-text-primary mb-2">
                    {doctor.name}
                  </h3>
                  <p className="text-text-secondary text-sm">{doctor.specialty}</p>
                  
                  {/* Hover details */}
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    whileHover={{ opacity: 1, height: "auto" }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 mt-4 border-t border-border">
                      <div className="flex items-center gap-2 text-sm text-text-secondary mb-2">
                        <ClockIcon className="w-4 h-4 text-accent" />
                        Стаж: {doctor.experience}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <StarIcon className="w-4 h-4 text-accent-gold" />
                        {doctor.education}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== CLINIC GALLERY ====================
const ClinicGallery = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="clinic" className="py-20 bg-background-light overflow-hidden">
      <div className="container mx-auto px-4 mb-10">
        <AnimatedSection className="text-center">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Фото-тур</span>
          <h2 className="font-manrope font-bold text-3xl md:text-5xl text-text-primary mt-3 mb-4">
            Наша клиника
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Современное оборудование и комфортная атмосфера для каждого пациента
          </p>
        </AnimatedSection>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide px-4 pb-4 cursor-grab active:cursor-grabbing"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {clinicPhotos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex-shrink-0 w-80 md:w-96"
            style={{ scrollSnapAlign: 'start' }}
          >
            <div className="relative rounded-2xl overflow-hidden group">
              <div className="relative w-full aspect-[3/2]">
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(min-width: 768px) 40vw, 80vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 text-white font-medium">
                  {photo.title}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// ==================== ADVANTAGES ====================
const Advantages = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Почему мы</span>
          <h2 className="font-manrope font-bold text-3xl md:text-5xl text-text-primary mt-3 mb-4">
            Преимущества AstraDent
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {advantages.map((adv, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="flex gap-4 p-6 bg-white rounded-2xl border border-border hover:border-accent/30 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <adv.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-manrope font-semibold text-lg text-text-primary mb-1">
                    {adv.title}
                  </h3>
                  <p className="text-text-secondary text-sm">{adv.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== TESTIMONIALS ====================
const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  return (
    <section id="testimonials" className="py-20 bg-background-light">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Отзывы</span>
          <h2 className="font-manrope font-bold text-3xl md:text-5xl text-text-primary mt-3 mb-4">
            Что говорят наши пациенты
          </h2>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="bg-white rounded-3xl p-8 md:p-12 shadow-sm"
              >
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <Image
                    src={testimonials[current].avatar}
                    alt={testimonials[current].name}
                    width={80}
                    height={80}
                    className="rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonials[current].rating)].map((_, i) => (
                        <StarIcon key={i} className="w-5 h-5 text-accent-gold" />
                      ))}
                    </div>
                    <p className="text-lg text-text-primary mb-6 leading-relaxed">
                      "{testimonials[current].text}"
                    </p>
                    <div>
                      <div className="font-semibold text-text-primary">{testimonials[current].name}</div>
                      <div className="text-text-secondary text-sm">{testimonials[current].service}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={cn(
                  "w-3 h-3 rounded-full transition-all",
                  index === current ? "bg-accent w-8" : "bg-border hover:bg-accent/50"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ==================== PROMO SECTION ====================
const PromoSection = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', service: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', phone: '', service: '' });
  };

  return (
    <section id="appointment" className="py-20 bg-gradient-to-br from-accent-mint to-accent-mint/80">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
          <AnimatedSection className="text-center mb-10">
            <span className="inline-block bg-accent-mint/20 text-accent-mint px-4 py-2 rounded-full text-sm font-medium mb-4">
              Акция
            </span>
            <h2 className="font-manrope font-bold text-3xl md:text-4xl text-text-primary mb-4">
              Первичный осмотр + план лечения — <span className="text-accent-mint">бесплатно</span>
            </h2>
            <p className="text-text-secondary text-lg">
              Запишитесь сейчас и получите консультацию без очереди
            </p>
          </AnimatedSection>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="w-16 h-16 bg-accent-mint/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldIcon className="w-8 h-8 text-accent-mint" />
              </div>
              <h3 className="font-manrope font-semibold text-xl text-text-primary mb-2">
                Заявка отправлена!
              </h3>
              <p className="text-text-secondary">Мы перезвоним вам в течение 15 минут</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Ваше имя"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="px-6 py-4 rounded-xl border border-border focus:border-accent focus:outline-none transition-colors"
              />
              <input
                type="tel"
                placeholder="+7 (___) ___-__-__"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="px-6 py-4 rounded-xl border border-border focus:border-accent focus:outline-none transition-colors"
              />
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="px-6 py-4 rounded-xl border border-border focus:border-accent focus:outline-none transition-colors text-text-secondary"
              >
                <option value="">Выберите услугу</option>
                <option value="treatment">Лечение кариеса</option>
                <option value="cleaning">Профессиональная чистка</option>
                <option value="whitening">Отбеливание ZOOM</option>
                <option value="veneers">Виниры E-max</option>
                <option value="implant">Имплантация</option>
                <option value="braces">Брекеты / Элайнеры</option>
                <option value="kids">Детская стоматология</option>
              </select>
              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-dark text-white py-4 rounded-xl font-semibold text-lg transition-colors"
                >
                  Записаться на бесплатную консультацию
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

// ==================== FAQ ====================
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="font-manrope font-bold text-3xl md:text-5xl text-text-primary mt-3 mb-4">
            Частые вопросы
          </h2>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqData.map((item, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="bg-white rounded-2xl border border-border overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-text-primary pr-4">{item.q}</span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDownIcon className="w-5 h-5 text-accent" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-text-secondary">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== CONTACTS ====================
const Contacts = () => {
  return (
    <section id="contacts" className="py-20 bg-background-light">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Контакты</span>
          <h2 className="font-manrope font-bold text-3xl md:text-5xl text-text-primary mt-3 mb-4">
            Как нас найти
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="bg-white rounded-3xl p-8 h-full">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPinIcon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">Адрес</h3>
                    <p className="text-text-secondary">г. Москва, ул. Новый Арбат 21, корп. 1</p>
                    <p className="text-text-muted text-sm mt-1">5 минут от м. Арбатская</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <PhoneIcon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">Телефон</h3>
                    <a href="tel:+74952134567" className="text-accent text-lg font-medium hover:text-accent-dark transition-colors">
                      +7 (495) 213-45-67
                    </a>
                    <p className="text-text-muted text-sm mt-1">Звоните, мы ответим!</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MailIcon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">Email</h3>
                    <a href="mailto:info@astradent.ru" className="text-accent hover:text-accent-dark transition-colors">
                      info@astradent.ru
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <ClockIcon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">Режим работы</h3>
                    <p className="text-text-secondary">ПН–ВС: 9:00 – 21:00</p>
                    <p className="text-accent-mint text-sm mt-1">Без выходных!</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  <div className="flex items-center gap-2 text-text-muted text-sm">
                    <ShieldIcon className="w-4 h-4" />
                    Лицензия ЛО-77-01-012345
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="bg-background-dark rounded-3xl overflow-hidden h-full min-h-[400px] relative">
              <div className="absolute inset-0">
                <div className="relative w-full h-full">
                  <Image
                    src="/images/site/clinic/reception.png"
                    alt="Клиника AstraDent"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover opacity-80"
                  />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <h3 className="font-manrope font-semibold text-white text-lg mb-2">
                    Клиника AstraDent
                  </h3>
                  <p className="text-gray-300 text-sm mb-4">
                    Новый Арбат 21, корп. 1
                  </p>
                  <a 
                    href="https://yandex.ru/maps"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent-light hover:text-white transition-colors text-sm"
                  >
                    <MapPinIcon className="w-4 h-4" />
                    Построить маршрут
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

// ==================== FOOTER ====================
const Footer = () => {
  return (
    <footer className="bg-background-dark py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <Logo light />
            <p className="text-gray-400 mt-4 max-w-md">
              Современная стоматологическая клиника в центре Москвы. 
              Лечение, имплантация, виниры, отбеливание и детская стоматология.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                <SparkleIcon className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                <HeartIcon className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-manrope font-semibold text-white mb-4">Услуги</h4>
            <ul className="space-y-2">
              {['Лечение кариеса', 'Имплантация', 'Виниры', 'Отбеливание', 'Детская стоматология'].map(item => (
                <li key={item}>
                  <a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-manrope font-semibold text-white mb-4">Контакты</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>г. Москва, ул. Новый Арбат 21</li>
              <li>
                <a href="tel:+74952134567" className="hover:text-white transition-colors">
                  +7 (495) 213-45-67
                </a>
              </li>
              <li>
                <a href="mailto:info@astradent.ru" className="hover:text-white transition-colors">
                  info@astradent.ru
                </a>
              </li>
              <li>ПН–ВС: 9:00 – 21:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 AstraDent. Все права защищены. Лицензия ЛО-77-01-012345
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Согласие на обработку данных</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ==================== MAIN APP ====================
export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <WaveDivider color="#F8FAFC" />
      <Services />
      <ParallaxStats />
      <WaveDivider color="#FFFFFF" flip />
      <BeforeAfter />
      <Doctors />
      <ClinicGallery />
      <Advantages />
      <Testimonials />
      <PromoSection />
      <FAQ />
      <Contacts />
      <Footer />
    </div>
  );
}
