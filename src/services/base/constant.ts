// src/services/base/constant.ts
import { type Login } from './typing';

// Configuration variables from environment
declare const APP_CONFIG_FORUM_NAME: string | undefined;
declare const APP_CONFIG_PREFIX_OF_KEYCLOAK_CLIENT_ID: string | undefined;
declare const APP_CONFIG_URL_CONNECT: string | undefined;
declare const APP_CONFIG_TITLE_CORE: string | undefined;
declare const APP_CONFIG_URL_CORE: string | undefined;
declare const APP_CONFIG_FORUM_DESCRIPTION: string | undefined;
declare const APP_CONFIG_TEN_TRUONG: string | undefined;
declare const APP_CONFIG_TIEN_TO_TRUONG: string | undefined;
declare const APP_CONFIG_TEN_TRUONG_VIET_TAT_TIENG_ANH: string | undefined;
declare const APP_CONFIG_PRIMARY_COLOR: string | undefined;

/**
 * Enum Module cho Diễn đàn
 */
export enum EModuleKey {
  FORUM = 'forum',
  CORE = 'core',
  CONNECT = "CONNECT",
}

/**
 * Giá trị mặc định
 */
const DEFAULT_URL = 'http://localhost:8000';

/**
 * Cấu hình Module
 */
export const AppModules: Record<EModuleKey, Login.TModule> = {
  [EModuleKey.FORUM]: {
    title: APP_CONFIG_FORUM_NAME || 'Diễn đàn Hỏi Đáp Sinh Viên',
    clientId: `${APP_CONFIG_PREFIX_OF_KEYCLOAK_CLIENT_ID || 'ptit-'}forum`,
    url: APP_CONFIG_URL_CONNECT || DEFAULT_URL,
    icon: 'forum.svg',
  },

  [EModuleKey.CORE]: {
    title: APP_CONFIG_TITLE_CORE || 'Danh mục chung',
    clientId: `${APP_CONFIG_PREFIX_OF_KEYCLOAK_CLIENT_ID || 'ptit-'}core`,
    url: APP_CONFIG_URL_CORE || DEFAULT_URL,
    icon: 'core.svg',
  },
};

/** Thông tin Diễn đàn */
export const forumConfig = {
  name: APP_CONFIG_FORUM_NAME || 'Diễn đàn Hỏi Đáp Sinh Viên',
  description: APP_CONFIG_FORUM_DESCRIPTION || 'Nền tảng hỏi đáp học thuật',
};

/** Thông tin Trường */
export const unitName = APP_CONFIG_TEN_TRUONG || 'Học viện Công nghệ Bưu chính Viễn thông';
export const unitPrefix = APP_CONFIG_TIEN_TO_TRUONG || 'PTIT';
export const tenTruongVietTatTiengAnh = APP_CONFIG_TEN_TRUONG_VIET_TAT_TIENG_ANH || 'PTIT';

/** Cấu hình Keycloak */
export const keycloakPrefix = APP_CONFIG_PREFIX_OF_KEYCLOAK_CLIENT_ID || 'ptit-';

/** URL mặc định */
export const landingUrl = APP_CONFIG_URL_CONNECT || DEFAULT_URL;   // ← Đã sửa

/** Các config chung */
export const primaryColor = APP_CONFIG_PRIMARY_COLOR || '#1890ff';
export const DEFAULT_AVATAR = '/default-avatar.png';

export const PAGE_SIZE_OPTIONS = ['10', '20', '50', '100'];

/** Vote */
export const VoteType = {
  UP: 1,
  DOWN: -1,
} as const;

/** Trạng thái bài đăng */
export const PostStatus = {
  OPEN: 'open',
  CLOSED: 'closed',
} as const;

/** Định dạng file */
export enum EDinhDangFile {
  IMAGE = 'image',
  VIDEO = 'video',
  DOCUMENT = 'document',
  PDF = 'pdf',
  UNKNOWN = 'unknown',
}

export default {
  AppModules,
  forumConfig,
  unitName,
  unitPrefix,
  landingUrl,
  primaryColor,
  DEFAULT_AVATAR,
  PAGE_SIZE_OPTIONS,
  VoteType,
  PostStatus,
};