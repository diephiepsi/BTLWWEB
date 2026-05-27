// src/pages/questions/[id].tsx
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Typography } from 'antd';
import { useParams } from 'umi';

const { Title } = Typography;

export default function QuestionDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <PageContainer title={`Câu hỏi #${id}`}>
      <Card>
        <Title level={3}>Chi tiết câu hỏi #{id}</Title>
        <p>Trang xem chi tiết câu hỏi + trả lời + bình luận sẽ làm sau...</p>
      </Card>
    </PageContainer>
  );
}