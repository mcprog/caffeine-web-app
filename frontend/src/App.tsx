import React, { useState, useEffect, useCallback } from 'react';
import { Layout, Typography, ConfigProvider, theme } from 'antd';
import CaffeineList from './components/CaffeineList';
import AddCaffeineItem from './components/AddCaffeineItem';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

const App: React.FC = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';

  const fetchCaffeineData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`${backendUrl}/api/caffeine`);
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error("Failed to fetch:", error);
    } finally {
      setLoading(false);
    }
  }, [backendUrl]);

  useEffect(() => {
    fetchCaffeineData();
  }, [fetchCaffeineData]);

  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#6f4e37' } }}>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ background: '#6f4e37', padding: '0 20px' }}>
          <Title level={3} style={{ color: 'white', margin: '12px 0' }}>
            ☕ Caffeine Tracker
          </Title>
        </Header>
        
        <Layout>
          {/* Sidebar on the Left */}
          <Sider width={350} theme="light" style={{ padding: '24px', borderRight: '1px solid #f0f0f0' }}>
            <AddCaffeineItem onItemAdded={fetchCaffeineData} />
          </Sider>

          {/* Main Content Column */}
          <Content style={{ padding: '24px', background: '#fff' }}>
            <CaffeineList data={items} loading={loading} />
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default App;