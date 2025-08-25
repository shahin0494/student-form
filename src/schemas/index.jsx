import * as Yup from "yup"

export const signUpSchema = Yup.object({
    name : Yup.string().min(2).max(25).required("Plese enter your name"),
    address : Yup.string().min(2).required("Address is required"),
    phoneno :  Yup.string() .matches(/^[0-9]{10}$/).required("Mobile number is required"),
    email : Yup.string().email().required("Plese enter your name"),
     gender: Yup.string().required("Gender is required"),
     dob: Yup.date().required("Date of Birth is required"),
     course : Yup.string().required("Course selection is required"),


})