import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, Typography, Button, Descriptions } from 'antd';

const { Title, Text } = Typography;

function parseQuery(search) {
  const params = new URLSearchParams(search);
  const obj = {};
  for (const [key, value] of params.entries()) {
    obj[key] = value;
  }
  return obj;
}

const statusMap = {
  success: {
    title: 'Giao dịch thành công',
    message: 'Cảm ơn bạn đã thanh toán. Đơn hàng của bạn đang được xử lý.',
    color: '#52c41a',
  },
  fail: {
    title: 'Giao dịch thất bại',
    message: 'Thanh toán không thành công. Vui lòng thử lại hoặc liên hệ hỗ trợ.',
    color: '#ff4d4f',
  },
  processing: {
    title: 'Đang xử lý',
    message: 'Đơn hàng của bạn đang được xử lý.',
    color: '#faad14',
  },
};

export default function PaymentResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const query = parseQuery(location.search);

  const status =
    query.success === 'true' ? 'success' : query.success === 'false' ? 'fail' : 'processing';
  const statusInfo = statusMap[status];

  return (
    <div
      style={{
        minHeight: '80vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Inter, Arial, sans-serif',
      }}
    >
      <Card
        style={{
          maxWidth: 480,
          width: '100%',
          borderRadius: 18,
          boxShadow: '0 4px 32px 0 rgba(74,105,226,0.10)',
          border: `1.5px solid ${statusInfo.color}`,
          padding: 0,
        }}
        bodyStyle={{ padding: 32, paddingBottom: 24 }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Title
            level={2}
            style={{ marginTop: 16, color: statusInfo.color, fontWeight: 800, letterSpacing: 0.5 }}
          >
            {statusInfo.title}
          </Title>
          <Text type="secondary" style={{ fontSize: 16, color: '#222', fontWeight: 500 }}>
            {statusInfo.message}
          </Text>
        </div>
        <Descriptions
          column={1}
          bordered
          size="middle"
          labelStyle={{
            width: 160,
            background: '#f0f6ff',
            color: statusInfo.color,
            fontWeight: 600,
            fontSize: 15,
          }}
          contentStyle={{ fontWeight: 500, fontSize: 15, color: '#232321', background: '#fff' }}
          style={{ borderRadius: 12, overflow: 'hidden', marginBottom: 16 }}
        >
          <Descriptions.Item label="Order ID">{query.orderId}</Descriptions.Item>
          <Descriptions.Item label="Order Number">{query.orderNumber}</Descriptions.Item>
          <Descriptions.Item label="Số tiền">{query.amount} VND</Descriptions.Item>
          <Descriptions.Item label="Trạng thái đơn hàng">{query.orderStatus}</Descriptions.Item>
          <Descriptions.Item label="Trạng thái thanh toán">{query.paymentStatus}</Descriptions.Item>
          <Descriptions.Item label="Mã giao dịch">{query.txnRef}</Descriptions.Item>
          <Descriptions.Item label="Mã phản hồi">{query.responseCode}</Descriptions.Item>
          <Descriptions.Item label="Thông báo">
            {decodeURIComponent(query.message || '')}
          </Descriptions.Item>
        </Descriptions>
        <div style={{ display: 'flex', gap: 14, marginTop: 32, justifyContent: 'center' }}>
          <Button
            type="primary"
            size="large"
            style={{
              background: statusInfo.color,
              borderColor: statusInfo.color,
              fontWeight: 700,
              minWidth: 140,
              borderRadius: 8,
            }}
            onClick={() => navigate('/')}
          >
            Về trang chủ
          </Button>
          <Button
            size="large"
            style={{
              color: statusInfo.color,
              borderColor: statusInfo.color,
              fontWeight: 700,
              minWidth: 140,
              borderRadius: 8,
              background: '#fff',
            }}
            onClick={() => navigate('/account/orders')}
          >
            Xem đơn hàng
          </Button>
        </div>
      </Card>
    </div>
  );
}
