// types/services.ts - Файл с типами данных для услуг

/**
 * Интерфейс для представления услуги.
 */
export interface Service {
  /**
   * Уникальный идентификатор услуги.
   * @type {number}
   */
  id: number
  /**
   * Название услуги.
   * @type {string}
   */
  title: string
  /**
   * Описание услуги.
   * @type {string}
   */
  description: string
  /**
   * Диапазон цен услуги (опционально).
   * @type {string}
   */
  priceRange?: string
  /**
   * Время выполнения услуги в днях (опционально).
   * @type {number}
   */
  leadTime?: number
  /**
   * Требования к услуге (опционально).
   * @type {string}
   */
  requirements?: string
  /**
   * Цена услуги (опционально).
   * @type {number}
   */
  price?: number
  /**
   * Рейтинг услуги (опционально).
   * @type {number}
   */
  rating?: number
  /**
   * Название файла изображения (опционально).
   * @type {string}
   */
  image?: string
  /**
   * Идентификатор категории (опционально).
   * @type {number}
   */
  categoryId?: number
  /**
   * Название категории (опционально).
   * @type {string}
   */
  category?: string
  /**
   * URL изображения (опционально).
   * @type {string}
   */
  imageUrl?: string

  link?: string
  
  /**
   * Динамические поля услуги (опционально).
   * @type {ServiceField[]}
   */
  fields?: ServiceField[]

  /**
   * Дополнительные свойства (опционально).
   */
  [key: string]: unknown | undefined
}

/**
 * Интерфейс для представления динамического поля услуги.
 * (Interface representing a dynamic service field.)
 */
export interface ServiceField {
  /**
   * Название поля (используется в коде).
   * @type {string}
   */
  name: string
  /**
   * Метка поля (отображается пользователю).
   * @type {string}
   */
  label: string
  /**
   * Тип поля.
   * @type {'text' | 'number' | 'textarea'}
   */
  type: 'text' | 'number' | 'textarea'
  /**
   * Обязательное ли поле.
   * @type {boolean}
   */
  required?: boolean
}

/**
 * Интерфейс для представления опции сортировки.
 * (Interface for a sort option.)
 */
export interface SortOption {
  /**
   * Текст, отображаемый для опции сортировки.
   * @type {string}
   */
  text: string
  /**
   * Значение, используемое для сортировки.
   * @type {string}
   */
  value: string
}

/**
 * Интерфейс для представления категории услуги.
 */
export interface Category {
  /**
   * Уникальный идентификатор категории.
   * @type {number}
   */
  id: number
  /**
   * Название категории.
   * @type {string}
   */
  name: string
  /**
   * Описание категории.
   * @type {string}
   */
  description: string
  /**
   * Включена ли категория.
   * @type {boolean}
   */
  enabled: boolean
  /**
   * Порядок сортировки категории.
   * @type {number}
   */
  sortOrder: number

  image: string
  link: string
}
