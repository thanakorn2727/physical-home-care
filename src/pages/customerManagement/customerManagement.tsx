import React, { useState } from "react";
import { Button, Col, Form, Input, Row } from "antd";
import { Link } from "react-router-dom";
import { SearchOutlined, PlusOutlined } from "@ant-design/icons";

import "../../index.css";
function CustomerManagement() {
  const [form] = Form.useForm();
  return (
    <div className="m-7">
      <div className="items-baseline mb-5">
        <h1 className="text-3xl font-bold">การจัดการข้อมูลคนไข้</h1>
        <p>สร้าง แก้ไข และจัดการข้อมูลคนไข้ทั้งหมด</p>
      </div>
      <Row>
        <Col span={24}>
          <Form
            form={form}
            name="basic"
            initialValues={{
              remember: true,
            }}
            autoComplete="off"
          >
            <Row justify="start" align="top" gutter={[10, 10]}>
              <div className="grid grid-flow-col grid-rows-4 gap-4">
                <div>
                <Col span={5}>
                  <Form.Item name={["name"]}>
                    <Input
                      size="large"
                      allowClear
                      className=" w-full text-subtitle"
                      placeholder="ค้นหาด้วยรหัสคนไข้หรือชื่อ"
                      prefix={
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx="9.16683"
                            cy="9.16671"
                            r="5.83333"
                            stroke="#000000"
                            stroke-width="2"
                          />
                          <path
                            d="M16.6665 16.6666L14.1665 14.1666"
                            stroke="#000000"
                            stroke-width="2"
                            stroke-linecap="round"
                          />
                        </svg>
                      }
                    />
                  </Form.Item>
                </Col>
                </div>
                <div>

                </div>
<Col span={19}>
                <div className="flex gap-2">
                  <div className="flex justify-start">
                    <div>
                      <Button type="primary" className="btn-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx="9.16683"
                            cy="9.16671"
                            r="5.83333"
                            stroke="white"
                            stroke-width="2"
                          />
                          <path
                            d="M16.6665 16.6666L14.1665 14.1666"
                            stroke="white"
                            stroke-width="2"
                            stroke-linecap="round"
                          />
                        </svg>
                        <span className="ml-[6px]">ค้นหา</span>
                      </Button>
                    </div>
                  </div>
                  <div className="justify-self-end">
                    <Button type="primary" icon={<PlusOutlined />}>
                      เพิ่มคนไข้ใหม่
                    </Button>
                  </div>
                </div>
              </Col>
              </div>

              
            </Row>
          </Form>
        </Col>
      </Row>
    </div>
  );
}
export default CustomerManagement;
