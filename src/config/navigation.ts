/**
 * @file src/config/navigation.ts
 * @description Централизованная конфигурация для навигационных ссылок.
 */

/**
 * @interface NavItem
 * @description Определяет структуру элемента навигации.
 */
export interface NavItem {
  title: string
  route: string
}

/**
 * @const mainNavItems
 * @description Массив основных навигационных ссылок, используемых в шапке сайта и в мобильном меню.
 */
export const mainNavItems: NavItem[] = [
  { title: 'Главная', route: '/' },
  { title: 'Услуги', route: '/services' },
  { title: 'Купить материалы', route: '/materials' },
  { title: 'Стандарты', route: '/standards' },
  { title: 'Благотворительность', route: '/charity' },
  { title: 'Пошив с ИИ', route: '/sewing-with-ai' },
  { title: 'Гарантия', route: '/warranty' },
]
