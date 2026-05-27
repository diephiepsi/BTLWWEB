// src/global.tsx
import { Helmet } from 'umi';

export default function Global() {
  return (
    <Helmet>
      <title>Diễn đàn Hỏi Đáp Sinh Viên</title>
      <meta name="description" content="Nền tảng hỏi đáp học thuật cho sinh viên và giảng viên" />
      <link rel="icon" href="/favicon.ico" />
    </Helmet>
  );
}