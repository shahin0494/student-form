Raihan:
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

function App() {
  const formik = useFormik({
    initialValues: {
      name: "",
      address: "",
      mobile: "",
      email: "",
      gender: "",
      dob: "",
      course: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .min(3, "Name must be at least 3 characters")
        .required("Name is required"),
      address: Yup.string().required("Address is required"),
      mobile: Yup.string()
        .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
        .required("Mobile number is required"),
      email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),
      gender: Yup.string().required("Gender is required"),
      dob: Yup.date().required("Date of Birth is required"),
      course: Yup.string().required("Course selection is required"),
    }),
    onSubmit: (values) => {
      alert(
        Data stored successfully!\n\nName: ${values.name}\nAddress: ${values.address}\nMobile: ${values.mobile}\nEmail: ${values.email}\nGender: ${values.gender}\nDOB: ${values.dob}\nCourse: ${values.course}
      );
    },
  });

  return (
    <div
      className="flex justify-center items-center min-h-screen bg-gray-100"
      style={{
        backgroundImage: "url('https://i.pinimg.com/736x/70/a8/c1/70a8c113294003abd56d85dc122fa8ab.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      <form
  onSubmit={formik.handleSubmit}
  className="bg-white p-5 shadow-lg rounded-xl w-[800px] my-5" // wider form
>
  <h1 className="text-2xl font-bold mb-6 text-center">
    HSS Registration Form
  </h1>

  {/* Grid Layout for Inputs */}
  <div className="grid grid-cols-2 gap-6">
    {/* Name */}
    <div className="input">
      <label className="block font-medium">Name</label>
      <input
        type="text"
        name="name"
        className="w-full border p-2 rounded"
        {...formik.getFieldProps("name")}
      />
      {formik.touched.name && formik.errors.name ? (
        <p className="text-red-500 text-sm">{formik.errors.name}</p>
      ) : null}
    </div>

    {/* Address */}
    <div className="input">
      <label className="block font-medium">Address</label>
      <textarea
        name="address"
        className="w-full border p-2 rounded"
        {...formik.getFieldProps("address")}
      />
      {formik.touched.address && formik.errors.address ? (
        <p className="text-red-500 text-sm">{formik.errors.address}</p>
      ) : null}
    </div>

    {/* Mobile */}
    <div className="input">
      <label className="block font-medium">Mobile</label>
      <input
        type="text"
        name="mobile"
        className="w-full border p-2 rounded"
        {...formik.getFieldProps("mobile")}
      />
      {formik.touched.mobile && formik.errors.mobile ? (
        <p className="text-red-500 text-sm">{formik.errors.mobile}</p>
      ) : null}
    </div>

    {/* Email */}
    <div className="input">
      <label className="block font-medium">Email</label>
      <input
        type="email"
        name="email"
        className="w-full border p-2 rounded"
        {...formik.getFieldProps("email")}
      />
      {formik.touched.email && formik.errors.email ? (
        <p className="text-red-500 text-sm">{formik.errors.email}</p>
      ) : null}
    </div>

    {/* Gender */}
    <div className="input">
      <label className="block font-medium">Gender</label>
      <select
        name="gender"
        className="w-full border p-2 rounded"
        {...formik.getFieldProps("gender")}
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>
      {formik.touched.gender && formik.errors.gender ? (
        <p className="text-red-500 text-sm">{formik.errors.gender}</p>
      ) : null}
    </div>

{/* DOB */}
    <div className="input">
      <label className="block font-medium">Date of Birth</label>
      <input
        type="date"
        name="dob"
        className="w-full border p-2 rounded"
        {...formik.getFieldProps("dob")}
      />
      {formik.touched.dob && formik.errors.dob ? (
        <p className="text-red-500 text-sm">{formik.errors.dob}</p>
      ) : null}
    </div>

    {/* Course (Full Width) */}
    <div className="input col-span-2">
      <label className="block font-medium">Course</label>
      <select
        name="course"
        className="w-full border p-2 rounded"
        {...formik.getFieldProps("course")}
      >
        <option value="">Select Course</option>
        <option value="Biology">Biology</option>
        <option value="Computer Science">Computer Science</option>
        <option value="Commerce">Commerce</option>
        <option value="Humanities">Humanities</option>
      </select>
      {formik.touched.course && formik.errors.course ? (
        <p className="text-red-500 text-sm">{formik.errors.course}</p>
      ) : null}
    </div>
  </div>

  {/* Buttons */}
  <div className="flex justify-between mt-6">
    <button
      type="submit"
      className="bg-green-500 text-white px-4 py-2 rounded"
    >
      Register
    </button>
    <button
      type="button"
      onClick={formik.handleReset}
      className="bg-red-500 text-white px-4 py-2 rounded"
    >
      Cancel
    </button>
  </div>
</form>

    </div>
  );
}

export default App;