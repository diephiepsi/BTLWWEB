// src/pages/questions/ask.tsx
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Card, Form, Input, Select, Space, message } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { history } from 'umi';
import React from 'react';

const { TextArea } = Input;

export default function AskQuestion() {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log('Đăng câu hỏi:', values);
    message.success('Câu hỏi đã được đăng thành công!');
    history.push('/questions');
  };

  return (
    <PageContainer
      title="Đặt câu hỏi mới"
      subTitle="Hãy mô tả rõ vấn đề của bạn"
      extra={
        <Button icon={<ArrowLeftOutlined />} onClick={() => history.goBack()}>
          Quay lại
        </Button>
      }
    >
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ tags: [] }}
        >
          <Form.Item
            name="title"
            label="Tiêu đề câu hỏi"
            rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
          >
            <Input
              placeholder="Ví dụ: Cách kết nối React với Spring Boot REST API?"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="content"
            label="Nội dung chi tiết"
            rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}
          >
            <TextArea
              rows={12}
              placeholder="Mô tả chi tiết vấn đề, kèm mã nguồn nếu có..."
            />
          </Form.Item>

          <Form.Item
            name="tags"
            label="Tags (môn học / lĩnh vực)"
            rules={[{ required: true, message: 'Chọn ít nhất 1 tag' }]}
          >
            <Select
              mode="tags"
              placeholder="Nhập hoặc chọn tag (ví dụ: Java, React, Toán rời rạc...)"
              options={[
                { value: 'Java' }, { value: 'React' }, { value: 'Spring Boot' },
                { value: 'Database' }, { value: 'Frontend' }, { value: 'Backend' },
                { value: 'Toán' }, { value: 'Mạng máy tính' },
              ]}
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" size="large">
                Đăng câu hỏi
              </Button>
              <Button size="large" onClick={() => history.goBack()}>
                Hủy
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </PageContainer>
  );
}