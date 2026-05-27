// config/routes.ts
export default [
  {
    path: '/',
    redirect: '/questions',
  },
  {
    path: '/questions',
    name: 'Câu hỏi',
    component: './questions/index',
    icon: 'QuestionCircleOutlined',
  },
  {
    path: '/questions/ask',
    name: 'Đăng câu hỏi',
    component: './questions/ask',
    icon: 'EditOutlined',
    hideInMenu: true,           // chỉ hiện khi vào trực tiếp
  },
  {
    path: '/questions/:id',
    name: 'Chi tiết câu hỏi',
    component: './questions/[id]',
    hideInMenu: true,
  },
  {
    path: '/tags',
    name: 'Tags',
    component: './tags/index',
    icon: 'TagsOutlined',
  },
  {
    path: '/admin',
    name: 'Quản trị',
    icon: 'SettingOutlined',
    access: 'canManage',
    routes: [
      {
        path: '/admin',
        redirect: '/admin/posts',
      },
      {
        path: '/admin/posts',
        name: 'Quản lý bài đăng',
        component: './admin/posts',
      },
      {
        path: '/admin/users',
        name: 'Quản lý người dùng',
        component: './admin/users',
      },
    ],
  },
  // Giữ lại các route user và exception
  {
    path: '/user',
    routes: [
      { path: '/user/login', component: './user/login' },
      { path: '/user/register', component: './user/register' },
    ],
  },
  {
    path: '/exception',
    routes: [
      { path: '/exception/403', component: './exception/403' },
      { path: '/exception/404', component: './exception/404' },
      { path: '/exception/500', component: './exception/500' },
    ],
  },
  {
    path: '/*',
    component: './exception/404',
  },
];