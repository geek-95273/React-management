import { Space, Table } from 'antd';
import React, { useState } from 'react';
const columns = [
    {
        title: '日期',
        dataIndex: 'date',
        key: 'date',
    },
    {
        title: '用户名',
        dataIndex: 'name',
        key: 'name',
        render: (text) => <a>{text}</a>,
    },
    {
        title: '密码',
        dataIndex: 'password',
        key: 'password',
    },
    {
        title: '操作',
        key: 'action',
        render: (_, record) => (
            <Space size="middle">
                <a>编辑</a>
                <a>删除</a>
            </Space>
        ),
    },
];
const data = [
    { key: '1', password: '123456', name: '张三', date: '2025-09-11' },
    { key: '2', password: '123456', name: '李四', date: '2025-09-11' },
    { key: '3', password: '123456', name: '王五', date: '2025-09-11' },
    { key: '4', password: '123456', name: '赵六', date: '2025-09-12' },
    { key: '5', password: '123456', name: '孙七', date: '2025-09-12' },
    { key: '6', password: '123456', name: '周八', date: '2025-09-12' },
    { key: '7', password: '123456', name: '吴九', date: '2025-09-13' },
    { key: '8', password: '123456', name: '郑十', date: '2025-09-13' },
    { key: '9', password: '123456', name: '钱十一', date: '2025-09-13' },
    { key: '10', password: '123456', name: '冯十二', date: '2025-09-14' },
    { key: '11', password: '123456', name: '陈十三', date: '2025-09-14' },
    { key: '12', password: '123456', name: '褚十四', date: '2025-09-14' },
];

const App = () => {
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 5,
        total: data.length,
    });

    const handleChange = (nextPagination, filters, sorter, extra) => {
        setPagination((prev) => ({
            ...prev,
            current: nextPagination.current,
            pageSize: nextPagination.pageSize,
        }));
        console.log('params', nextPagination, filters, sorter, extra);
    };

    return (
        <Table
            columns={columns}
            dataSource={data}
            pagination={{
                ...pagination,
                showSizeChanger: false,
                position: ['bottomLeft'],
            }}
            onChange={handleChange}
        />
    );
};
export default App;
