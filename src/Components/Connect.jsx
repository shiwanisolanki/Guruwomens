import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Header from '../MainPart/Header';
import Subbanner from '../Subbanner';
import Footer from '../MainPart/Footer';

const Connect = () => {
  let [FormData, setFormData] = useState({
    uname: "",
    umobile: "",
    uemail: "",
    umessage: "",
    ID: ""
  });

  let [userData, setUserData] = useState([]);

  // Input change handler
  let getData = (event) => {
    let name = event.target.name;
    let value = event.target.value;
    setFormData({ ...FormData, [name]: value });
  };

  // Delete handler
  let deleteData = (indexNumber) => {
    let updatedList = userData.filter((v, i) => i !== indexNumber);
    setUserData(updatedList);
    toast.success("Data deleted successfully");
  };

  // Load selected record into form for update
  let updateData = (indexNumber) => {
    let selectedData = userData[indexNumber];
    setFormData({
      uname: selectedData.uname,
      umobile: selectedData.umobile,
      uemail: selectedData.uemail,
      umessage: selectedData.umessage,
      ID: indexNumber
    });
  };

  // Submit handler for add/update
  let handleSubmit = (event) => {
    event.preventDefault();

    if (FormData.ID === "") {
      // Check for duplicate mobile/email
      let checkData = userData.filter(
        (v) => v.uemail === FormData.uemail || v.umobile === FormData.umobile
      );

      if (checkData.length > 0) {
        toast.error("Mobile or email already exists");
      } else {
        setUserData([...userData, { ...FormData }]);
        toast.success("Form submitted successfully");
      }
    } else {
      // Update
      let editIndex = FormData.ID;
      let updatedList = [...userData];
      updatedList[editIndex] = {
        uname: FormData.uname,
        umobile: FormData.umobile,
        uemail: FormData.uemail,
        umessage: FormData.umessage
      };
      setUserData(updatedList);
      toast.success("Data updated successfully");
    }

    // Reset form
    setFormData({
      uname: "",
      umobile: "",
      uemail: "",
      umessage: "",
      ID: ""
    });
  };

  return (
    <>
      <ToastContainer />
      <Header />
      <Subbanner
        imageSrc="/assets/images/CONTACT-banner.jpg"
        heading="Contact - Hospital Locator"
        paragraph="Explore memories and events captured at our clinic."
      />

      <div className="container py-5">
        <div className="row">
          <div className="col-3">
            <form onSubmit={handleSubmit}>
              <div>
                <label>Name</label>
                <input type="text" name="uname" value={FormData.uname} onChange={getData} className="form-control" required />
              </div>
              <div>
                <label>Mobile</label>
                <input type="text" name="umobile" value={FormData.umobile} onChange={getData} className="form-control" required />
              </div>
              <div>
                <label>Email</label>
                <input type="email" name="uemail" value={FormData.uemail} onChange={getData} className="form-control" required />
              </div>
              <div>
                <label>Message</label>
                <input type="text" name="umessage" value={FormData.umessage} onChange={getData} className="form-control" required />
              </div>
              <div className="mt-3">
                <button type="submit" className="btn btn-primary w-100">
                  {FormData.ID === "" ? "Send Message" : "Update Message"}
                </button>
              </div>
            </form>
          </div>

          <div className="col-9">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Mobile</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {userData.length > 0 ? (
                  userData.map((v, i) => (
                    <tr key={i}>
                      <th>{i + 1}</th>
                      <td>{v.uname}</td>
                      <td>{v.umobile}</td>
                      <td>{v.uemail}</td>
                      <td>{v.umessage}</td>
                      <td>
                        <button className="btn btn-danger btn-sm me-2" onClick={() => deleteData(i)}>Delete</button>
                        <button className="btn btn-warning btn-sm" onClick={() => updateData(i)}>Update</button>
                      </td>
                    </tr>
                  ))
                  
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">No Data</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Connect;
