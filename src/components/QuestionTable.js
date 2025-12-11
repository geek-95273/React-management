import { Space, Table } from 'antd';
import React, { useState } from 'react';


const columns = [
    {
        title: '序号',
        dataIndex: 'id',
        key: 'id',
    },
    {
        title: '问题',
        dataIndex: 'question',
        key: 'question',
        render: (text) => <a>{text}</a>,
    },
    {
        title: '选项',
        dataIndex: 'options',
        key: 'options',
        render: (options) => options.join(', ')
    },
    {
        title: '答案',
        dataIndex: 'answer',
        key: 'answer',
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
    { key: '1', id: '1', question: '什么是React？', options: ['A. 一个库', 'B. 一个框架', 'C. 一个语言'], answer: 'A' },
    { key: '2', id: '2', question: 'React的生命周期函数有哪些？', options: ['A. componentDidMount', 'B. componentDidUpdate', 'C. componentWillUnmount'], answer: 'A' },
    { key: '3', id: '3', question: 'React的状态管理有哪些方式？', options: ['A. Redux', 'B. MobX', 'C. Context API'], answer: 'A' },
    { key: '4', id: '4', question: 'React的性能优化手段有哪些？', options: ['A. 代码分割', 'B. 懒加载', 'C. 服务器端渲染'], answer: 'A' },
    { key: '5', id: '5', question: 'React的路由管理有哪些方式？', options: ['A. React Router', 'B. Next.js', 'C. Reach Router'], answer: 'A' },
    { key: '6', id: '6', question: 'JSX的作用是什么？', options: ['A. 描述UI', 'B. 管理状态', 'C. 处理路由'], answer: 'A' },
    { key: '7', id: '7', question: 'useState的返回值包含什么？', options: ['A. state值和更新函数', 'B. reducer和dispatch', 'C. ref对象'], answer: 'A' },
    { key: '8', id: '8', question: 'useEffect适合处理哪类逻辑？', options: ['A. 副作用', 'B. 纯计算', 'C. 样式覆盖'], answer: 'A' },
    { key: '9', id: '9', question: 'React Router用于解决什么问题？', options: ['A. 路由管理', 'B. 状态管理', 'C. 样式管理'], answer: 'A' },
    { key: '10', id: '10', question: 'Ant Design Table的rowKey作用？', options: ['A. 唯一标识行', 'B. 设置列宽', 'C. 控制分页'], answer: 'A' },
    { key: '11', id: '11', question: '列表渲染时为什么需要key？', options: ['A. 提升Diff性能', 'B. 控制样式', 'C. 控制副作用'], answer: 'A' },
    { key: '12', id: '12', question: '如何处理组件间状态共享？', options: ['A. Context/状态提升', 'B. 直接修改DOM', 'C. 重复声明state'], answer: 'A' },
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
