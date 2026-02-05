import { Form, Input, Button, Select, Radio, DatePicker, Switch, Checkbox, Table, message, Card, Modal, Space, Tooltip } from "antd";
import { useEffect, useState } from "react";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import "./BasicForm.css";
import dayjs from "dayjs";
import { useParams } from "react-router-dom";

const { Option } = Select;

const { confirm } = Modal;

const BasicForm = () => {


  const [form] = Form.useForm();
  const [tableData, setTableData] = useState([]);
  const [editingKey, setEditingKey] = useState(null);
  const [editingRecord, setEditingRecord] = useState(null);

  const { id } = useParams();

  useEffect(() => {
    if (id) {
      const data = JSON.parse(localStorage.getItem("userData")) || [];
      const record = data.find(item => item.key === Number(id));

      if (record) {
        setEditingRecord(record);
        setEditingKey(record.key);

        form.setFieldsValue({
          fullName: record.fullName,
          email: record.email,
          phoneNumber: record.phoneNumber,
          gender: record.gender,
          country: record.country,
          doj: record.doj ? dayjs(record.doj, "DD-MM-YYYY") : null,
          status: record.status,
          agree: record.agree
        });
      }
    }
  }, [id, form]);



  /* Load data from localStorage */

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("userData")) || [];
    setTableData(savedData);
  }, []);


  /* Submit Handler */
  const onFinish = async (values) => {
    try {
      const formattedValues = {
        ...values,
        doj: values.doj ? values.doj.format("DD-MM-YYYY") : null
      };
      if (editingKey) {
        const updateData = tableData.map((item) =>
          item.key === editingKey ? { ...item, ...formattedValues } : item
        );
        setTableData(updateData);
        localStorage.setItem("userData", JSON.stringify(updateData));
        message.success("User updated successfully!");
        setEditingKey(null);
        form.resetFields();

      } else {
        const newData = {
          key: Date.now(),
          ...formattedValues
        };
        const updateData = [...tableData, newData];
        setTableData(updateData);
        localStorage.setItem("userData", JSON.stringify(updateData));
        message.success("User created successfully!");
        form.resetFields();
      }

    } catch (error) {
      console.log(error);
      message.error("User Not Created!  Please try again.");
    }
  }
  /* Delete & Edit Handlers */


  const handleDelete = (key) => {
    const filteredData = tableData.filter((item) => item.key !== key);
    setTableData(filteredData);
    localStorage.removeItem("userData", JSON.stringify(filteredData));
    message.success("Record deleted successfully!");
  }

  const handleEdit = (key) => {
    const record = tableData.find((item) => item.key === key);
    form.setFieldsValue({
      fullName: record.fullName,
      email: record.email,
      phoneNumber: record.phoneNumber,
      gender: record.gender,
      country: record.country,
      doj: record.doj ? dayjs(record.doj, "DD-MM-YYYY") : null,
      status: record.status,
      agree: record.agree
    });
    setEditingKey(key);
  };





  const showDeleteConfirm = (key) => {
    confirm({
      title: "Are you sure you want to delete this record?",
      okText: "Yes",
      okType: "danger",
      cancelText: "No",
      onOk() {
        handleDelete(key);
      },
      onCancel() {
        console.log("Cancel");
      }
    });
  };

  const handleReset = () => {
    form.resetFields();
    setEditingKey(null);
  };




  /* Table Columns */

  const columns = [
    {
      title: "Action",
      dataIndex: "action",
      render: (_, record) => (
        <Space size="middle">
          <Tooltip title="Delete">
            <DeleteOutlined
              style={{ color: "red", fontSize: "18px", cursor: "pointer" }}
              onClick={() => showDeleteConfirm(record.key)}
            />
          </Tooltip>&nbsp;

          <Tooltip title="Edit">
            <EditOutlined
              style={{ color: "blue", fontSize: "18px", cursor: "pointer" }}
              onClick={() => handleEdit(record.key)}
            />
          </Tooltip>
        </Space>
      )
    },
    { title: "Name", dataIndex: "fullName" },
    { title: "Email", dataIndex: "email" },
    { title: "Phone", dataIndex: "phoneNumber" },
    { title: "Gender", dataIndex: "gender" },
    { title: "Country", dataIndex: "country" },
    { title: "Joining Date", dataIndex: "doj" },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => (
        <span style={{ color: status ? "green" : "red" }}>
          {status ? "Active" : "Inactive"}
        </span>
      )
    }
  ];


  return (
    <div className="page-container">
      <Card className="form-card">
        <h1>User Registration</h1>

        <Form layout="vertical" form={form} onFinish={onFinish}>
          <div className="form-grid">

            <Form.Item
              label="Full Name"
              name="fullName"
              rules={[{ required: true, message: "Enter Full Name" }]}
            >
              <Input placeholder="John Doe" autoComplete="name" />
            </Form.Item>

            <Form.Item
              label="Phone "
              name="phoneNumber"
              rules={[
                { required: true, message: "Enter phone number" },
                { pattern: /^[0-9]{10}$/, message: "Enter valid 10 digit number" }
              ]}
            >
              <Input placeholder="9876543210" autoComplete="tel" />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true },
                { type: "email", message: "Enter valid email" }
              ]}
            >
              <Input placeholder="example@mail.com" autoComplete="email" />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Password is required" },
                { min: 6, message: "Minimum 6 characters" }
              ]}
            >
              <Input.Password placeholder="******" autoComplete="new-password" />
            </Form.Item>

            <Form.Item
              label="Country"
              name="country"
              rules={[{ required: true }]}
            >
              <Select placeholder="Select country">
                <Option value="India">India</Option>
                <Option value="USA">USA</Option>
                <Option value="UK">UK</Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="Date of Joining"
              name="doj"
              rules={[{ required: true }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item
              label="Gender"
              name="gender"
              rules={[{ required: true }]}
            >
              <Radio.Group>
                <Radio value="Male">Male</Radio>
                <Radio value="Female">Female</Radio>
                <Radio value="Other">Other</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              label="Status"
              name="status"
              rules={[{ required: true }]}
            >
              <Switch
                checkedChildren="ON"
                unCheckedChildren="OFF" />
            </Form.Item>

            <Form.Item
              name="agree"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value
                      ? Promise.resolve()
                      : Promise.reject("Accept terms & conditions")
                }
              ]}
            >
              <Checkbox>I agree to terms & conditions</Checkbox>
            </Form.Item>

          </div>

          <div className="btn-group">
            <Button type="primary" htmlType="submit">
              {editingKey ? "Update" : "Save"}
            </Button>
            <Button danger onClick={() => handleReset()}>
              Reset
            </Button>
          </div>
        </Form>


      </Card>

      <Card className="table-card">
        <h1>User Data</h1>

        <div className="table-responsive">
          <Table
            columns={columns}
            dataSource={tableData}
            scroll={{ x: "max-content" }}
          />
        </div>
      </Card>

    </div>
  );
};

export default BasicForm;
