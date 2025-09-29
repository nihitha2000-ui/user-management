import React from "react";
import { Card, Avatar, Typography, Tooltip } from "antd";
import { EditOutlined, UserOutlined } from "@ant-design/icons";
import CustomButton from "../Button";
import ConfirmDeleteButton from "../ConfirmDeleteButton";
import "../../styles/UserCard.css";

const { Title, Text } = Typography;

export default function UserCard({ user, onEdit, onDelete }) {
  return (
    <div className="user-card">
      <Card className="user-card-inner" bordered={false}>
        <Avatar
          size={80}
          src={user.avatar}
          icon={<UserOutlined />}
          className="user-card-avatar"
        />
        <Title level={5} className="user-card-name">
          {user.first_name} {user.last_name}
        </Title>
        <Text className="user-card-email">{user.email}</Text>
      </Card>

      <div className="user-card-overlay">
        <div className="user-card-actions">
          <Tooltip title="Edit">
            <CustomButton
              text="Edit"
              color="primary"
              icon={<EditOutlined />}
              onClick={() => onEdit(user)}
            />
          </Tooltip>
          <ConfirmDeleteButton onConfirm={() => onDelete(user.id)} />
        </div>
      </div>
    </div>
  );
}