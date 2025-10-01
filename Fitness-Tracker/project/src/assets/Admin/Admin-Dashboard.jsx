import React, { use, useEffect, useState } from "react";
import moment from "moment";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import { getworkout } from "../../api/workout";
import { getProfile, getusers } from "../../api/auth";
import { getnutrition } from "../../api/nutrition";
import { getprogress } from "../../api/progress";
import logo from './img/logo/logo.png'


const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff6f61"];
const workoutTypes = ['Strength', 'Cardio', 'Flexibility', 'Balance'];
const nutritionTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
const progressTypes = ['Lose Weight', 'Gain Muscle', 'Maintain'];

const AdminDashboard = () => {
  const [myWorkout, setWorkout] = useState([]);
  const [mynutrition, setNutrition] = useState([]);
  const [weeklyWorkoutByType, setWeeklyWorkoutByType] = useState([]);
  const [weeklyNutritionByType, setWeeklyNutritionByType] = useState([]);
  const [user, setUser] = useState([]);
  const [youuser, setyouUser] = useState([]);
  const [myprogress, setProgress] = useState([]);
  const [weeklyProgressByType, setWeeklyProgressByType] = useState([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    getProfile()
      .then((res) => setyouUser(res.data.user))
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const getWorkouts = async () => {
    try {
      const resp = await getworkout();
      setWorkout(resp.data || []);
    } catch (error) {
      console.error('Error fetching workouts:', error);
    }
  };
  const getNutrition = async () => {
    try {
      const resp = await getnutrition();
      setNutrition(resp.data || []);
    } catch (error) {
      console.error('Error fetching workouts:', error);
    }
  };
  const getProgress = async () => {
    try {
      const resp = await getprogress();
      setProgress(resp.data || []);
    } catch (error) {
      console.error('Error fetching workouts:', error);
    }
  };

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await getusers();
      const users = res.data;
      const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const summary = weekDays.map(day => ({ name: day, users: 0 }));

      users.forEach(user => {
        const createdAt = user.createdAt || user.date;
        const day = moment(createdAt).format('ddd');
        const dayStat = summary.find(s => s.name === day);
        if (dayStat) {
          dayStat.users++;
        }
      });

      setUser(summary);
    };

    fetchUsers();
  }, []);
  useEffect(() => {
    getWorkouts();
    getProgress();
    getNutrition();
  }, []);
  useEffect(() => {
    if (myWorkout.length > 0) {
      const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const summary = weekDays.map(day => {
        const entry = { day };
        workoutTypes.forEach(type => (entry[type] = 0));
        return entry;
      });

      myWorkout.forEach(workout => {
        const date = workout.date || workout.createdAt;
        const type = workout.category || workout.type;
        const dayName = moment(date).format('ddd');

        const dayEntry = summary.find(entry => entry.day === dayName);
        if (dayEntry && workoutTypes.includes(type)) {
          dayEntry[type]++;
        }
      });

      setWeeklyWorkoutByType(summary);
    }
  }, [myWorkout]);


  const workoutStats = workoutTypes.map(type => ({
    name: type,
    value: myWorkout.filter(workout => (workout.category || workout.type) === type).length
  }));
  useEffect(() => {
    if (myprogress.length > 0) {
      const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const summary = weekDays.map(day => {
        const entry = { day };
        progressTypes.forEach(type => (entry[type] = 0));
        return entry;
      });

      myprogress.forEach(progress => {
        const date = progress.date || progress.createdAt;
        const type = progress.goal || progress.type;
        const dayName = moment(date).format('ddd');

        const dayEntry = summary.find(entry => entry.day === dayName);
        if (dayEntry && progressTypes.includes(type)) {
          dayEntry[type]++;
        }
      });

      setWeeklyProgressByType(summary);
    }
  }, [myprogress]);


  const progressstats = progressTypes.map(type => ({
    name: type,
    value: myprogress.filter(progress => {
      const goal = (progress.goal || progress.type || '').trim().toLowerCase();
      return goal === type.toLowerCase();
    }).length
  }));

  useEffect(() => {
    if (mynutrition.length > 0) {
      const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const summary = weekDays.map(day => {
        const entry = { day };
        nutritionTypes.forEach(type => (entry[type] = 0));
        return entry;
      });

      mynutrition.forEach(nutrition => {
        const date = nutrition.date || nutrition.createdAt;
        let type = (nutrition.mealType || nutrition.type || '').trim();
        type = type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();

        const dayName = moment(date).format('ddd');
        const dayEntry = summary.find(entry => entry.day === dayName);

        if (dayEntry && nutritionTypes.includes(type)) {
          dayEntry[type]++;
        }
      });

      setWeeklyNutritionByType(summary);
    }
  }, [mynutrition]);


  const nutritionStats = nutritionTypes.map(type => ({
    name: type,
    value: mynutrition.filter(item => {
      const category = (item.mealType || item.type || '').trim();
      const normalized = category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
      return normalized === type;
    }).length
  }));
  const filteredWorkouts =
    filter === 'All'
      ? myWorkout
      : myWorkout.filter(workout => (workout.category || workout.type) === filter);

  const filteredNutritionLogs = [
    "Meal: Chicken & Quinoa Bowl",
    "Snack: Protein Bar",
    "Meal: Green Smoothie"
  ].filter(item => item.toLowerCase().includes(search.toLowerCase()) && (filter === "All" || item.includes(filter)));

  const filteredFitnessProgress = [
    "Weight: 72kg → 68kg",
    "Body Fat: 18% → 15%",
    "Steps: 10,000/day avg"
  ].filter(item => item.toLowerCase().includes(search.toLowerCase()) && (filter === "All" || item.includes(filter)));



  const userStats = [
    { name: "Mon", users: 20 },
    { name: "Tue", users: 30 },
    { name: "Wed", users: 50 },
    { name: "Thu", users: 40 },
    { name: "Fri", users: 60 },
    { name: "Sat", users: 90 },
    { name: "Sun", users: 75 }
  ];

  return (
    <>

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
                  <i style={{ fontSize: '20px', color: 'skyblue' }} className="fas fa-tachometer-alt my-2 mb-4 me-4"></i>
                  <p className="m" style={{ fontSize: '20px', color: 'skyblue', fontWeight: 'bold' }}>Dashboard</p>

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
                  <i style={{ fontSize: '20px', color: 'white' }} className="fas fa-chart-line my-2 mb-4 me-4"></i>
                  <p className="m" style={{ fontSize: '20px', color: 'white', fontWeight: 'bold' }}>All Progress</p>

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
          <p>Pages / <strong> Dashboard</strong> </p>
          <div style={{ justifyContent: 'space-between', display: 'flex' }}>
            <p style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '20px', textTransform: 'uppercase', alignContent: 'center', alignItems: 'center' }}>Admin Dashboard</p>
            <div style={{ justifyContent: 'end', display: 'flex' }}>
              <form class="d-flex me-4" role="search" style={{ alignContent: 'center', alignItems: 'center' }}>
                <input class="form-control me-2 " type="search" placeholder="Search" aria-label="Search" style={{ width: '150px', padding: '20px', fontSize: '12px', }}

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
            <hr style={{borderColor:'black'}}/>
          {/* Stat Boxes */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }} className="mt-5">
            {[
              { title: 'Total Users', value: user.length },
              { title: 'Workouts Logged', value: myWorkout.length },
              { title: 'Nutrition Logs', value: mynutrition.length },
              { title: 'Progress Updates', value: myprogress.length }
            ].map((stat, i) => (
              <div key={i} style={{ flex: '1 1 200px', background: '#f4f4f4', padding: '15px', borderRadius: '8px' }}>
                <div style={{ fontSize: '14px', color: '#555' }}>{stat.title}</div>
                <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: '30px', gap: '30px' }}>
            <div style={{ flex: '1 1 300px', background: '#fff', padding: '20px', border: '1px solid #ddd' }}>
           
         
                  <div className="section-tittle ">
                    <span className='' style={{ fontSize: '25px', fontWeight: 'bold',marginBottom:'-20px' }}>Overview</span>
                    <h2 style={{fontSize: '30px'}} className="my-3">Weakly Users Chart</h2>
                 
                
            </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={user}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#8884d8" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div style={{ flex: '1 1 300px', background: '#fff', padding: '20px', border: '1px solid #ddd' }}>
               <div className="section-tittle ">
                    <span className='' style={{ fontSize: '25px', fontWeight: 'bold',marginBottom:'-20px' }}>Overview</span>
                    <h2 style={{fontSize: '30px'}} className="my-3">Progress By Type</h2>
                 
                
            </div>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={progressstats}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                    dataKey="value"
                  >
                    {progressstats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bar Chart */}
          <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: '30px', gap: '30px' }}>

            <div style={{ flex: '1 1 300px', background: '#fff', padding: '20px', border: '1px solid #ddd' }}>
              <div className="section-tittle ">
                    <span className='' style={{ fontSize: '25px', fontWeight: 'bold',marginBottom:'-20px' }}>Overview</span>
                    <h2 style={{fontSize: '30px'}} className="my-3">Weakly Workouts </h2>
                 
                
            </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyWorkoutByType}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  {workoutTypes.map((type, index) => (
                    <Bar key={type} dataKey={type} fill={COLORS[index % COLORS.length]} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: '1 1 300px', background: '#fff', padding: '20px', border: '1px solid #ddd' }}>
              <div className="section-tittle ">
                    <span className='' style={{ fontSize: '25px', fontWeight: 'bold',marginBottom:'-20px' }}>Overview</span>
                    <h2 style={{fontSize: '30px'}} className="my-3">Weakly Workouts By Type</h2>
                 
                
            </div>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={workoutStats}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                    dataKey="value"
                  >
                    {workoutStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: '30px', gap: '30px' }}>

            <div style={{ flex: '1 1 300px', background: '#fff', padding: '20px', border: '1px solid #ddd' }}>
              <div className="section-tittle ">
                    <span className='' style={{ fontSize: '25px', fontWeight: 'bold',marginBottom:'-20px' }}>Overview</span>
                    <h2 style={{fontSize: '30px'}} className="my-3">Weakly Nutrition </h2>
                 
                
            </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyNutritionByType}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  {nutritionTypes.map((type, index) => (
                    <Bar key={type} dataKey={type} fill={COLORS[index % COLORS.length]} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: '1 1 300px', background: '#fff', padding: '20px', border: '1px solid #ddd' }}>
               <div className="section-tittle ">
                    <span className='' style={{ fontSize: '25px', fontWeight: 'bold',marginBottom:'-20px' }}>Overview</span>
                    <h2 style={{fontSize: '30px'}} className="my-3">Weakly Nutritions By Type</h2>
                 
                
            </div>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={nutritionStats}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                    dataKey="value"
                  >
                    {nutritionStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Filters */}
        

          {/* Logs */}
          




        </div>

      </div>
    </>
  );
};



// Sidebar Item Component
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

export default AdminDashboard;







