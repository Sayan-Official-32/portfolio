import React, { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import { useNavigate } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiLogOut } from 'react-icons/fi';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('experience');
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // form state
  const [editingId, setEditingId] = useState(null);
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [period, setPeriod] = useState('');
  const [description, setDescription] = useState('');
  const [logoFile, setLogoFile] = useState(null);
  const [logoUrl, setLogoUrl] = useState(''); 
  const [certFile, setCertFile] = useState(null);
  const [certUrl, setCertUrl] = useState('');
  
  const [formLoading, setFormLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    checkUser();
    fetchExperiences();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/admin/login');
    }
  };

  const fetchExperiences = async () => {
    setLoading(true);
    let { data, error } = await supabase
      .from('experiences')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) console.error('Error fetching experiences:', error);
    else setExperiences(data);
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  const resetForm = () => {
    setEditingId(null);
    setCompany('');
    setRole('');
    setPeriod('');
    setDescription('');
    setLogoFile(null);
    setLogoUrl('');
    setCertFile(null);
    setCertUrl('');
  };

  const editExperience = (exp) => {
    setEditingId(exp.id);
    setCompany(exp.company);
    setRole(exp.role);
    setPeriod(exp.period);
    setDescription(exp.description);
    setLogoUrl(exp.logo);
    setLogoFile(null);
    setCertUrl(exp.certificate_url || '');
    setCertFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteExperience = async (id) => {
    if(!window.confirm("Are you sure you want to delete this?")) return;
    const { error } = await supabase.from('experiences').delete().eq('id', id);
    if (!error) {
      fetchExperiences();
    } else {
      console.error(error);
    }
  };

  const uploadFile = async (file, bucket) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    let { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(filePath, file);

    if (uploadError) {
      throw uploadError;
    }
    
    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    
    let uploadedLogoUrl = logoUrl;
    let uploadedCertUrl = certUrl;
    
    try {
      if (logoFile) {
        uploadedLogoUrl = await uploadFile(logoFile, 'logos');
      }
      if (certFile) {
        uploadedCertUrl = await uploadFile(certFile, 'certificates');
      }
      
      const payload = {
        company,
        role,
        period,
        description,
        logo: uploadedLogoUrl,
        certificate_url: uploadedCertUrl
      };

      if (editingId) {
        await supabase.from('experiences').update(payload).eq('id', editingId);
      } else {
        await supabase.from('experiences').insert(payload);
      }
      
      resetForm();
      fetchExperiences();
    } catch(err) {
      console.error(err);
      alert(`Upload Failed!\nMessage: ${err.message || JSON.stringify(err)}\n\nIMPORTANT: Have you run the 'update_experiences.sql' script in your Supabase Dashboard yet? The database might be rejecting the upload because the 'certificates' storage bucket or 'certificate_url' column hasn't been created.`);
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sora">
      <div className="bg-white border-b sticky top-0 z-10 p-4 lg:px-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-black">Admin Dashboard</h1>
          <div className="flex items-center gap-4">
             <button onClick={() => navigate('/')} className="bg-gray-200 text-black px-4 py-2 rounded font-bold hover:bg-gray-300">View Site</button>
             <button onClick={handleLogout} className="bg-black text-white px-4 py-2 rounded font-bold flex items-center gap-2">
              <FiLogOut /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 lg:p-10">
        {/* TABS */}
        <div className="flex gap-4 mb-8 border-b pb-4">
          <button 
            onClick={() => setActiveTab('experience')}
            className={`font-bold text-lg px-4 py-2 rounded transition-all ${activeTab === 'experience' ? 'bg-black text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
          >
            Manage Experience
          </button>
          <button 
            onClick={() => setActiveTab('projects')}
            className={`font-bold text-lg px-4 py-2 rounded transition-all ${activeTab === 'projects' ? 'bg-black text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
          >
            Manage Projects
          </button>
        </div>

        {/* EXPERIENCE TAB */}
        {activeTab === 'experience' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-fit">
              <h2 className="text-xl font-bold mb-6">{editingId ? 'Edit Experience' : 'Add Experience'}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Company</label>
                  <input required type="text" value={company} onChange={e => setCompany(e.target.value)} className="w-full border p-2 rounded focus:outline-black focus:ring-black" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Role</label>
                  <input required type="text" value={role} onChange={e => setRole(e.target.value)} className="w-full border p-2 rounded focus:outline-black" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Period</label>
                  <input required type="text" value={period} onChange={e => setPeriod(e.target.value)} className="w-full border p-2 rounded focus:outline-black" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Description</label>
                  <textarea required value={description} onChange={e => setDescription(e.target.value)} rows="4" className="w-full border p-2 rounded focus:outline-black"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Company Logo (.jpg, .png)</label>
                  <input type="file" accept="image/*" onChange={e => setLogoFile(e.target.files[0])} className="w-full border p-2 rounded text-sm" />
                  {logoUrl && !logoFile && <img src={logoUrl} alt="logo" className="mt-2 h-10 object-contain" />}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Certificate (PDF)</label>
                  <input type="file" accept="application/pdf" onChange={e => setCertFile(e.target.files[0])} className="w-full border p-2 rounded text-sm" />
                  {certUrl && !certFile && <a href={certUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm text-blue-600 underline">View current certificate</a>}
                </div>
                <div className="flex gap-2 pt-2">
                  <button disabled={formLoading} type="submit" className="flex-1 bg-black text-white py-2 rounded font-bold hover:bg-gray-800 disabled:opacity-50">
                    {formLoading ? 'Saving...' : (editingId ? 'Update' : 'Add')}
                  </button>
                  {editingId && (
                    <button type="button" onClick={resetForm} className="bg-gray-200 px-4 rounded font-bold hover:bg-gray-300">
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold mb-6">Existing Experiences</h2>
              {loading ? (
                <p>Loading...</p>
              ) : (
                <div className="space-y-4">
                  {experiences.map(exp => (
                    <div key={exp.id} className="bg-white p-5 rounded-lg border border-gray-200 flex justify-between items-start gap-4">
                      <div className="flex gap-4">
                        {exp.logo && <img src={exp.logo} alt="logo" className="w-12 h-12 object-contain" />}
                        <div>
                          <h3 className="font-bold text-lg">{exp.role} at {exp.company}</h3>
                          <p className="text-gray-500 text-sm font-semibold mb-2">{exp.period}</p>
                          <p className="text-gray-700 text-sm whitespace-pre-wrap">{exp.description}</p>
                          {exp.certificate_url && (
                             <a href={exp.certificate_url} target="_blank" rel="noreferrer" className="inline-block mt-3 bg-gray-100 text-sm font-bold px-3 py-1 rounded">
                               View PDF Cert
                             </a>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => editExperience(exp)} className="p-2 bg-gray-100 rounded hover:bg-gray-200"><FiEdit2 /></button>
                        <button onClick={() => deleteExperience(exp.id)} className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200"><FiTrash2 /></button>
                      </div>
                    </div>
                  ))}
                  {experiences.length === 0 && <p className="text-gray-500">No experiences found. Add some!</p>}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PROJECTS TAB (Coming Soon) */}
        {activeTab === 'projects' && (
          <div className="bg-white p-10 rounded-lg shadow-sm border border-gray-200 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Projects Dashboard</h2>
            <p className="text-gray-500">The projects admin section will be implemented soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
