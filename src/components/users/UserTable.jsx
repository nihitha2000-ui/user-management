import React from "react";
import { Table, Space, Tooltip } from "antd";
import { EditOutlined } from "@ant-design/icons";
import CustomButton from "../Button";
import ConfirmDeleteButton from "../ConfirmDeleteButton";

export default function UserTable({ users, onEdit, onDelete }) {
  const columns = [
    {
      title: "Avatar",
      dataIndex: "avatar",
      width: 80,
      render: (avatar) => (
        <img
          src={avatar}
          alt="avatar"
          width={40}
          height={40}
          loading="lazy"
          style={{ borderRadius: "50%", objectFit: "cover" }}
        />
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      ellipsis: true,
      width: 220,
    },
    {
      title: "First Name",
      dataIndex: "first_name",
      ellipsis: true,
      width: 150,
    },
    {
      title: "Last Name",
      dataIndex: "last_name",
      ellipsis: true,
      width: 150,
    },
    {
      title: "Action",
      fixed: "right",
      width: 220,
      render: (_, record) => (
        <Space size="middle" wrap>
          <Tooltip title="Edit">
            <CustomButton
              text="Edit"
              color="primary"
              icon={<EditOutlined />}
              onClick={() => onEdit(record)}
            />
          </Tooltip>
          <ConfirmDeleteButton onConfirm={() => onDelete(record.id)} />
        </Space>
      ),
    },
  ];

  return (
    <div
      style={{
        overflowX: "auto",
        background: "#fff",
        borderRadius: 8,
        padding: 8,
      }}
    >
      <Table
        rowKey="id"
        dataSource={users}
        columns={columns}
        pagination={false}
        scroll={{ x: 800 }}
      />
    </div>
  );
}