import React from "react";
import "../style/Header.css";
import { BookOutlined } from "@ant-design/icons";

const Header: React.FC = () => (
  <div className="header">
    <div className="header-title">
      <span className="header-icon"><BookOutlined /></span>
      Quản lý sách
    </div>
    <div className="header-desc">
      Quản lý, chỉnh sửa và cập nhật danh sách sách trong hệ thống
    </div>
  </div>
);

export default Header;