// src/app.tsx
import Footer from '@/components/Footer';
import RightContent from '@/components/RightContent';
import { notification } from 'antd';
import type { RequestConfig, RunTimeLayoutConfig } from 'umi';
import { getIntl, getLocale, history } from 'umi';
import type { ResponseError } from 'umi-request';
import ErrorBoundary from './components/ErrorBoundary';
import NotAccessible from './pages/exception/403';
import NotFoundContent from './pages/exception/404';
import type { IInitialState } from './services/base/typing';
import './styles/global.less';

export const initialStateConfig = {
  loading: <div style={{ padding: 24 }}>Đang tải...</div>,
};

export async function getInitialState(): Promise<IInitialState> {
  return {
    currentUser: undefined,
    permissionLoading: false,
  };
}

export const request: RequestConfig = {
  errorHandler: (error: ResponseError) => {
    const { messages } = getIntl(getLocale());
    notification.error({
      message: 'Lỗi kết nối',
      description: error.message || 'Đã xảy ra lỗi, vui lòng thử lại sau',
    });
  },
  timeout: 10000,
};

export const layout: RunTimeLayoutConfig = () => {
  return {
    rightContentProps: { children: <RightContent /> },
    footerRender: () => <Footer />,

    // ==================== ẨN HEADER MẶC ĐỊNH ====================
    headerRender: false,           // ← Xóa hoàn toàn header trên cùng
    title: false,
    logo: false,

    // Logo UniBrain ở Sidebar
    menuHeaderRender: () => (
      <div
        style={{
          fontSize: '26px',
          fontWeight: 'bold',
          color: '#0a66c2',
          padding: '16px 0',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          cursor: 'pointer',
        }}
        onClick={() => history.push('/')}
      >
        🧠 UniBrain.vn
      </div>
    ),

    menu: {
      locale: false,
      defaultOpenAll: true,
    },

    // Menu Sidebar
    menuDataRender: () => [
      { path: '/', name: 'Trang chủ', icon: 'HomeOutlined' },
      { path: '/questions', name: 'Câu hỏi', icon: 'QuestionCircleOutlined' },
      { path: '/questions/ask', name: 'Đặt câu hỏi', icon: 'EditOutlined' },
      { path: '/tags', name: 'Tags', icon: 'TagsOutlined' },
      { path: '/users', name: 'Thành viên', icon: 'UserOutlined' },
      {
        path: '/admin',
        name: 'Quản trị',
        icon: 'SettingOutlined',
        access: 'canManage',
        children: [
          { path: '/admin/posts', name: 'Quản lý bài đăng' },
          { path: '/admin/users', name: 'Quản lý người dùng' },
        ],
      },
    ],

    layoutConfig: {
      hideFooter: ['/questions/[id]'],
    },
  };
};