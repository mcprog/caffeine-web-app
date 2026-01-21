import React from 'react';
import { List, Avatar, Tag, Typography } from 'antd';
import { CoffeeOutlined, ExperimentOutlined } from '@ant-design/icons';

interface Item {
  id: number;
  name: string;
  category: string;
  caffeine: number;
}

const CaffeineList: React.FC<{ data: Item[]; loading: boolean }> = ({ data, loading }) => {
  return (
    <List
      loading={loading}
      itemLayout="horizontal"
      dataSource={data}
      renderItem={(item) => (
        <List.Item
          extra={
            <Typography.Text strong style={{ fontSize: '1.2rem' }}>
              {item.caffeine} mg
            </Typography.Text>
          }
        >
          <List.Item.Meta
            avatar={
              <Avatar 
                style={{ backgroundColor: item.category === 'drink' ? '#6f4e37' : '#d2691e' }}
                icon={item.category === 'drink' ? <CoffeeOutlined /> : <ExperimentOutlined />} 
              />
            }
            title={item.name}
            description={
              <Tag color={item.category === 'drink' ? 'blue' : 'orange'}>
                {item.category.toUpperCase()}
              </Tag>
            }
          />
        </List.Item>
      )}
    />
  );
};

export default CaffeineList;