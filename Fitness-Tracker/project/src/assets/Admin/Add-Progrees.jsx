import React, { useEffect, useState } from 'react';
import { getProfile } from '../../api/auth.js';
import { AddtheProgress } from '../../api/progress.js';

export default function AddedProgress() {
  const styles = {


    input: {

      // light gray underline

      fontSize: '16px',
      padding: '5px 0',
      fontcolor: 'lightgray',

    },

  };
  const [msg, setMsg] = useState('');
  const [user, setUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);


  useEffect(() => {
    getProfile()
      .then((res) => {
        setUser(res.data.user);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const addProgress = async (e) => {
    e.preventDefault();
    const user = document.getElementById("user").value;
    const weight = document.getElementById("weight").value;
    const height = document.getElementById("height").value;
    const bodyFatPercentage = document.getElementById("bodyFatPercentage").value;
    const goal = document.getElementById("goal").value;
    const image = document.getElementById("image").files[0];

    if (!user || !weight || !height || !bodyFatPercentage || !goal || !image) {
      setMsg("Please fill in all fields and upload an image.");

      return

    }
    setIsSubmitting(true);
    setMsg("");

    const formData = new FormData();
    formData.append("user", user);
    formData.append("weight", weight);
    formData.append("height", height);
    formData.append("bodyFatPercentage", bodyFatPercentage);
    formData.append("goal", goal);
    formData.append("progressImage", image); // backend uses req.file

    try {
      const response = await AddtheProgress(formData);
      alert("Progress added successfully!");
      window.location.href = "/Dashboard";
    } catch (error) {
  console.error("Failed to add progress:", error);
  const msgFromBackend =
    error.response?.data?.message || "Failed to add progress. Please try again.";
  setMsg(msgFromBackend);
}
    finally {
            setIsSubmitting(false);
        }
  };

  return (
    <>
      <main>
        {/*? Hero Start */}
        <div className="slider-area2">
          <div className="slider-height2 d-flex align-items-center">
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="hero-cap hero-cap2 text-center pt-70">
                    <h2>Create Progress Page</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}
        {/*? Contact form Start */}
        <div className="container" style={{ marginBottom: '10%' }}>
          <div className="contact-form-main mb-100">
            <div className="container">



              <div className="row justify-content-center">

                <div className="col-12">
                  <div className="form-tittle">
                    <div className="row justify-content-center">
                      <div className="col-lg-8 col-md-10 col-sm-10">
                        <div className="section-tittle">
                          <span>Create Progress</span>
                          <h2>Feel to Create Progress with us!</h2>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-8 col-md-8 col-sm-10">
                  <form
                    className="form-contact contact_form mt-4"
                    onSubmit={addProgress} encType="multipart/form-data"
                    noValidate="novalidate"
                  >
                    <p className=" text-danger" style={{ fontWeight: 'bold' }}>{msg}</p>

                    {/* <p className=" text-success" style={{ fontWeight: 'bold' }}>{msg}</p> */}
                    <div className="row">
                      <div className="col-sm-6">
                        <div className="form-group">
                          <input
                            type="hidden"
                            name="weight"
                            id="weight"
                            value={user ? user.weight : ''}
                            placeholder="Weight (kg)"
                            required
                          />





                          {/* Height */}

                          <input
                            type="hidden"
                            name="height"
                            id="height"
                            value={user ? user.height : ''}
                            placeholder="Height (cm)"
                            required
                          />

                          <input
                            type="text"
                            name="user"
                            value={user ? user._id : ''}
                            id='user'
                            hidden

                          />
                        </div>
                      </div>
                      <div className="col-sm-12">
                        <div className="form-group">
                          <input
                            className="form-control valid"
                            type="number"
                            name="bodyFatPercentage"
                            id="bodyFatPercentage"
                            placeholder="Body Fat Percentage"
                            required
                          />
                        </div>
                      </div>



                      <div className="col-12">
                        <div className="form-group">
                          <div className="form-box subject-icon mb-30" style={styles.input}  >
                            <select name="goal" id="goal" required>
                              <option value="">Select Goal</option>
                              <option value="Lose Weight">Lose Weight</option>
                              <option value="Gain Muscle">Gain Muscle</option>
                              <option value="Maintain">Maintain</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-12">
                        <div className="form-group">
                          <input type="file" id="image"   className="form-control valid" accept="image/*" required />

                        </div>
                      </div>
                    </div>
                    <div className="form-group mt-3">

                      <button
                        className="button button-contactForm boxed-btn"
                        type="submit"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Added...
                          </>
                        ) : (
                          'Add Progress'
                        )}
                      </button>
                    </div>
                  </form>
                </div>

              </div>

            </div>
            {/* contact left Img*/}

          </div>
        </div>
        {/* Contact form End */}
      </main>



    </>
  );
}
