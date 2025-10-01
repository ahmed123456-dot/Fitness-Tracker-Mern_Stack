import React, { useEffect, useState } from "react";
import { getworkout } from "../../api/workout";
import { deleteprogress, getprogress } from "../../api/progress";
import { getProfile } from "../../api/auth";
import logo from './img/logo/logo.png';

const AdminAllProgress = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const workoutsPerPage = 6;
    const [myProgress, setMyProgress] = useState([]); 
       const [collapsed, setCollapsed] = useState(false);
           const [youuser, setyouUser] = useState([]);
           useEffect(() => {
               getProfile()
                   .then((res) => setyouUser(res.data.user))
                   .catch((err) => {
                       console.error(err);
                   });
           }, []);
    // ✅ Renamed to avoid conflict

    const fetchProgress = async () => {
        try {
            const resp = await getprogress(); // ✅ Call actual API
            setMyProgress(resp.data);
        } catch (error) {
            console.log("Error fetching workouts:", error);
        }
    };

    useEffect(() => {
        fetchProgress();
    }, []);

    const filtered = myProgress.filter(
        (w) =>
            w.goal?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            w.bmiCategory?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const indexOfLast = currentPage * workoutsPerPage;
    const indexOfFirst = indexOfLast - workoutsPerPage;
    const currentItems = filtered.slice(indexOfFirst, indexOfLast);
    const totalPages = Math.ceil(filtered.length / workoutsPerPage);

    const handleEdit = (id) => alert(`Edit workout ID: ${id}`);
   const handleDelete = async (id) => {
                   const confirmed = window.confirm('Are you sure you want to delete this User?');
                   if (!confirmed) return;
           
                   try {
                       const res = await deleteprogress(id);
                       alert(res.data.message);
                       fetchProgress(); // refresh history
                   } catch (error) {
                       alert(error.response?.data?.message || 'Failed to delete progress');
                       console.error(error);
                   }
               };

    return (
        <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif' }}>
      {/* Sidebar */}
     <div style={{
                    width: collapsed ? '100px' : '250px',
                    background: '#1f2937',
                    color: '#fff',
                    padding: '20px 10px',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: '0.3s',
                    minHeight: '100vh'
                }}>
    
    
                    <aside className="single_sidebar_widget search_widget">
    
                        <div className="form-tittle">
                            <div className="row">
                                <div className="col-lg-12 col-md-10 col-sm-10">
                                    <div className="section-tittle ">
                                        <div className="logo">
                                            <a href="index.html">
                                                <img src={logo} alt="" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
    
    
                    </aside>
                    <hr />
                    <aside className="single_sidebar_widget post_category_widget">
                        <div className="form-tittle">
                            <div className="row">
                                <div className="col-lg-12 col-md-10 col-sm-10">
                                    <div className="section-tittle ">
                                        <span className='' style={{ fontSize: '25px', fontWeight: 'bold', }}>Admin Pages</span>
                                        <h2 ></h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                       
                        <ul className="list cat-list " style={{ marginLeft: '20px' }}>
                            <li>
                                <a href="/Admin/Dashboard" className="d-flex justify-content-start">
                                    <i style={{ fontSize: '20px', color: 'white' }} className="fas fa-tachometer-alt my-2 mb-4 me-4"></i>
                                    <p className="m" style={{ fontSize: '20px', color: 'white', fontWeight: 'bold' }}>Dashboard</p>
    
                                </a>
                            </li>
                            <li >
                                <a href="/Admin/Allusers" className="d-flex justify-content-start">
                                    <i style={{ fontSize: '20px', color: 'white' }} className="fas fa-user my-2 mb-4 me-4"></i>
                                    <p className="m" style={{ fontSize: '20px', color: 'white', fontWeight: 'bold' }}>All Users</p>
    
                                </a>
                            </li>
                            <li>
                                <a href="/Admin/Allworkouts" className="d-flex justify-content-start">
                                    <i style={{ fontSize: '20px', color: 'white' }} className="fas fa-dumbbell my-2 mb-4 me-4"></i>
                                    <p className="m" style={{ fontSize: '20px', color: 'white', fontWeight: 'bold' }}>All Workouts</p>
    
                                </a>
                            </li>
                            <li>
                                <a href="/Admin/AllNutrition" className="d-flex justify-content-start">
                                    <i style={{ fontSize: '20px', color: 'white' }} className="fas fa-drumstick-bite my-2 mb-4 me-4"></i>
                                    <p className="m" style={{ fontSize: '20px', color: 'white', fontWeight: 'bold' }}>All Nutritions</p>
    
                                </a>
                            </li>
                            <li>
                                <a href="/Admin/AllProgress" className="d-flex justify-content-start">
                                    <i style={{ fontSize: '20px', color: 'skyblue' }} className="fas fa-chart-line my-2 mb-4 me-4"></i>
                                    <p className="m" style={{ fontSize: '20px', color: 'skyblue', fontWeight: 'bold' }}>All Progress</p>
    
                                </a>
                            </li>
                            <li>
                                <a href="/Admin/Profile" className="d-flex justify-content-start">
                                    <i style={{ fontSize: '20px', color: 'white' }} className="fas fa-chart-line my-2 mb-4 me-4"></i>
                                    <p className="m" style={{ fontSize: '20px', color: 'white', fontWeight: 'bold' }}>Your Profile</p>
    
                                </a>
                            </li>
                          
    
    
    
                        </ul>
                    </aside>
                    <hr />
    
    
                </div>
    
                {/* Main Content */}
                <div style={{ flexGrow: 1, overflowY: 'auto', padding: '30px' }}>
                    <p>Pages / <strong> All Progress</strong> </p>
                    <div style={{ justifyContent: 'space-between', display: 'flex' }}>
                        <p style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '20px', textTransform: 'uppercase', alignContent: 'center', alignItems: 'center' }}>All Progress</p>
                        <div style={{ justifyContent: 'end', display: 'flex' }}>
                            <form class="d-flex me-4" role="search" style={{ alignContent: 'center', alignItems: 'center' }}>
                                <input class="form-control me-2 " type="search" placeholder="Search" aria-label="Search" style={{ width: '150px', padding: '20px', fontSize: '12px', }}
                                    value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                <button class="" type="submit" style={{ backgroundColor: 'red', padding: '10px', border: 'none', fontSize: '12px' }}>                            <i className="ti-search" /></button>
    
                            </form>
                            {(youuser || youuser === null) && (
                                <img
                                    style={{ width: '80px', height: '80px', borderRadius: '100px' }} src={youuser?.profilePicture || "https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE="}
                                    alt="Profile"
                                />
                            )}
                        </div></div>
                        
                    <hr style={{ borderColor: 'black' }} />
                    <div className="container mt-5  ">
    
                        <div className="section-tittle">
                            <span>All Nutrition</span>
                            <div style={{ justifyContent: 'space-between', display: 'flex' }}>
                                <h2 className="me-4"> All Users Progress..!</h2>
                                <div className="mb-4">
    
                                </div>
    
                            </div>
                        </div>


            <div className="table-responsive">
                <table className="table table-hover table-bordered table-striped shadow-sm">
                    <thead className="table-dark text-center py-5 my-5 p-4" style={{ fontSize: '15px', textTransform: 'uppercase' }}>
                        <tr>
                            <th>#</th>
                            <th>Goal</th>
                            <th>BMI Category</th>
                            <th>BMI</th>
                            <th>Height</th>
                            <th>Weight</th>
                            <th>Body Fat %</th>
                            <th>Date</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="p-5" style={{ fontSize: '15px', alignContent: 'center', alignItems: 'center' }}>
                        {currentItems.length > 0 ? (
                            currentItems.map((w, idx) => (
                                <tr key={w._id || w.id} className="align-middle text-center " >
                                    <td><img style={{ width: '50px', height: '50px',borderRadius:'20px' }} src={w.progressImage} alt="" /></td>
                                    <td>{w.goal}</td>
                                    <td>{w.bmiCategory}</td>
                                    <td>{w.bmi}
                                        <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'crimson' }}>bmi</span>

                                    </td>
                                    <td>{w.height}</td>
                                    <td>{w.weight}</td>
                                    <td>  {(w.bodyFatPercentage / w.weight * 100).toFixed(2)}
                                        <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'crimson' }}>%</span>
                                    </td>
                                    <td>{new Date(w.date).toLocaleDateString()}</td>

                                    <td>
                                        <a
                                            className="mr-2"
                                            style={{
                                                width: '70%',

                                                color: 'crimson',
                                                padding: '10px',
                                                borderRadius: '5px',
                                                border: 'none',
                                                fontSize: '16px',
                                                fontWeight: 'bold'
                                            }}
                                          onClick={() => handleDelete(w._id)}
                                        >
                                            Delete..!
                                        </a>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="9" className="text-center text-muted">
                                    No Progress found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>


            <nav className="blog-pagination justify-content-center d-flex mt-5">
                <ul className="pagination justify-content-center">
                    <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                        <button
                            className="page-link"
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        >
                            <i className="ti-angle-left" />
                        </button>
                    </li>

                    {[...Array(totalPages)].map((_, idx) => (
                        <li
                            key={idx}
                            className={`page-item ${currentPage === idx + 1 ? "active" : ""}`}
                        >
                            <button className="page-link" onClick={() => setCurrentPage(idx + 1)}>
                                {idx + 1}
                            </button>
                        </li>
                    ))}

                    <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                        <button
                            className="page-link"
                            onClick={() =>
                                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                            }
                        >
                            <i className="ti-angle-right" />
                        </button>
                    </li>
                </ul>
            </nav>


        </div>
        </div>
        </div>



    );
};
const SidebarItem = ({ icon, label, collapsed }) => (
  <div style={{ display: 'flex', alignItems: 'center', padding: '10px 5px', cursor: 'pointer' }}>
    <i className={`bi ${icon}`} style={{ fontSize: '18px', marginRight: collapsed ? 0 : '10px' }}></i>
    {!collapsed && <span style={{ fontSize: '16px' }}>{label}</span>}
  </div>
);

// Log Box Component
const LogBox = ({ title, items }) => (
  <div style={{ flex: '1 1 300px', background: '#fafafa', padding: '15px', border: '1px solid #ddd' }}>
    <h3 style={{ fontSize: '16px', fontWeight: 'bold' }}>{title}</h3>
    <ul>
      {items.map((item, i) => (
        <li key={i} style={{ fontSize: '14px', marginTop: '5px' }}>{item}</li>
      ))}
    </ul>
  </div>
 
);

export default AdminAllProgress;
