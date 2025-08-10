import React, { useState } from "react";
import "../assets/css/DoctorManagement.css";
import { FaEdit, FaTrash, FaPlus, FaSearch } from "react-icons/fa";

const DoctorManagement = () => {
  const [doctors, setDoctors] = useState([
    { id: 1, name: "BS. Nguyễn Văn A", isOnDuty: true },
    { id: 2, name: "BS. Trần Thị B", isOnDuty: false },
    { id: 3, name: "BS. Lê Văn C", isOnDuty: true },
  ]);
  const [newDoctorName, setNewDoctorName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [editDoctorId, setEditDoctorId] = useState(null);
  const [editDoctorName, setEditDoctorName] = useState("");

  const handleAddDoctor = () => {
    if (!newDoctorName.trim()) return;
    const newDoctor = {
      id: Date.now(),
      name: newDoctorName.trim(),
      isOnDuty: Math.random() > 0.5,
    };
    setDoctors([...doctors, newDoctor]);
    setNewDoctorName("");
  };

  const handleSearch = () => {
    if (!searchTerm.trim()) return;
    const filtered = doctors.filter((doc) =>
      doc.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setDoctors(filtered);
  };

  const handleResetSearch = () => {
    // reset về danh sách ban đầu (ở đây hardcoded, bạn nên lưu danh sách gốc trong state khác)
    setDoctors([
      { id: 1, name: "BS. Nguyễn Văn A", isOnDuty: true },
      { id: 2, name: "BS. Trần Thị B", isOnDuty: false },
      { id: 3, name: "BS. Lê Văn C", isOnDuty: true },
    ]);
    setSearchTerm("");
  };

  const handleDelete = (id) => {
    setDoctors(doctors.filter((doc) => doc.id !== id));
  };

  const handleEdit = (doctor) => {
    setEditDoctorId(doctor.id);
    setEditDoctorName(doctor.name);
  };

  const handleUpdate = () => {
    setDoctors(
      doctors.map((doc) =>
        doc.id === editDoctorId ? { ...doc, name: editDoctorName } : doc
      )
    );
    setEditDoctorId(null);
    setEditDoctorName("");
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div className="doctor-mgmt-container">
        <h2 className="doctor-mgmt-title">Quản lý bác sĩ</h2>
        <p className="doctor-mgmt-total">
          Tổng số bác sĩ: <strong>{doctors.length}</strong>
        </p>

        <div className="doctor-mgmt-actions-top">
          <input
            type="text"
            value={newDoctorName}
            onChange={(e) => setNewDoctorName(e.target.value)}
            placeholder="Nhập tên để thêm bác sĩ"
          />
          <button onClick={handleAddDoctor} title="Thêm bác sĩ">
            <FaPlus />
          </button>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm bác sĩ"
          />
          <button onClick={handleSearch} title="Tìm kiếm">
            <FaSearch />
          </button>
          <button onClick={handleResetSearch} title="Xem tất cả">
            🗘
          </button>
        </div>

        <ul className="doctor-mgmt-list">
          {doctors.map((doctor) => (
            <li key={doctor.id} className="doctor-mgmt-item">
              {editDoctorId === doctor.id ? (
                <>
                  <input
                    value={editDoctorName}
                    onChange={(e) => setEditDoctorName(e.target.value)}
                  />
                  <button onClick={handleUpdate}>Lưu</button>
                </>
              ) : (
                <>
                  <span>
                    {doctor.name}{" "}
                    <span
                      className={`doctor-mgmt-status-dot ${
                        doctor.isOnDuty ? "green" : "red"
                      }`}
                      title={doctor.isOnDuty ? "Đang trực" : "Không trực"}
                    ></span>
                  </span>
                  <div className="doctor-mgmt-actions">
                    <button onClick={() => handleEdit(doctor)}>
                      <FaEdit />
                    </button>
                    <button onClick={() => handleDelete(doctor.id)}>
                      <FaTrash />
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DoctorManagement;
