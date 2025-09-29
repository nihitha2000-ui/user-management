import React from "react";
import { Modal, Form, Input } from "antd";
import { Formik } from "formik";
import { userSchema } from "../../validation/userSchema";
import { isFieldRequired } from "../../utils/formUtils";

export default function UserModal({ open, onClose, onSubmit, initialValues }) {
  const defaultValues = initialValues || {
    first_name: "",
    last_name: "",
    email: "",
    avatar: "",
  };

  return (
    <Formik
      enableReinitialize
      initialValues={defaultValues}
      validationSchema={userSchema}
      onSubmit={(values, { resetForm }) => {
        onSubmit(values);
        resetForm();
      }}
    >
      {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
        <Modal
          title={initialValues ? "Edit User" : "Create User"}
          open={open}
          onOk={handleSubmit}
          onCancel={onClose}
          okText="Submit"
          cancelText="Cancel"
          destroyOnHidden
        >
          <Form layout="vertical">
            {["first_name", "last_name", "email", "avatar"].map((field) => (
              <Form.Item
                key={field}
                label={
                  field === "first_name"
                    ? "First Name"
                    : field === "last_name"
                    ? "Last Name"
                    : field === "email"
                    ? "Email"
                    : "Profile Image Link"
                }
                required={isFieldRequired(userSchema, field)}
                validateStatus={touched[field] && errors[field] ? "error" : ""}
                help={touched[field] && errors[field]}
              >
                <Input
                  name={field}
                  value={values[field]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={`Enter ${field.replace("_", " ")}`}
                />
              </Form.Item>
            ))}
          </Form>
        </Modal>
      )}
    </Formik>
  );
}