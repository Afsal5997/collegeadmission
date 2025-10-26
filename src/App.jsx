import './App.css'
import React, { useState } from "react";

function AdmissionForm() {
  const [formData, setFormData] = useState({
    studentName: "",
    email: "",
    collegeName: "",
    course: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Student Name : ${formData.studentName}\n` +
      `Email : ${formData.email}\n` +
      `College Name : ${formData.collegeName}\n` +
      `Course : ${formData.course}\n` +
      `Address : ${formData.address}\n`
    );
  };

  const handleClear = () => {
    setFormData({
      studentName: "",
      email: "",
      collegeName: "",
      course: "",
      address: "",
    });
  };

  return (
    <div className="row">
      <div className="col-4"></div>
      <div className="col-4">
        <div className="container mt-5 pb-5 forcolor2 rounded rounded-5">
          <h2 className="text-center mb-4">College Admission Form</h2>
          <form className="card p-4 shadow forcolor" onSubmit={handleSubmit}>
            
            <div className="mb-3">
              <label className="form-label">Student Name</label>
              <input
                type="text"
                className="form-control"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">College Name</label>
              <input
                type="text"
                className="form-control"
                name="collegeName"
                value={formData.collegeName}
                onChange={handleChange}
                placeholder="Enter college name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Course</label>
              <input
                type="text"
                className="form-control"
                name="course"
                value={formData.course}
                onChange={handleChange}
                placeholder="Enter desired course"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Address</label>
              <textarea
                className="form-control"
                name="address"
                rows="3"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your address"
                required
              ></textarea>
            </div>

            <div className="d-flex justify-content-center">
              <button type="submit" className="btn btn-success me-3">
                Submit
              </button>
              <button
                type="button"
                className="btn btn-warning"
                onClick={handleClear}
              >
                Clear
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="col-4"></div>
    </div>
  );
}

export default AdmissionForm;
