import React from "react";
import { Popconfirm, Tooltip } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import CustomButton from "./Button";

export default function ConfirmDeleteButton({ onConfirm }) {
  return (
    <Popconfirm
      title="Are you sure you want to delete this user?"
      okText="Yes"
      cancelText="No"
      okType="danger"
      onConfirm={onConfirm}
    >
      <Tooltip title="Delete">
        <CustomButton text="Delete" color="danger" icon={<DeleteOutlined />} />
      </Tooltip>
    </Popconfirm>
  );
}