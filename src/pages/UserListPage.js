// src/pages/UserListPage.jsx
import React, { useEffect, useState, useMemo } from "react";
import {
  Button,
  Input,
  Pagination,
  Switch,
  Alert,
  Row,
  Col,
  Typography,
  Segmented,
  Empty,
  message,
} from "antd";
import { AppstoreOutlined, BarsOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { getUsers, addUser, editUser, removeUser } from "../redux/userSlice";
import Loader from "../components/Loader";
import UserTable from "../components/users/UserTable.jsx";
import UserCard from "../components/users/UserCard";
import UserModal from "../components/users/UserModal.jsx";

const { Title } = Typography;

export default function UserListPage() {
  const dispatch = useDispatch();
  const { list, loading, error, totalPages } = useSelector((state) => state.users);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [isCardView, setIsCardView] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editUserData, setEditUserData] = useState(null);

  const [messageApi, contextHolder] = message.useMessage();

  // Fetch users
  useEffect(() => {
    dispatch(getUsers(page));
  }, [dispatch, page]);

  // Optimized search
  const filteredUsers = useMemo(
    () =>
      list.filter(
        (u) =>
          u.first_name.toLowerCase().includes(search.toLowerCase()) ||
          u.last_name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      ),
    [list, search]
  );

  // Submit handler
  const handleSubmit = async (values) => {
    try {
      if (editUserData) {
        await dispatch(editUser({ id: editUserData.id, data: values })).unwrap();
        messageApi.success("User updated successfully");
      } else {
        await dispatch(addUser(values)).unwrap();
        messageApi.success("User created successfully");
      }
      setModalOpen(false);
    } catch (err) {
      messageApi.error(err || "Failed to save user");
    }
  };

  // Delete handler with confirmation
  const handleDelete = async (id) => {
    try {
      await dispatch(removeUser(id)).unwrap();
      message.success("User deleted successfully");
    } catch {
      message.error("Failed to delete user");
    }
  };


  return (
    <div style={{ padding: 16 }}>
      {contextHolder}

      {/* Header Row */}
      <Title level={4} style={{ marginBottom: 16 }}>
        Users
      </Title>

      {/* Toolbar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        {/* Left: Segmented toggle */}
        <Segmented
          options={[
            { label: "Table", value: "table", icon: <AppstoreOutlined /> },
            { label: "Card", value: "card", icon: <BarsOutlined /> },
          ]}
          value={isCardView ? "card" : "table"}
          onChange={(val) => setIsCardView(val === "card")}
        />

        {/* Right: Search + Create User */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Input.Search
            placeholder="Search users..."
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 200 }}
          />
          <Button
            type="primary"
            onClick={() => {
              setEditUserData(null);
              setModalOpen(true);
            }}
          >
            Create User
          </Button>
        </div>
      </div>


      {/* Error State */}
      {error && (
        <Alert
          type="error"
          message="Failed to load users"
          description={error}
          showIcon
          closable
          style={{ marginBottom: 16 }}
        />
      )}

      {/* Data States */}
      {loading ? (
        <Loader />
      ) : filteredUsers.length === 0 ? (
        <Empty description="No users found" style={{ margin: "40px 0" }} />
      ) : isCardView ? (
        <Row gutter={[16, 16]}>
          {filteredUsers.map((u) => (
            <Col key={u.id} xs={24} sm={12} md={8} lg={6}>
              <UserCard
                user={u}
                onEdit={(user) => {
                  setEditUserData(user);
                  setModalOpen(true);
                }}
                onDelete={handleDelete}
              />
            </Col>
          ))}
        </Row>
      ) : (
        <UserTable
          users={filteredUsers}
          onEdit={(user) => {
            setEditUserData(user);
            setModalOpen(true);
          }}
          onDelete={handleDelete}
        />
      )}

      {/* Pagination */}
      {filteredUsers.length > 0 && (
        <Pagination
          current={page}
          total={totalPages * 10}
          onChange={(p) => setPage(p)}
          style={{ marginTop: 20, textAlign: "center" }}
          responsive
        />
      )}

      {/* Modal */}
      <UserModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initialValues={editUserData}
        loading={loading}
      />
    </div>
  );
}
