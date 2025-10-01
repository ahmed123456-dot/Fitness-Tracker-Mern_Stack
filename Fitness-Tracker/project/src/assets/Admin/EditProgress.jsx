import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { getProfile } from '../../api/auth.js';
import { editprogress, getprogressbyid } from '../../api/progress.js';

export default function EditProgress() {


  const [msg, setMsg] = useState('');
  const [user, setUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [profilePicture, setProfilePicture] = useState(null);
  const { id } = useParams();

  const [form, setForm] = useState({
    _id: '',
    user: '',
    weight: '',
    height: '',
    bodyFatPercentage: '',
    goal: '',
    image: ''
  });

  const navigate = useNavigate();

  const styles = {
    input: {
      fontSize: '16px',
      padding: '5px 0',
      fontColor: 'lightgray',
    },
  };

  const fetchUserProfile = async () => {
    try {
      const res = await getProfile();
      const userData = res.data.user;
      setUser(userData);

      const progressRes = await getprogressbyid(id);
      const progress = progressRes.data;

      if (progress && id) {
        setForm({
          _id: progress._id,
          user: userData._id,
          weight: progress.weight || '',
          height: progress.height || '',
          bodyFatPercentage: progress.bodyFatPercentage || '',
          goal: progress.goal || '',
          image: progress.image || ''
        });
      } else {
        console.warn('Progress not found for this user.');
      }

    } catch (error) {
      console.error('Error fetching profile or progress:', error);
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setProfilePicture(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!id) {
      setMsg('Progress ID is missing.');
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData();
    for (const key in form) {
      formData.append(key, form[key]);
    }

    if (profilePicture) {
      formData.append('progressImage', profilePicture); // must match backend field name
    }

    try {
      const res = await editprogress(id, formData);
      alert(res.data.message || 'Progress updated');
      navigate(`/progress/${id}`); // optional redirect
    } catch (error) {
      setMsg(error.response?.data?.message || 'Update failed');
    }

    setIsSubmitting(false);
  };

  return (
    <main>
      <div className="slider-area2">
        <div className="slider-height2 d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="hero-cap hero-cap2 text-center pt-70">
                  <h2>Updated Progress Page</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ marginBottom: '10%' }}>
        <div className="contact-form-main mb-100">
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div className="form-tittle">
                <div className="row justify-content-center">
                  <div className="col-lg-8 col-md-10 col-sm-10">
                    <div className="section-tittle">
                      <span>Edit Progress</span>
                      <h2>Feel to Updated Progress with us!</h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-8 col-md-8 col-sm-10">
              <form
                className="form-contact contact_form mt-4"
                onSubmit={handleSubmit}
                encType="multipart/form-data"
              >
                <p className="text-danger" style={{ fontWeight: 'bold' }}>{msg}</p>

                <input type="hidden" name="_id" value={form._id || ''} readOnly />
                <input type="hidden" name="weight" value={form.weight || ''} readOnly />
                <input type="hidden" name="height" value={form.height || ''} readOnly />
                <input type="hidden" name="user" value={form.user || ''} readOnly />

                <div className="form-group">
                  <input
                    className="form-control valid"
                    type="number"
                    name="bodyFatPercentage"
                    value={form.bodyFatPercentage || ''}
                    onChange={handleChange}
                    placeholder="Body Fat Percentage"
                    required
                  />
                </div>

                <div className="form-group">
                  <div className="form-box subject-icon mb-30" style={styles.input}>
                    <select value={form.goal || ''} name="goal" onChange={handleChange} required>
                      <option value="">Select Goal</option>
                      <option value="Lose Weight">Lose Weight</option>
                      <option value="Gain Muscle">Gain Muscle</option>
                      <option value="Maintain">Maintain</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="form-control valid"
                    accept="image/*"
                    
                  />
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
                        Updating...
                      </>
                    ) : (
                      'Update Progress'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
