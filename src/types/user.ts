/**
 * Интерфейс, представляющий данные пользователя для регистрации.
 */
export interface UserRegistrationDto {
  /**
   * Идентификатор пользователя.
   * @type {number}
   */
  id: number
  /**
   * Имя пользователя.
   * @type {string}
   */
  username: string

  /**
   * Адрес электронной почты.
   * @type {string}
   */
  email: string

  /**
   * Роль пользователя.
   * @type {string}
   */
  role: string

  /**
   * Номер телефона.
   * @type {string}
   */
  phone: string

  /**
   * Пароль пользователя.
   * @type {string}
   */
  password: string

  /**
   * Фамилия пользователя.
   * @type {string}
   */
  lastName?: string

  /**
   * Имя пользователя.
   * @type {string}
   */
  firstName?: string

  /**
   * Отчество пользователя.
   * @type {string}
   */
  middleName?: string

  /**
   * Адрес пользователя.
   * @type {string}
   */
  address?: string

  /**
   * График работы (для швеи).
   * @type {string}
   */
  workSchedule?: string

  /**
   * Доступные часы для работы (для швеи).
   * @type {string}
   */
  availableHours?: string

  /**
   * Учебное заведение (для швеи).
   * @type {string}
   */
  institution?: string

  /**
   * Специализация (для швеи).
   * @type {string}
   */
  specialization?: string

  /**
   * Год окончания учебного заведения (для швеи).
   * @type {string}
   */
  graduationYear?: string

  /**
   * Основные навыки (для швеи).
   * @type {string}
   */
  mainSkills?: string

  /**
   * Дополнительные навыки (для швеи).
   * @type {string}
   */
  additionalSkills?: string

  /**
   * Тип швейной машины (для швеи).
   * @type {string}
   */
  sewingMachineType?: string

  /**
   * Наличие оверлока (для швеи).
   * @type {string}
   */
  overlockPresence?: string

  /**
   * Другое оборудование (для швеи).
   * @type {string}
   */
  otherEquipment?: string

  /**
   * Любимые стили (для швеи).
   * @type {string}
   */
  favoriteStyles?: string

  /**
   * Типы изделий (для швеи).
   * @type {string}
   */
  productTypes?: string

  /**
   * Доступные материалы (для швеи).
   * @type {string}
   */
  availableMaterials?: string

  /**
   * Комментарии к материалам (для швеи).
   * @type {string}
   */
  materialsComments?: string

  /**
   * Рекомендации (для швеи).
   * @type {string}
   */
  recommendations?: string

  /**
   * Дополнительные комментарии (для швеи).
   * @type {string}
   */
  additionalComments?: string

  /**
   * Специализация продавца (для продавца).
   * @type {string}
   */
  specializationSeller?: string

  /**
   * Наименование организации (для продавца).
   * @type {string}
   */
  organizationName?: string

  /**
   * ИНН (для продавца).
   * @type {string}
   */
  inn?: string

  /**
   * ОГРН/ОГРНИП (для продавца).
   * @type {string}
   */
  ogrn?: string

  /**
   * Получать уведомления.
   * @type {boolean}
   */
  receiveNotifications?: boolean

  /**
   * Приняты условия.
   * @type {boolean}
   */
  termsAccepted?: boolean

  /**
   * Принята политика конфиденциальности.
   * @type {boolean}
   */
  privacyPolicyAccepted?: boolean
}
