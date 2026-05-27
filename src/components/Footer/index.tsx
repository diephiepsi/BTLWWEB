// src/components/Footer/index.tsx
import { GithubOutlined } from '@ant-design/icons';
import { DefaultFooter } from '@ant-design/pro-layout';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <DefaultFooter
      copyright={`${currentYear} © All rights reserved`}
      links={[
        {
          key: 'github',
          title: <GithubOutlined />,
          href: 'https://github.com/nvnhan/base-web-umi',
          blankTarget: true,
        },
      ]}
    />
  );
}