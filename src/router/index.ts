import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import MainPage from '@/views/MainPage.vue'
import AuthView from '@/views/AuthView.vue'
import LoginView from '@/components/auth/LoginView.vue'
import NotFound from '@/components/NotFound.vue'
import CabinetView from '@/components/cabinet/CabinetView.vue'
import MaterialsContent from '@/components/cabinet/MaterialsContent.vue'
import ServicesContent from '@/components/cabinet/ServicesContent.vue'
import ServicesContentForPay from '@/components/cabinet/ServicesContentForPay.vue'
import ServicesContentSeamstress from '@/components/cabinet/ServicesContentSeamstress.vue'
import OrderHistoryContent from '@/components/cabinet/OrderHistoryContent.vue'
import ServiceOrderHistory from '@/components/cabinet/ServiceOrderHistory.vue'
import IncomeContent from '@/components/cabinet/IncomeContent.vue'
import GoodsContent from '@/components/cabinet/GoodsContent.vue'
import ProfileContent from '@/components/cabinet/ProfileContent.vue'
import ProfileContentSeamstress from '@/components/cabinet/ProfileContentSeamstress.vue'
import AccountContent from '@/components/cabinet/AccountContent.vue'
import OrderDetail from '@/components/cabinet/OrderDetail.vue'
import PostRegistrationSeamstress from '@/components/auth/PostRegistrationSeamstress.vue'
import PostRegistrationSeamstressStep2 from '@/components/auth/PostRegistrationSeamstressStep2.vue'
import PostRegistrationSeamstressStep3 from '@/components/auth/PostRegistrationSeamstressStep3.vue'
import PostRegistrationSeamstressStep4 from '@/components/auth/PostRegistrationSeamstressStep4.vue'
import PostRegistrationSeamstressStep5 from '@/components/auth/PostRegistrationSeamstressStep5.vue'
import PostRegistrationSeller from '@/components/auth/PostRegistrationSeller.vue'
import PostRegistrationSellerStep2 from '@/components/auth/PostRegistrationSellerStep2.vue'
import PostRegistrationSellerStep3 from '@/components/auth/PostRegistrationSellerStep3.vue'
import { useStore } from '@/stores/store'

