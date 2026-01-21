import React from 'react';
import { Form, Input, InputNumber, Select, Button, Card, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

interface AddCaffeineItemProps {
  onItemAdded: () => void;
}

const AddCaffeineItem: React.FC<AddCaffeineItemProps> = ({ onItemAdded }) => {
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';
    
    try {
      const response = await fetch(`${backendUrl}/api/caffeine`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        message.success('Item added successfully!');
        form.resetFields();
        onItemAdded();
      }
    } catch (error) {
      message.error('Failed to add item');
    }
  };

  return (
    <Card title="Add New Item" size="small">
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="name" label="Item Name" rules={[{ required: true }]}>
          <Input placeholder="e.g. Cold Brew" />
        </Form.Item>

        <Form.Item name="caffeine" label="Caffeine (mg)" rules={[{ required: true }]}>
          <InputNumber style={{ width: '100%' }} min={0} />
        </Form.Item>

        <Form.Item name="category" label="Category" initialValue="drink">
          <Select>
            <Select.Option value="drink">Drink</Select.Option>
            <Select.Option value="food">Food</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" icon={<PlusOutlined />} block>
            Add to List
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default AddCaffeineItem;