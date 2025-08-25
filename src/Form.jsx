import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import bgImage from "./assets/i1.png";
import { useFormik } from 'formik';
import { signUpSchema } from './schemas';
import { Modal, Button } from "react-bootstrap";


export const initialValues = {
    name: "",
    address: "",
    phoneno: "",
    email: "",
    gender: "",
    dob: "",
    course: "",

}

function Form() {

    // modal

    const [show, setShow] = useState(false);
    const [submittedData, setSubmittedData] = useState(null);

    const handleClose = () => setShow(false);





    const formik = useFormik({
        initialValues: initialValues,

        validationSchema: signUpSchema,

        onSubmit: (values, action) => {
            console.log(values);
            setSubmittedData(values); // store form data
            setShow(true);            // open modal
            // action.resetForm();
        }
    })
    // console.log(formik.errors);


    return (
        <>
            <div
                className="d-flex align-items-center justify-content-center min-vh-100"
                style={{
                    backgroundImage: `url(${bgImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat"
                }}
            >
                <div

                    className="card shadow-lg p-4 rounded-4  bg-opacity-25 border-0"
                    style={{
                        maxWidth: "500px",
                        width: "100%",
                        backdropFilter: "blur(30px)",
                        WebkitBackdropFilter: "blur(10px)",
                        backgroundColor: "rgba(87, 173, 107, 0.33)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        color: "rgba(255, 255, 255, 0.86)"

                    }}
                >
                    <h2 className="text-center mb-4  fw-semibold">Admission Form <hr /></h2>
                    <form onSubmit={formik.handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Name</label>
                            <input type="text"
                                autoComplete='off'
                                name="name"
                                id="name"
                                className="form-control"
                                placeholder="Enter your name"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                            />
                            {
                                formik.errors.name && formik.touched.name ?
                                    <p className='text-danger'>{formik.errors.name}</p>
                                    : null}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Address</label>
                            <input
                                type="text"
                                autoComplete='off'
                                name="address"
                                id="address"
                                className="form-control"
                                placeholder="Enter your address"
                                value={formik.values.address}
                                onChange={formik.handleChange} />
                            {
                                formik.errors.address && formik.touched.address ?
                                    <p className='text-danger'>{formik.errors.address}</p>
                                    : null}
                        </div>


                        <div className="mb-3">
                            <label className="form-label">Mobile</label>
                            <input
                                type="text"
                                className="form-control"
                                autoComplete='off'
                                name="phoneno"
                                placeholder="Enter your mobile number"
                                value={formik.values.phoneno}
                                onChange={formik.handleChange} />
                            {
                                formik.errors.phoneno && formik.touched.phoneno ?
                                    <p className='text-danger'>{formik.errors.phoneno}</p>
                                    : null}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input type="email"
                                className="form-control"
                                autoComplete='off'
                                name="email"
                                id="email"
                                placeholder="Enter your email"
                                value={formik.values.email}
                                onChange={formik.handleChange} />
                            {
                                formik.errors.email && formik.touched.email ?
                                    <p className='text-danger'>{formik.errors.email}</p>
                                    : null}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Gender</label>
                            <select className="form-select"
                                name="gender"
                                value={formik.values.gender}
                                onChange={formik.handleChange}>
                                <option value="">--Select Gender--</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                
                            </select>
                            {
                                formik.errors.gender && formik.touched.gender ?
                                    <p className='text-danger'>{formik.errors.gender}</p>
                                    : null}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Date of Birth</label>
                            <input type="date" className="form-control"
                                name="dob"
                                value={formik.values.dob}
                                onChange={formik.handleChange} />
                            {
                                formik.errors.dob && formik.touched.dob ?
                                    <p className='text-danger'>{formik.errors.dob}</p>
                                    : null}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Course</label>
                            <select className="form-select"
                                name="course"
                                value={formik.values.course}
                                onChange={formik.handleChange}>
                                <option value="">--Select Course--</option>
                                <option value="Biology">Biology</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="Commerce">Commerce</option>
                                <option value="Humanities">Humanities</option>
                            </select>
                            {
                                formik.errors.course && formik.touched.course ?
                                    <p className='text-danger'>{formik.errors.course}</p>
                                    : null}
                        </div>

                        <div className="d-flex gap-3 mt-4">
                            <button type="submit" className="btn border-dark  flex-fill rounded-3">
                                Register
                            </button>
                            <button type="reset" className="btn btn-dark flex-fill rounded-3">
                                Cancel
                            </button>
                        </div>
                    </form>

                    
                    <Modal show={show} onHide={handleClose} centered
                    className="card shadow-lg p-4 rounded-4 text-dark bg-opacity-25 border-0"
                            style={{    
                            backdropFilter: "blur(30px)",
                                WebkitBackdropFilter: "blur(10px)",
                                backgroundColor: "rgba(87, 173, 107, 0.33)",
                                border: "1px solid rgba(255, 255, 255, 0.3)"
                            }}
                    >
                        <Modal.Header closeButton 
                        className="card shadow-lg p-4 rounded-4 text-dark bg-opacity-25 border-0"
                            style={{    
                            backdropFilter: "blur(30px)",
                                WebkitBackdropFilter: "blur(10px)",
                                backgroundColor: "rgba(87, 173, 107, 0.33)",
                                border: "1px solid rgba(255, 255, 255, 0.3)"
                            }}
                        >
                            <Modal.Title>Submitted Data</Modal.Title>
                        </Modal.Header>
                        <Modal.Body
                        className="card shadow-lg p-4 rounded-4 text-dark bg-opacity-25 border-0"
                            style={{    
                            backdropFilter: "blur(30px)",
                                WebkitBackdropFilter: "blur(10px)",
                                backgroundColor: "rgba(87, 173, 107, 0.33)",
                                border: "1px solid rgba(255, 255, 255, 0.3)"
                            }}
                            >
                            {submittedData && (
                                <ul className="list-group">
                                    <li className="list-group-item">Name: {submittedData.name}</li>
                                    <li className="list-group-item">Address: {submittedData.address}</li>
                                    <li className="list-group-item">Mobile: {submittedData.phoneno}</li>
                                    <li className="list-group-item">Email: {submittedData.email}</li>
                                    <li className="list-group-item">Gender: {submittedData.gender}</li>
                                    <li className="list-group-item">DOB: {submittedData.dob}</li>
                                    <li className="list-group-item">Course: {submittedData.course}</li>
                                </ul>
                            )}
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={handleClose}>
                                Close
                            </Button>
                        </Modal.Footer>
                    </Modal>
                </div>
            </div>

        </>
    )
}

export default Form