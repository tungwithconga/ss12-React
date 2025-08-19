import React from "react";

interface User {
  fullName: string;
  gender: string;
  birthDate: string;
  email: string;
  address: string;
}

const user: User = {
  fullName: "Nguyễn Văn A",
  gender: "Nam",
  birthDate: "06/03/2024",
  email: "nva@gmail.com",
  address: "Thanh Xuân, Hà Nội",
};

const UserInfo: React.FC = () => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", width: "400px" }}>
      <h2 style={{ textAlign: "center" }}>Thông tin cá nhân</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        <li>
          <strong>Họ và tên:</strong> {user.fullName}
        </li>
        <li>
          <strong>Giới tính:</strong> {user.gender}
        </li>
        <li>
          <strong>Ngày sinh:</strong> {user.birthDate}
        </li>
        <li>
          <strong>Email:</strong> {user.email}
        </li>
        <li>
          <strong>Địa chỉ:</strong> {user.address}
        </li>
      </ul>
    </div>
  );
};

export default UserInfo;
