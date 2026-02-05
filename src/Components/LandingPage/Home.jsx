import React, { useEffect } from 'react'
import { BrowserRouter, useNavigate, NavLink, Route, Routes } from 'react-router-dom'
import Props1 from '../PropsExample/Props1.jsx'
import Props from '../PropsExample/Props.jsx'
import StateExample1 from '../StateExample/StateExample1.jsx'
import './Home.css'
import BasicForm from '../BasicForm/BasicForm.jsx'
import { Button, Table, Tooltip, } from 'antd'
import UseEffect from '../UseEffect/UseEffect.jsx'
import UserPost from '../UseEffect/UserPost.jsx'
import ListExample from '../ListExample/ListExample.jsx'
import UseContext from '../useContext/UseContext.jsx'
import Counter from '../CustomeHooks/Counter.jsx'
import UseRefExa1 from '../UseRef/UseRefExa1.jsx'
import { EditOutlined } from "@ant-design/icons";
import UseCallBack from '../UseCallBack/UseCallBack.jsx'
import UseMemo from '../UseCallBack/UseMemo.jsx'
import UseCustome from '../CustomeHooks/UseCustome.jsx'
import UseSearch from '../UseSearch/UseSearch.jsx'
import StoreRedux from '../Redux/StoreRedux.jsx'
import CrudRedux from '../Redux/CrudRedux.jsx'

const HomeContent = () => {

  const navigate = useNavigate();

  const tabeldata = JSON.parse(localStorage.getItem("userData"))

  const handleEdit = (id) => {
    navigate(`/basic-form/${id}`);
  }

  const columns = [
    { title: "Name", dataIndex: "fullName" },
    { title: "Email", dataIndex: "email" },
    { title: "Phone", dataIndex: "phoneNumber" },
    { title: "Gender", dataIndex: "gender" },
    { title: "Country", dataIndex: "country" },
    {
      title: "Joining Date",
      dataIndex: "doj",
      render: (doj) =>
        doj || "NA"
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => (
        <span style={{ color: status ? "green" : "red" }}>
          {status ? "Active" : "Inactive"}
        </span>
      )
    },
    {
      title: "Action",
      dataIndex: "action",
      render: (_, record) => (
        <Tooltip title="Edit">
          <EditOutlined
            style={{ color: "blue", fontSize: "18px", cursor: "pointer" }}
            onClick={() => handleEdit(record.key)}
          />
        </Tooltip>
      )
    }
  ];


  return (
    <div>
      <h1>Users Data</h1>

      <div className='tabel-card'>
        <Table
          columns={columns}
          dataSource={tabeldata}
          scroll={{ x: "max-content" }}
        />
      </div>

      {/*  <div className='anima-card' >
        <div className="box"></div>
        <div className="box1"></div>
      </div> */}

    </div>

  )
}



const Home = () => {
  return (
    <div>

      <BrowserRouter>


        <div className='header-container'>
          <div className='header-top'>
            <h2>AXESS TECHNOLOGY</h2>
          </div>

          <div>
            <nav >
              <ul className='nav-ul'>
                <li className='nav-li'>
                  <NavLink to='/' >Home</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/props'>Props</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/props1'>Props1</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/state'>State</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/basic-form'>Form</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/use-effect'>UseEffect</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/user-data'>Users</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/list'>List</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/use-context'>Context</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/custome-hook'>Custome-Hook</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/use-ref'>UseRef</NavLink>
                </li>
                 <li className='nav-li'>
                  <NavLink to='/use-back'>CallBack</NavLink>
                </li>
                  <li className='nav-li'>
                  <NavLink to='/use-memo'>Memo</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/use-search'>Search</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/redux'>Redux</NavLink>
                </li>
                <li className='nav-li'>
                  <NavLink to='/add-user'>Add User</NavLink>
                </li>
              </ul>
            </nav>
          </div>


        </div>


        <Routes>
          <Route path='/' element={<HomeContent />} />
          <Route path='/props' element={<Props />} />
          <Route path='/props1' element={<Props1 />} />
          <Route path='/state' element={<StateExample1 />} />
          <Route path='/basic-form' element={<BasicForm />} />
          <Route path='/basic-form/:id' element={<BasicForm />} />
          <Route path='/use-effect' element={<UseEffect />} />
          <Route path='/user-data' element={<UserPost />} />
          <Route path='/list' element={<ListExample />} />
          <Route path='/use-context' element={<UseContext />} />
          <Route path='/custome-hook' element={<Counter />} />
          <Route path='/use-ref' element={<UseRefExa1 />} />
          <Route path='/use-back' element={<UseCallBack />} />
          <Route path='/use-memo' element={<UseMemo />} />
          <Route path='/use-search' element={<UseSearch />} />
          <Route path='/redux' element={<StoreRedux />} />
          <Route path='/add-user' element={<CrudRedux />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default Home