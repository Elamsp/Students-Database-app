import React, { useState } from 'react';
import './App.css';

function App() {
  const [sid, setsid] = useState(null);
  const [alldata, setalldata] = useState(null);
  const [databyid, setdatabyid] = useState(null);
  const [sname, setsname] = useState('');
  const [smarks, setsmarks] = useState(null);
  const [sage, setsage] = useState(null);
  const [scourse, setscourse] = useState(null);

  const [upddata, setupddata] = useState(null);

  const [create, setcreate] = useState(false);
  const [byid, setbyid] = useState(false);
  const [all, setall] = useState(false);
  const [update, setupdate] = useState(false);
  const [del, setdele] = useState(false);

  function creating() {
    setcreate(true);
    setbyid(false);
    setall(false);
    setupdate(false);
    setdele(false);
  }

  function studentbyid() {
    setbyid(true);
    setcreate(false);
    setall(false);
    setupdate(false);
    setdele(false);
  }

  async function allstudents() {
    setall(true);
    setcreate(false);
    setbyid(false);
    setupdate(false);
    setdele(false);

    const api = import.meta.env.VITE_BASE_URL + "students/getAllStudents";
    const res = await fetch(api);
    const data = await res.json();
    console.log(data);

    setalldata(data.data);
  }

  function updatemarks() {
    setupdate(true);
    setcreate(false);
    setbyid(false);
    setall(false);
    setdele(false);
  }

  function delstudent() {
    setdele(true);
    setcreate(false);
    setbyid(false);
    setall(false);
    setupdate(false);
  }

  async function handledelete(e) {
    e.preventDefault();

    const api = import.meta.env.VITE_BASE_URL + `students/deletestudent/${sid}`;
    const options = {
      method: "DELETE"
    };

    const res = await fetch(api, options);
    const data = await res.json();
    console.log(data);
  }

  async function handlestudentbyid(e) {
    e.preventDefault();

    const api = import.meta.env.VITE_BASE_URL + `students/getstudentbyid/${sid}`;
    const res = await fetch(api);
    const data = await res.json();
    console.log(data);

    setdatabyid(data.data);
  }

  async function handlecreate(e) {
    e.preventDefault();

    const api = import.meta.env.VITE_BASE_URL + 'students/createstudent';
    const studentdata = {
      name: sname,
      studentId: Number(sid),
      age: Number(sage),
      course: scourse,
      marks: Number(smarks)
    };
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(studentdata)
    };

    const res = await fetch(api, options);
    const data = await res.json();
    console.log(data);
  }

  async function handleupdate(e) {
    e.preventDefault();

    const api = import.meta.env.VITE_BASE_URL + `students/updatestudent/${sid}`;
    const updatedata = {
      marks: Number(upddata)
    };
    const options = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedata)
    };

    const res = await fetch(api, options);
    const data = await res.json();
    console.log(data);
  }

  return (
    <div className="app-container">
      <h1 className="app-title">Student Management System</h1>

      <div className="nav-bar">
        <button onClick={allstudents}>All Students</button>
        <button onClick={creating}>Create Student</button>
        <button onClick={studentbyid}>Student by ID</button>
        <button onClick={updatemarks}>Update Marks</button>
        <button onClick={delstudent}>Delete Student</button>
      </div>

      {all && (
        <div className="student-list">
          <h2>All Students</h2>
          {alldata && alldata.map((x, idx) => (
            <div className="student-card" key={idx}>
              <span><strong>ID:</strong> {x.studentId}</span>
              <span><strong>Name:</strong> {x.name}</span>
              <span><strong>Age:</strong> {x.age}</span>
              <span><strong>Course:</strong> {x.course}</span>
              <span><strong>Marks:</strong> {x.marks}</span>
            </div>
          ))}
        </div>
      )}

      {update && (
        <form onSubmit={handleupdate}>
          <h2>Update Marks</h2>
          <input type="text" placeholder="Enter student ID" onChange={(e) => setsid(Number(e.target.value))} />
          <input type="text" placeholder="Enter student marks" onChange={(e) => setupddata(Number(e.target.value))} />
          <button type="submit">Submit</button>
        </form>
      )}

      {byid && (
        <form onSubmit={handlestudentbyid}>
          <h2>Find Student by ID</h2>
          <input type="text" placeholder="Enter student ID" onChange={(e) => setsid(Number(e.target.value))} />
          <button type="submit">Submit</button>
        </form>
      )}

      {create && (
        <form onSubmit={handlecreate}>
          <h2>Create Student</h2>
          <input type="text" placeholder="Enter student ID" onChange={(e) => setsid(Number(e.target.value))} />
          <input type="text" placeholder="Enter student name" onChange={(e) => setsname(e.target.value)} />
          <input type="text" placeholder="Enter student age" onChange={(e) => setsage(e.target.value)} />
          <input type="text" placeholder="Enter Course (MERN, JAVA, DA, PYTHON)" onChange={(e) => setscourse(e.target.value)} />
          <input type="text" placeholder="Enter student marks" onChange={(e) => setsmarks(e.target.value)} />
          <button type="submit">Submit</button>
        </form>
      )}

      {del && (
        <form className="delete-form" onSubmit={handledelete}>
          <h2>Delete Student</h2>
          <input type="text" placeholder="Enter student ID" onChange={(e) => setsid(Number(e.target.value))} />
          <button type="submit">Delete</button>
        </form>
      )}

      {byid && databyid && (
        <div className="single-result">
          <span>Name: {databyid.name}</span>
          <span>Age: {databyid.age}</span>
          <span>Course: {databyid.course}</span>
          <span>Marks: {databyid.marks}</span>
        </div>
      )}
    </div>
  );
}

export default App;