/**
 * Создает роутер приложения Vue.
 * (Creates the Vue application router.)
 *
 * @type {import('vue-router').Router}
 */
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home-figma',
    component: MainPage,
    /**
     * JSDoc для метаданных маршрута (Optional JSDoc for route meta fields).
     * @meta {Object} Метаданные маршрута
     * @meta {string} [meta.title] - Заголовок страницы
     * @meta {string} [meta.description] - Описание страницы
     */
  },
  {
    path: '/register',
    name: 'register',
    component: AuthView,
    props: { isRegister: true },
  },
  {
    path: '/register-seamstresses',
    name: 'register-seamstresses',
    component: LoginView,
    props: { isRegister: true, typeLogin: 'seamstresses' },
  },
  {
    path: '/register-seller',
    name: 'register-seller',
    component: LoginView,
    props: { isRegister: true, typeLogin: 'seller' },
  },
  {
    path: '/register-clients',
    name: 'register-clients',
    component: LoginView,
    props: { isRegister: true, typeLogin: 'clients' },
  },
  {
    path: '/post-registration-seamstress',
    name: 'PostRegistrationSeamstress',
    component: PostRegistrationSeamstress,
  },
  {
    path: '/post-registration-seamstress-step-2',
    name: 'PostRegistrationSeamstressStep2',
    component: PostRegistrationSeamstressStep2,
  },
  {
    path: '/post-registration-seamstress-step-3',
    name: 'PostRegistrationSeamstressStep3',
    component: PostRegistrationSeamstressStep3,
  },
  {
    path: '/post-registration-seamstress-step-4',
    name: 'PostRegistrationSeamstressStep4',
    component: PostRegistrationSeamstressStep4,
  },
  {
    path: '/post-registration-seamstress-step-5',
    name: 'PostRegistrationSeamstressStep5',
    component: PostRegistrationSeamstressStep5,
  },
  {
    path: '/post-registration-seller',
    name: 'PostRegistrationSeller',
    component: PostRegistrationSeller,
  },
  {
    path: '/post-registration-seller-step-2',
    name: 'PostRegistrationSellerStep2',
    component: PostRegistrationSellerStep2,
  },
  {
    path: '/post-registration-seller-step-3',
    name: 'PostRegistrationSellerStep3',
    component: PostRegistrationSellerStep3,
  },
  {
    path: '/login-seamstresses',
    name: 'login-seamstresses',
    component: LoginView,
    props: { isRegister: false, typeLogin: 'seamstresses' },
  },
  {
    path: '/login-seller',
    name: 'login-seller',
    component: LoginView,
    props: { isRegister: false, typeLogin: 'seller' },
  },
  {
    path: '/login-clients',
    name: 'login-clients',
    component: LoginView,
    props: { isRegister: false, typeLogin: 'clients' },
  },
  {
    path: '/login',
    name: 'login',
    component: AuthView,
    props: { isRegister: false },
  },
  {
    path: '/change-password',
    name: 'change-password',
    component: () => import('@/components/ChangePassword.vue'),
  },
  {
    path: '/RequestPasswordReset',
    name: 'RequestPasswordReset',
    component: () => import('@/components/RequestPasswordReset.vue'),
  },
  {
    path: '/reset-password/:token',
    name: 'reset-password',
    component: () => import('@/components/ResetPassword.vue'),
    props: true,
  },
  {
    path: '/verify/:userId/:token',
    name: 'verify',
    component: () => import('@/views/VerifyView.vue'),
    props: true,
  },
  {
    path: '/logout',
    name: 'logout',
    component: () => import('@/views/LogoutView.vue'),
  },
  {
    path: '/materials',
    name: 'materials',
    component: () => import('@/components/materials/BuyMaterials.vue'),
  },
  {
    path: '/buy-material/:id',
    name: 'buy-material',
    component: () => import('@/components/materials/BuyMaterial.vue'),
    props: true,
  },
  {
    path: '/services',
    name: 'AllServiceSection',
    component: () => import('@/components/allservice/AllServiceSection.vue'),
  },
  {
    path: '/standards',
    name: 'StandardsView',
    component: () => import('@/components/standards/StandardsView.vue'),
  },
  {
    path: '/charity',
    name: 'CharityView',
    component: () => import('@/components/charity/CharityView.vue'),
  },
  {
    path: '/warranty',
    name: 'GuaranteeView',
    component: () => import('@/components/guarantee/GuaranteeView.vue'),
  },
  {
    path: '/sewing-with-ai',
    name: 'SewingWithAiView',
    component: () => import('@/components/sewing-with-ai/SewingWithAiView.vue'),
  },
  {
    path: '/services/category/:serviceName',
    name: 'RemontView',
    component: () => import('@/components/allservice/RemontView.vue'),
    props: true,
  },
  {
    path: '/services/categoryid/:categoryId',
    name: 'CategoryService',
    component: () => import('@/components/allservice/CategoryService.vue'),
    props: true,
  },
  {
    path: '/services/serviceid/:serviceId',
    name: 'ServiceIdDetailsView',
    component: () => import('@/components/allservice/ServiceIdDetailsView.vue'),
    props: true,
  },
  {
    path: '/faq',
    name: 'FaqView',
    component: () => import('@/components/faq/FaqView.vue'),
  },
  {
    path: '/under-construction',
    name: 'UnderConstructionView',
    component: () => import('@/components/underconstruction/UnderConstructionView.vue'),
  },
  {
    path: '/cabinet',
    component: CabinetView,
    meta: { requiresAuth: true },
    children: [
      {
        path: 'materials',
        name: 'Materials',
        component: MaterialsContent,
      },
      {
        path: 'services',
        name: 'Services',
        component: ServicesContent,
      },
      {
        path: 'services-pay',
        name: 'ServicesPay',
        component: ServicesContentForPay,
      },
      {
        path: 'services-seamstress',
        name: 'ServicesSeamstress',
        component: ServicesContentSeamstress,
      },
      {
        path: 'order-history',
        name: 'OrderHistory',
        component: OrderHistoryContent,
      },
      {
        path: 'materials-submenu',
        name: 'MaterialsSubmenu',
        component: OrderHistoryContent,
      },
      {
        path: 'services-submenu',
        name: 'ServicesSubmenu',
        component: ServiceOrderHistory,
      },
      {
        path: 'income',
        name: 'Income',
        component: IncomeContent,
      },
      {
        path: 'goods',
        name: 'Goods',
        component: GoodsContent,
      },
      {
        path: 'profile',
        name: 'Profile',
        component: ProfileContent,
      },
      {
        path: 'profile-seamstresses',
        name: 'ProfileSeamstress',
        component: ProfileContentSeamstress,
      },
      {
        path: 'account',
        name: 'Account',
        component: AccountContent,
      },
      {
        path: 'order-detail/:orderNumber',
        name: 'OrderDetail',
        component: OrderDetail,
        props: true,
      },
    ],
  },
  {
    path: '/admin',
    name: 'AdminPanel',
    component: () => import('@/views/AdminView.vue'),
    meta: { requiresAuth: true, roles: ['ADMIN'] },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to, from, next) => {
  const store = useStore();
  const { requiresAuth, roles } = to.meta;

  if (requiresAuth) {
    if (!store.isAuthenticated) {
      // 1. Если маршрут требует авторизации, а пользователь не вошел в систему
      next({ name: 'login-clients' });
    } else {
      // 2. Пользователь вошел. Проверяем, есть ли у него нужная роль.
      const userRole = store.userData?.role;
      if (roles && Array.isArray(roles) && roles.length > 0 && !roles.includes(userRole)) {
        // 2.1. Роли не совпадают - отправляем на главную
        next({ name: 'home-figma' });
      } else {
        // 2.2. Все в порядке, доступ разрешен
        next();
      }
    }
  } else {
    // 3. Маршрут не требует авторизации
    next();
  }
})

export default router
