// src/utils/ip.ts
const ipRoot = APP_CONFIG_IP_ROOT || 'http://localhost:8000/';

// URL chính
export const ip3 = ipRoot + 'slink';
export const baseUrl = ipRoot.replace(/\/$/, '');
export const API_BASE_URL = baseUrl + '/api';

// ====================== CÁC BIẾN ĐỂ FIX WARNING ======================

// Keycloak
export const keycloakAuthority = APP_CONFIG_KEYCLOAK_AUTHORITY || 'http://localhost:8080/auth';
export const keycloakClientID = APP_CONFIG_PREFIX_OF_KEYCLOAK_CLIENT_ID + 'forum';
export const keycloakTokenEndpoint = `${keycloakAuthority}/realms/master/protocol/openid-connect/token`;
export const keycloakUserInfoEndpoint = `${keycloakAuthority}/realms/master/protocol/openid-connect/userinfo`;
export const resourceServerClientId = 'forum-resource-server';

// Notification
export const ipNotif = APP_CONFIG_IP_ROOT || baseUrl;

// Role & User
export const currentRole = 'student';           // tạm mặc định, sau sẽ lấy từ user
export const oneSignalRole = 'student';

// IP Slink (dùng cho một số service cũ)
export const ipSlink = ip3;

// Các export khác
export const ipRootExport = ipRoot;

export default {
  ipRoot,
  ip3,
  baseUrl,
  API_BASE_URL,
  keycloakAuthority,
  keycloakClientID,
  keycloakTokenEndpoint,
  keycloakUserInfoEndpoint,
  resourceServerClientId,
  ipNotif,
  currentRole,
  oneSignalRole,
  ipSlink,
};