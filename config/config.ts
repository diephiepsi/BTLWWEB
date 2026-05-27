// config/config.ts
import { defineConfig } from 'umi';
import defaultSettings from './defaultSettings';
import routes from './routes';

export default defineConfig({
  hash: true,
  antd: {},
  dva: {
    hmr: true,
  },
  layout: {
    locale: true,
    ...defaultSettings,
  },
  locale: {
    default: 'vi-VN',
    antd: true,
    baseNavigator: false,
  },
  dynamicImport: {
    loading: '@ant-design/pro-layout/es/PageLoading',
  },
  targets: {
    ie: 11,
  },
  routes,
  theme: {
    'primary-color': defaultSettings.primaryColor,
    'border-radius-base': defaultSettings.borderRadiusBase,
  },
  title: false,
  ignoreMomentLocale: true,
  manifest: {
    basePath: '/',
  },
  fastRefresh: {},
  nodeModulesTransform: {
    type: 'none',
  },
  webpack5: {},
  exportStatic: {},

  define: {
    'process.env.UMI_APP_TITLE': 'UniBrain.vn',

    // Thông tin Diễn đàn
    APP_CONFIG_FORUM_NAME: 'Diễn đàn Hỏi Đáp Sinh Viên',
    APP_CONFIG_FORUM_DESCRIPTION: 'Nền tảng hỏi đáp học thuật cho sinh viên và giảng viên',

    // Thông tin Trường
    APP_CONFIG_TEN_TRUONG: 'Học viện Công nghệ Bưu chính Viễn thông',
    APP_CONFIG_TIEN_TO_TRUONG: 'PTIT',
    APP_CONFIG_TEN_TRUONG_VIET_TAT_TIENG_ANH: 'PTIT',
    APP_CONFIG_CO_QUAN_CHU_QUAN: 'Bộ Thông tin và Truyền thông',

    // Keycloak & URL
    APP_CONFIG_PREFIX_OF_KEYCLOAK_CLIENT_ID: 'ptit-',
    APP_CONFIG_URL_CONNECT: 'http://localhost:8000',
    APP_CONFIG_TITLE_CORE: 'Danh mục chung',
    APP_CONFIG_URL_CORE: 'http://localhost:8000',
    APP_CONFIG_PRIMARY_COLOR: '#1890ff',

    // IP & Server
    APP_CONFIG_IP_ROOT: 'http://localhost:8000/',
    APP_CONFIG_IP_NOTIF: 'http://localhost:8000/',
    APP_CONFIG_KEYCLOAK_AUTHORITY: 'http://localhost:8080/auth',

    // Phiên bản & Footer
    APP_CONFIG_APP_VERSION: '1.0.0',
  },
});