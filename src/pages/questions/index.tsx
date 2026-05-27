// src/pages/questions/index.tsx
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Card, Input, Tag, List, Avatar, Space, Typography } from 'antd';
import { PlusOutlined, LikeOutlined, MessageOutlined, EyeOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { history } from 'umi';

const { Search } = Input;
const { Title, Text } = Typography;

const mockQuestions = [
  {
    id: 1,
    title: "Làm sao để hiểu rõ khái niệm Dependency Injection trong Spring Boot?",
    content: "Mình đang học Spring Boot...",
    author: "Nguyễn Văn A",
    avatar: "",
    faculty: "CNTT",
    votes: 24,
    answers: 8,
    views: 342,
    tags: ["Java", "Spring Boot", "Backend"],
    time: "2 giờ trước",
  },
  {
    id: 2,
    title: "React Hook hay Class Component? Nên dùng cái nào năm 2026?",
    content: "Em đang phân vân...",
    author: "Trần Thị B",
    avatar: "",
    faculty: "CNTT K21",
    votes: 15,
    answers: 12,
    views: 289,
    tags: ["React", "Frontend"],
    time: "5 giờ trước",
  },
];

export default function QuestionsPage() {
  const [searchText, setSearchText] = useState('');

  return (
    <PageContainer
      title="Diễn đàn Hỏi Đáp"
      subTitle="Học viện Công nghệ Bưu chính Viễn thông"
      extra={[
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => history.push('/questions/ask')}
          size="large"
        >
          Đặt câu hỏi
        </Button>,
      ]}
    >
      <Card>
        <Search
          placeholder="Tìm kiếm câu hỏi..."
          allowClear
          enterButton="Tìm"
          size="large"
          onChange={(e) => setSearchText(e.target.value)}
          style={{ marginBottom: 24 }}
        />

        <List
          itemLayout="vertical"
          size="large"
          dataSource={mockQuestions}
          renderItem={(item) => (
            <List.Item
              key={item.id}
              actions={[
                <Space>
                  <LikeOutlined /> {item.votes}
                </Space>,
                <Space>
                  <MessageOutlined /> {item.answers}
                </Space>,
                <Space>
                  <EyeOutlined /> {item.views}
                </Space>,
              ]}
              extra={<Text type="secondary">{item.time}</Text>}
            >
              <List.Item.Meta
                avatar={<Avatar src={item.avatar} />}
                title={
                  <a onClick={() => history.push(`/questions/${item.id}`)} style={{ cursor: 'pointer' }}>
                    {item.title}
                  </a>
                }
                description={
                  <Space>
                    <Text strong>{item.author}</Text>
                    <Text type="secondary">• {item.faculty}</Text>
                  </Space>
                }
              />
              <div style={{ marginTop: 8 }}>
                {item.tags.map((tag) => (
                  <Tag color="blue" key={tag} style={{ marginRight: 8 }}>
                    {tag}
                  </Tag>
                ))}
              </div>
            </List.Item>
          )}
        />
      </Card>
    </PageContainer>
  );
}