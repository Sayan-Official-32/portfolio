import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../utils/supabase';
import { useNavigate } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiLogOut, FiX, FiEye, FiEyeOff, FiGrid, FiList, FiStar, FiDownload } from 'react-icons/fi';
import { useSecureSession } from '../hooks/useSecureSession';
import { useSessionTimer } from '../hooks/useSessionTimer';
import { getRandomColor } from '../utils/colors';

const LevelBadge = ({ level }) => {
  const colors = {
    'Beginner': 'bg-blue-50 text-blue-500 border-blue-100',
    'Intermediate': 'bg-emerald-50 text-emerald-600 border-emerald-100',
    'Advanced': 'bg-purple-50 text-purple-600 border-purple-100',
    'Expert': 'bg-amber-50 text-amber-600 border-amber-200'
  };
  return (
    <span className={`text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${colors[level] || 'bg-gray-50 text-gray-400 border-gray-100'}`}>
      {level}
    </span>
  );
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('projects'); // Defaulting to projects tab now
  const [experiences, setExperiences] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sorting & View States
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showSortMenu, setShowSortMenu] = useState(false);

  // Helper for direct PDF download
  const downloadPDF = async (url, filename) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename || 'download.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Download failed:', error);
      window.open(url, '_blank');
    }
  };

  // ================= EXPERIENCE FORM STATE =================
  const [editingId, setEditingId] = useState(null);
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [period, setPeriod] = useState('');
  const [description, setDescription] = useState('');
  const [logoFile, setLogoFile] = useState(null);
  const [logoUrl, setLogoUrl] = useState('');
  const [certFile, setCertFile] = useState(null);
  const [certUrl, setCertUrl] = useState('');

  // ================= PROJECT FORM STATE =================
  const [p_editingId, setPEditingId] = useState(null);
  const [p_title, setPTitle] = useState('');
  const [p_shortDesc, setPShortDesc] = useState('');
  const [p_detailedDesc, setPDetailedDesc] = useState('');
  const [p_techStack, setPTechStack] = useState([]);
  const [p_imageFile, setPImageFile] = useState(null);
  const [p_imageUrl, setPImageUrl] = useState('');
  const [p_github, setPGithub] = useState('');
  const [p_liveUrl, setPLiveUrl] = useState('');
  const [p_category, setPCategory] = useState('Web');
  const [p_featured, setPFeatured] = useState(false);
  const [p_problem, setPProblem] = useState('');
  const [p_solution, setPSolution] = useState('');
  const [p_keyFeatures, setPKeyFeatures] = useState([]);
  const [p_challenges, setPChallenges] = useState('');
  const [p_results, setPResults] = useState('');
  const [p_screenshotFiles, setPScreenshotFiles] = useState([]);
  const [p_screenshotUrls, setPScreenshotUrls] = useState([]);
  const [p_videoUrl, setPVideoUrl] = useState('');
  const [p_status, setPStatus] = useState('Completed');

  const [formLoading, setFormLoading] = useState(false);

  // ================= SKILLS FORM STATE =================
  const [skills, setSkills] = useState([]);
  const [skillCategories, setSkillCategories] = useState([]);
  const [s_editingId, setSEditingId] = useState(null);
  const [s_name, setSName] = useState('');
  const [s_iconFile, setSIconFile] = useState(null);
  const [s_iconUrl, setSIconUrl] = useState('');
  const [s_categoryId, setSCategoryId] = useState('');
  const [s_level, setSLevel] = useState('Intermediate');
  const [s_priority, setSPriority] = useState(0);
  const [s_isFeatured, setSIsFeatured] = useState(false);
  const [s_error, setSError] = useState('');

  // ================= CATEGORY FORM STATE =================
  const [cat_editingId, setCatEditingId] = useState(null);
  const [cat_name, setCatName] = useState('');
  const [cat_position, setCatPosition] = useState('left');
  const [cat_displayOrder, setCatDisplayOrder] = useState(0);
  const [cat_iconName, setCatIconName] = useState('');
  const [cat_description, setCatDescription] = useState('');
  const [skills_activeSection, setSkillsActiveSection] = useState('skills'); // 'skills' or 'categories'

  const groupedSkills = useMemo(() => {
    return skillCategories.map(cat => ({
      ...cat,
      items: skills.filter(s => s.category_id === cat.id)
    }));
  }, [skills, skillCategories]);

  const uncategorizedSkills = useMemo(() => {
    return skills.filter(s => !s.category_id);
  }, [skills]);

  // ================= EDUCATION FORM STATE =================
  const [educations, setEducations] = useState([]);
  const [e_editingId, setEEditingId] = useState(null);
  const [e_institution, setEInstitution] = useState('');
  const [e_degree, setEDegree] = useState('');
  const [e_field, setEField] = useState('');
  const [e_startYear, setEStartYear] = useState('');
  const [e_endYear, setEEndYear] = useState('');
  const [e_grade, setEGrade] = useState('');
  const [e_boardName, setEBoardName] = useState('');
  const [e_description, setEDescription] = useState('');
  const [e_logoFile, setELogoFile] = useState(null);
  const [e_logoUrl, setELogoUrl] = useState('');

  // ================= CERTIFICATION FORM STATE =================
  const [certifications, setCertifications] = useState([]);
  const [c_editingId, setCEditingId] = useState(null);
  const [c_title, setCTitle] = useState('');
  const [c_issuer, setCIssuer] = useState('');
  const [c_issueDate, setCIssueDate] = useState('');
  const [c_description, setCDescription] = useState('');
  const [c_credentialUrl, setCCredentialUrl] = useState('');
  const [c_pdfFile, setCPdfFile] = useState(null);
  const [c_pdfUrl, setCPdfUrl] = useState('');

  // ================= RESUME STATE =================
  const [resumeUrl, setResumeUrl] = useState('');
  const [resumeFile, setResumeFile] = useState(null);

  // ================= LIBRARY FORM STATE =================
  const [lib_folders, setLibFolders] = useState([]);
  const [lib_books, setLibBooks] = useState([]);
  const [lib_pin, setLibPin] = useState('');
  const [lib_showPass, setLibShowPass] = useState(false);
  const [lib_credsSaved, setLibCredsSaved] = useState(false);
  const [lib_activeSection, setLibActiveSection] = useState('books');
  // Folder form
  const [lf_editingId, setLfEditingId] = useState(null);
  const [lf_name, setLfName] = useState('');
  const [lf_parentId, setLfParentId] = useState('');
  // Book form
  const [lb_editingId, setLbEditingId] = useState(null);
  const [lb_title, setLbTitle] = useState('');
  const [lb_author, setLbAuthor] = useState('');
  const [lb_description, setLbDescription] = useState('');
  const [lb_folderId, setLbFolderId] = useState('');
  const [lb_tags, setLbTags] = useState([]);
  const [lb_pdfFile, setLbPdfFile] = useState(null);
  const [lb_pdfUrl, setLbPdfUrl] = useState('');
  const [lb_coverFile, setLbCoverFile] = useState(null);
  const [lb_coverUrl, setLbCoverUrl] = useState('');

  const navigate = useNavigate();

  // Fixed-expiry session: reads 'admin_expiry' from sessionStorage — persists across refreshes
  const secondsLeft = useSessionTimer('admin_expiry');

  useEffect(() => {
    checkUser();
    fetchData();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/admin/login');
    }
  };

  // ── Secure session: sign out + redirect when admin_expiry timestamp passes ──
  useSecureSession('admin_expiry', useCallback(async () => {
    await supabase.auth.signOut();
    sessionStorage.removeItem('admin_expiry');
    navigate('/admin/login');
  }, [navigate]));

  const fetchData = async () => {
    setLoading(true);
    await Promise.all([
      fetchExperiences(), 
      fetchProjects(), 
      fetchCertifications(), 
      fetchSkillCategories(),
      fetchSkills(), 
      fetchResume(), 
      fetchLibrary(), 
      fetchEducation()
    ]);
    setLoading(false);
  };

  const fetchSkills = async () => {
    let { data, error } = await supabase.from('skills').select('*, skill_categories(*)').order('priority', { ascending: true });
    if (!error) setSkills(data);
  };

  const fetchSkillCategories = async () => {
    let { data, error } = await supabase.from('skill_categories').select('*').order('display_order', { ascending: true });
    if (!error) setSkillCategories(data || []);
  };

  const fetchEducation = async () => {
    let { data, error } = await supabase.from('education').select('*').order('start_year', { ascending: false });
    if (!error) setEducations(data || []);
  };

  const fetchResume = async () => {
    const { data } = await supabase.from('site_settings').select('resume_url').eq('id', 1).single();
    if (data?.resume_url) setResumeUrl(data.resume_url);
  };

  const fetchExperiences = async () => {
    let { data, error } = await supabase.from('experiences').select('*').order('created_at', { ascending: false });
    if (!error) setExperiences(data);
  };

  const fetchProjects = async () => {
    let { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
    if (!error) setProjects(data);
  };

  const fetchCertifications = async () => {
    let { data, error } = await supabase.from('certifications').select('*').order('created_at', { ascending: false });
    if (!error) setCertifications(data);
  };

  const fetchLibrary = async () => {
    const [foldersRes, booksRes, settingsRes] = await Promise.all([
      supabase.from('library_folders').select('*').order('name'),
      supabase.from('library_books').select('*').order('title'),
      supabase.from('site_settings').select('library_password').eq('id', 1).single()
    ]);
    if (!foldersRes.error) setLibFolders(foldersRes.data || []);
    if (!booksRes.error) setLibBooks(booksRes.data || []);
    if (settingsRes.data) {
      setLibPin(settingsRes.data.library_password || '');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  // ================= GENERAL UPLOAD UTILITY =================
  const uploadFile = async (file, bucket) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    let { error: uploadError } = await supabase.storage.from(bucket).upload(fileName, file);
    if (uploadError) throw uploadError;
    const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
    return data.publicUrl;
  };

  // ================= EXPERIENCE HANDLERS =================
  const resetExpForm = () => {
    setEditingId(null); setCompany(''); setRole(''); setPeriod(''); setDescription('');
    setLogoFile(null); setLogoUrl(''); setCertFile(null); setCertUrl('');
  };

  const editExperience = (exp) => {
    setEditingId(exp.id); setCompany(exp.company); setRole(exp.role); setPeriod(exp.period); setDescription(exp.description);
    setLogoUrl(exp.logo); setLogoFile(null); setCertUrl(exp.certificate_url || ''); setCertFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteExperience = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await supabase.from('experiences').delete().eq('id', id);
    fetchExperiences();
  };

  const handleExpSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      let uploadedLogoUrl = logoUrl;
      let uploadedCertUrl = certUrl;
      if (logoFile) uploadedLogoUrl = await uploadFile(logoFile, 'logos');
      if (certFile) uploadedCertUrl = await uploadFile(certFile, 'certificates');

      const payload = { company, role, period, description, logo: uploadedLogoUrl, certificate_url: uploadedCertUrl };
      if (editingId) await supabase.from('experiences').update(payload).eq('id', editingId);
      else await supabase.from('experiences').insert(payload);

      resetExpForm(); fetchExperiences();
    } catch (err) {
      alert(`Upload Failed! ${err.message || 'Check connection.'}`);
    } finally {
      setFormLoading(false);
    }
  };

  // ================= PROJECT HANDLERS =================
  const resetProjForm = () => {
    setPEditingId(null); setPTitle(''); setPShortDesc(''); setPDetailedDesc(''); setPTechStack([]);
    setPImageFile(null); setPImageUrl(''); setPGithub(''); setPLiveUrl(''); setPCategory('Web');
    setPFeatured(false); setPProblem(''); setPSolution(''); setPKeyFeatures([]); setPChallenges('');
    setPResults(''); setPScreenshotFiles([]); setPScreenshotUrls([]); setPVideoUrl(''); setPStatus('Completed');
  };

  const editProject = (p) => {
    setPEditingId(p.id); setPTitle(p.title); setPShortDesc(p.short_description); setPDetailedDesc(p.detailed_description || '');
    setPTechStack(p.tech_stack || []); setPImageUrl(p.project_image || ''); setPImageFile(null); setPGithub(p.github_link || '');
    setPLiveUrl(p.live_demo_link || ''); setPCategory(p.category || 'Web'); setPFeatured(p.featured || false);
    setPProblem(p.problem_statement || ''); setPSolution(p.solution_approach || ''); setPKeyFeatures(p.key_features || []);
    setPChallenges(p.challenges_faced || ''); setPResults(p.results_metrics || ''); setPScreenshotUrls(p.screenshots_gallery || []);
    setPScreenshotFiles([]); setPVideoUrl(p.video_demo_link || ''); setPStatus(p.status || 'Completed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProject = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await supabase.from('projects').delete().eq('id', id);
    fetchProjects();
  };

  const handleProjSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      let coverImage = p_imageUrl;
      let gallery = [...p_screenshotUrls];

      if (p_imageFile) {
        coverImage = await uploadFile(p_imageFile, 'project_assets');
      }
      for (const file of p_screenshotFiles) {
        const url = await uploadFile(file, 'project_assets');
        gallery.push(url);
      }

      const payload = {
        title: p_title, short_description: p_shortDesc, detailed_description: p_detailedDesc,
        tech_stack: p_techStack, project_image: coverImage, github_link: p_github,
        live_demo_link: p_liveUrl, category: p_category, featured: p_featured,
        problem_statement: p_problem, solution_approach: p_solution, key_features: p_keyFeatures,
        challenges_faced: p_challenges, results_metrics: p_results, screenshots_gallery: gallery,
        video_demo_link: p_videoUrl, status: p_status, created_date: new Date().toISOString()
      };

      if (p_editingId) await supabase.from('projects').update(payload).eq('id', p_editingId);
      else await supabase.from('projects').insert(payload);

      resetProjForm(); fetchProjects();
    } catch (err) {
      alert(`Upload Failed! ${err.message || 'Check connection.'}\nDid you run database/setup_projects.sql?`);
    } finally {
      setFormLoading(false);
    }
  };

  // ================= CERTIFICATION HANDLERS =================
  const resetCertForm = () => {
    setCEditingId(null); setCTitle(''); setCIssuer(''); setCIssueDate(''); setCDescription(''); setCCredentialUrl('');
    setCPdfFile(null); setCPdfUrl('');
  };

  const editCertification = (cert) => {
    setCEditingId(cert.id); setCTitle(cert.title); setCIssuer(cert.issuer); setCIssueDate(cert.issue_date || '');
    setCDescription(cert.description); setCCredentialUrl(cert.credential_url || '');
    setCPdfUrl(cert.image_url || ''); setCPdfFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteCertification = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await supabase.from('certifications').delete().eq('id', id);
    fetchCertifications();
  };

  const handleCertSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      let uploadedPdf = c_pdfUrl;
      if (c_pdfFile) {
        uploadedPdf = await uploadFile(c_pdfFile, 'cert_assets');
      }

      const payload = {
        title: c_title,
        issuer: c_issuer,
        issue_date: c_issueDate || null,
        description: c_description,
        credential_url: c_credentialUrl,
        image_url: uploadedPdf
      };

      if (c_editingId) await supabase.from('certifications').update(payload).eq('id', c_editingId);
      else await supabase.from('certifications').insert(payload);
      resetCertForm(); fetchCertifications();
    } catch (err) {
      alert(`Error! ${err.message}`);
    } finally {
      setFormLoading(false);
    }
  };

  // ================= EDUCATION HANDLERS =================
  const resetEducationForm = () => {
    setEEditingId(null); setEInstitution(''); setEDegree(''); setEField(''); setEStartYear('');
    setEEndYear(''); setEGrade(''); setEBoardName(''); setEDescription(''); setELogoFile(null); setELogoUrl('');
  };

  const editEducation = (edu) => {
    setEEditingId(edu.id); setEInstitution(edu.institution); setEDegree(edu.degree);
    setEField(edu.field_of_study || ''); setEStartYear(edu.start_year); setEEndYear(edu.end_year || '');
    setEGrade(edu.grade || ''); setEBoardName(edu.board_name || ''); setEDescription(edu.description || ''); setELogoUrl(edu.logo_url || '');
    setELogoFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteEducation = async (id) => {
    if (!window.confirm('Delete this education entry?')) return;
    await supabase.from('education').delete().eq('id', id);
    fetchEducation();
  };

  const handleEducationSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      let uploadedLogoUrl = e_logoUrl;
      if (e_logoFile) uploadedLogoUrl = await uploadFile(e_logoFile, 'logos');
      const payload = {
        institution: e_institution,
        degree: e_degree,
        field_of_study: e_field || null,
        start_year: e_startYear,
        end_year: e_endYear || null,
        grade: e_grade || null,
        board_name: e_boardName || null,
        description: e_description || null,
        logo_url: uploadedLogoUrl || null,
      };
      if (e_editingId) await supabase.from('education').update(payload).eq('id', e_editingId);
      else await supabase.from('education').insert(payload);
      resetEducationForm(); fetchEducation();
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      setFormLoading(false);
    }
  };

  // ================= SKILL HANDLERS =================
  const resetSkillForm = () => {
    setSEditingId(null); setSName(''); setSIconFile(null); setSIconUrl(''); setSCategoryId(''); setSLevel('Intermediate'); setSPriority(0); setSIsFeatured(false); setSError('');
  };

  const editSkill = (skill) => {
    setSEditingId(skill.id); setSName(skill.name); setSIconUrl(skill.icon_url); setSIconFile(null); 
    setSCategoryId(skill.category_id || ''); setSLevel(skill.level || 'Intermediate'); setSPriority(skill.priority || 0); setSIsFeatured(skill.is_featured || false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteSkill = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await supabase.from('skills').delete().eq('id', id);
    fetchSkills();
  };

  const toggleSkillFeatured = async (skill) => {
    const { error } = await supabase.from('skills').update({ is_featured: !skill.is_featured }).eq('id', skill.id);
    if (!error) fetchSkills();
  };

  const handleSkillSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setSError('');
    try {
      let uploadedIconUrl = s_iconUrl;
      if (s_iconFile) {
        uploadedIconUrl = await uploadFile(s_iconFile, 'skill_icons');
      }

      const skillNames = s_name.split(',').map(n => n.trim()).filter(n => n.length > 0);
      
      if (skillNames.length === 0) {
        throw new Error("Please enter at least one skill name.");
      }

      if (s_editingId && skillNames.length > 1) {
        throw new Error("You can only edit one skill at a time. Please remove commas.");
      }

      if (s_editingId) {
        const payload = {
          name: skillNames[0],
          icon_url: uploadedIconUrl,
          category_id: s_categoryId || null,
          level: s_level,
          priority: s_priority,
          is_featured: s_isFeatured
        };
        const result = await supabase.from('skills').update(payload).eq('id', s_editingId);
        if (result.error) throw result.error;
      } else {
        const payloads = skillNames.map(name => ({
          name,
          icon_url: uploadedIconUrl,
          category_id: s_categoryId || null,
          level: s_level,
          priority: s_priority,
          is_featured: s_isFeatured
        }));
        
        const result = await supabase.from('skills').insert(payloads);
        if (result.error) throw result.error;
      }

      resetSkillForm(); fetchSkills();
    } catch (err) {
      setSError(err.message);
    } finally {
      setFormLoading(false);
    }
  };

  // ================= CATEGORY HANDLERS =================
  const resetCategoryForm = () => {
    setCatEditingId(null); setCatName(''); setCatPosition('left'); setCatDisplayOrder(0); setCatIconName(''); setCatDescription('');
  };

  const editCategory = (cat) => {
    setCatEditingId(cat.id); setCatName(cat.name); setCatPosition(cat.position || 'left'); setCatDisplayOrder(cat.display_order || 0); setCatIconName(cat.icon_name || ''); setCatDescription(cat.description || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteCategory = async (id) => {
    if (!window.confirm("Are you sure? Deleting this category will unassign its skills.")) return;
    await supabase.from('skill_categories').delete().eq('id', id);
    fetchSkillCategories(); fetchSkills();
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const payload = { name: cat_name, position: 'center', display_order: cat_displayOrder, icon_name: cat_iconName, description: cat_description };
      let result;
      if (cat_editingId) result = await supabase.from('skill_categories').update(payload).eq('id', cat_editingId);
      else result = await supabase.from('skill_categories').insert(payload);

      if (result.error) throw result.error;
      
      resetCategoryForm(); fetchSkillCategories();
    } catch (err) { alert(`Error: ${err.message}`); }
    finally { setFormLoading(false); }
  };

  // ================= RESUME HANDLER =================
  const handleResumeUpload = async (e) => {
    e.preventDefault();
    if (!resumeFile) return;
    setFormLoading(true);
    try {
      const fileExt = resumeFile.name.split('.').pop();
      const fileName = `resume_${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from('resume').upload(fileName, resumeFile, { upsert: true });
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from('resume').getPublicUrl(fileName);
      const newUrl = data.publicUrl;
      await supabase.from('site_settings').upsert({ id: 1, resume_url: newUrl, updated_at: new Date().toISOString() });
      setResumeUrl(newUrl);
      setResumeFile(null);
      alert('Resume uploaded successfully! The Navbar button now points to the new file.');
    } catch (err) {
      alert(`Upload Failed! ${err.message}\nDid you run database/setup_settings.sql?`);
    } finally {
      setFormLoading(false);
    }
  };

  // Tag Add Helpers
  const addTag = (e, state, setter) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const rawVal = e.target.value.trim();
      if (!rawVal) return;

      // Split by comma, trim each, and filter out duplicates/empty strings
      const newItems = rawVal.split(',')
        .map(t => t.trim())
        .filter(t => t !== '' && !state.includes(t));

      if (newItems.length > 0) {
        // Use a Set to ensure we don't add duplicates that were already in the split list
        const uniqueNewItems = [...new Set(newItems)];
        setter([...state, ...uniqueNewItems]);
      }
      e.target.value = '';
    }
  };
  const removeTag = (index, state, setter) => {
    setter(state.filter((_, i) => i !== index));
  };
  const removeScreenshot = (index) => {
    setPScreenshotUrls(p_screenshotUrls.filter((_, i) => i !== index));
  };

  // ================= LIBRARY HANDLERS =================
  const resetFolderForm = () => { setLfEditingId(null); setLfName(''); setLfParentId(''); };

  const editFolder = (folder) => {
    setLfEditingId(folder.id); setLfName(folder.name); setLfParentId(folder.parent_folder_id || '');
    setLibActiveSection('folders');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteFolder = async (id) => {
    if (!window.confirm('Delete this folder? Books inside will be moved to root.')) return;
    await supabase.from('library_folders').delete().eq('id', id);
    fetchLibrary();
  };

  const handleFolderSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const payload = { name: lf_name, parent_folder_id: lf_parentId || null };
      let result;
      if (lf_editingId) result = await supabase.from('library_folders').update(payload).eq('id', lf_editingId);
      else result = await supabase.from('library_folders').insert(payload);
      if (result.error) throw result.error;
      resetFolderForm(); fetchLibrary();
    } catch (err) { alert(`Error: ${err.message}`); }
    finally { setFormLoading(false); }
  };

  const resetBookForm = () => {
    setLbEditingId(null); setLbTitle(''); setLbAuthor(''); setLbDescription('');
    setLbFolderId(''); setLbTags([]); setLbPdfFile(null); setLbPdfUrl('');
    setLbCoverFile(null); setLbCoverUrl('');
  };

  const editBook = (book) => {
    setLbEditingId(book.id); setLbTitle(book.title); setLbAuthor(book.author || '');
    setLbDescription(book.description || ''); setLbFolderId(book.folder_id || '');
    setLbTags(book.tags || []); setLbPdfUrl(book.pdf_url || ''); setLbCoverUrl(book.cover_url || '');
    setLbPdfFile(null); setLbCoverFile(null);
    setLibActiveSection('books');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteBook = async (id) => {
    if (!window.confirm('Delete this book?')) return;
    await supabase.from('library_books').delete().eq('id', id);
    fetchLibrary();
  };

  const handleBookSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      let pdfUrl = lb_pdfUrl;
      let coverUrl = lb_coverUrl;
      if (lb_pdfFile) pdfUrl = await uploadFile(lb_pdfFile, 'library_books');
      if (lb_coverFile) coverUrl = await uploadFile(lb_coverFile, 'library_books');
      const payload = {
        title: lb_title, author: lb_author, description: lb_description,
        folder_id: lb_folderId || null, tags: lb_tags,
        pdf_url: pdfUrl, cover_url: coverUrl
      };
      let result;
      if (lb_editingId) result = await supabase.from('library_books').update(payload).eq('id', lb_editingId);
      else result = await supabase.from('library_books').insert(payload);
      if (result.error) throw result.error;
      resetBookForm(); fetchLibrary();
    } catch (err) { alert(`Upload Failed! ${err.message}`); }
    finally { setFormLoading(false); }
  };

  const handleLibCredentials = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const { error } = await supabase.from('site_settings').update({
        library_password: lib_pin,
        updated_at: new Date().toISOString()
      }).eq('id', 1);
      if (error) throw error;
      setLibCredsSaved(true);
      setTimeout(() => setLibCredsSaved(false), 4000);
      alert('Library PIN updated successfully!');
    } catch (err) { 
      alert(`Error saving PIN: ${err.message}\n\nMake sure you have run database/setup_library.sql in Supabase SQL Editor to add the library_password column.`); 
    }
    finally { setFormLoading(false); }
  };
  const getSortedItems = (items, type) => {
    return [...items].sort((a, b) => {
      let valA, valB;
      const titleField = type === 'experiences' ? 'company' : (type === 'education' ? 'institution' : (type === 'skills' ? 'name' : 'title'));
      const dateField = type === 'experiences' ? 'period' : (type === 'certifications' ? 'issue_date' : 'created_at');

      if (sortBy === 'title') {
        valA = a[titleField]?.toLowerCase() || '';
        valB = b[titleField]?.toLowerCase() || '';
      } else if (sortBy === 'status') {
        if (type === 'projects') {
          valA = a.status === 'Completed' ? 1 : 0;
          valB = b.status === 'Completed' ? 1 : 0;
        } else if (type === 'library') {
          valA = a.pdf_url ? 1 : 0;
          valB = b.pdf_url ? 1 : 0;
        } else {
          valA = 0; valB = 0;
        }
      } else {
        // Date / Priority
        const field = type === 'skills' ? 'priority' : (type === 'experiences' ? 'period' : (type === 'certifications' ? 'issue_date' : 'created_at'));
        valA = type === 'skills' ? (a.priority || 0) : new Date(a[field] || a.created_at || 0).getTime();
        valB = type === 'skills' ? (b.priority || 0) : new Date(b[field] || b.created_at || 0).getTime();
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  };

  const AdminToolbar = ({ type, count }) => (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <h2 className="text-xl font-bold">{type} ({count})</h2>
      <div className="flex items-center gap-2">
        <div className="flex items-center bg-gray-100 rounded-lg p-1">
          <button onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-black' : 'text-gray-400 hover:text-gray-600'}`}>
            <FiGrid size={14} />
          </button>
          <button onClick={() => setViewMode('compact')}
            className={`p-1.5 rounded-md transition-all ${viewMode === 'compact' ? 'bg-white shadow-sm text-black' : 'text-gray-400 hover:text-gray-600'}`}>
            <FiList size={14} />
          </button>
        </div>

        <div className="relative">
          <button onClick={() => setShowSortMenu(!showSortMenu)}
            className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-semibold hover:border-black transition-all shadow-sm">
            Sort by: {sortBy === 'title' ? 'Name' : sortBy === 'status' ? 'Status' : 'Date'}
          </button>
          {showSortMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowSortMenu(false)} />
              <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-xl shadow-xl z-50 p-1">
                {[
                  ['title', 'Name'],
                  ['status', 'Status'],
                  ['created_at', 'Date']
                ].map(([key, label]) => (
                  <button key={key} onClick={() => { setSortBy(key); setShowSortMenu(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${sortBy === key ? 'bg-gray-100 text-black' : 'text-gray-500 hover:bg-gray-50'}`}>
                    {label}
                  </button>
                ))}
                <div className="h-px bg-gray-100 my-1" />
                <button onClick={() => { setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'); setShowSortMenu(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-gray-500 hover:bg-gray-50 flex items-center justify-between">
                  {sortOrder === 'asc' ? 'Ascending' : 'Descending'}
                  {sortOrder === 'asc' ? '↑' : '↓'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sora pb-20">
      <div className="bg-white border-b sticky top-0 z-10 p-4 lg:px-10 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl lg:text-2xl font-extrabold text-black">Portfolio Admin</h1>
          <div className="flex items-center gap-3">
            {/* Session countdown timer */}
            {(() => {
              const m = Math.floor(secondsLeft / 60);
              const s = secondsLeft % 60;
              const urgent = secondsLeft < 60;
              const warn   = secondsLeft < 120;
              return (
                <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold font-mono border transition-all ${
                  urgent ? 'bg-red-50 text-red-500 border-red-200' :
                  warn   ? 'bg-amber-50 text-amber-600 border-amber-200' :
                           'bg-gray-100 text-gray-500 border-gray-200'
                }`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    className={urgent ? 'animate-pulse' : ''}>
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                  {String(m).padStart(2,'0')}:{String(s).padStart(2,'0')}
                </div>
              );
            })()}
            <button onClick={() => navigate('/library')} className="bg-gray-200 text-black px-4 py-2 rounded font-bold hover:bg-gray-300">Library</button>
            <button onClick={() => navigate('/')} className="bg-gray-200 text-black px-4 py-2 rounded font-bold hover:bg-gray-300">View Site</button>
            <button onClick={handleLogout} className="bg-black text-white px-4 py-2 rounded font-bold flex items-center gap-2 hover:bg-gray-800">
              <FiLogOut /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 lg:p-10">
        {/* TABS */}
        <div className="flex gap-4 mb-8 border-b pb-4 overflow-x-auto">
          <button onClick={() => setActiveTab('projects')} className={`font-bold text-base lg:text-lg px-6 py-2 rounded transition-all whitespace-nowrap ${activeTab === 'projects' ? 'bg-black text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            Manage Projects
          </button>
          <button onClick={() => setActiveTab('education')} className={`font-bold text-base lg:text-lg px-6 py-2 rounded transition-all whitespace-nowrap ${activeTab === 'education' ? 'bg-black text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            Manage Education
          </button>
          <button onClick={() => setActiveTab('experience')} className={`font-bold text-base lg:text-lg px-6 py-2 rounded transition-all whitespace-nowrap ${activeTab === 'experience' ? 'bg-black text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            Manage Experience
          </button>
          <button onClick={() => setActiveTab('certifications')} className={`font-bold text-base lg:text-lg px-6 py-2 rounded transition-all whitespace-nowrap ${activeTab === 'certifications' ? 'bg-black text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            Manage Certifications
          </button>
          <button onClick={() => setActiveTab('skills')} className={`font-bold text-base lg:text-lg px-6 py-2 rounded transition-all whitespace-nowrap ${activeTab === 'skills' ? 'bg-black text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            Manage Skills
          </button>
          <button onClick={() => setActiveTab('resume')} className={`font-bold text-base lg:text-lg px-6 py-2 rounded transition-all whitespace-nowrap ${activeTab === 'resume' ? 'bg-black text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            Manage Resume
          </button>
          <button onClick={() => setActiveTab('library')} className={`font-bold text-base lg:text-lg px-6 py-2 rounded transition-all whitespace-nowrap ${activeTab === 'library' ? 'bg-black text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            Library
          </button>
        </div>

        {/* EXPERIENCE TAB */}
        {activeTab === 'experience' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-fit">
              <h2 className="text-xl font-bold mb-6">{editingId ? 'Edit Experience' : 'Add Experience'}</h2>
              <form onSubmit={handleExpSubmit} className="space-y-4">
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
                    <button type="button" onClick={resetExpForm} className="bg-gray-200 px-4 rounded font-bold hover:bg-gray-300">
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-2">
              <AdminToolbar type="Existing Experiences" count={experiences.length} />
              {loading ? (
                <p>Loading...</p>
              ) : (
                <div className={viewMode === 'grid' ? "space-y-4" : "grid grid-cols-1 md:grid-cols-2 gap-4"}>
                  {getSortedItems(experiences, 'experiences').map(exp => (
                    <div key={exp.id} className="bg-white p-5 rounded-lg border border-gray-200 flex justify-between items-start gap-4">
                      <div className="flex gap-4">
                        {exp.logo && <img src={exp.logo} alt="logo" className="w-12 h-12 object-contain" />}
                        <div>
                          <h3 className="font-bold text-lg">{exp.role} at {exp.company}</h3>
                          <p className="text-gray-500 text-sm font-semibold mb-2">{exp.period}</p>
                          <p className="text-gray-700 text-sm whitespace-pre-wrap">{exp.description}</p>
                          {exp.certificate_url && (
                            <div className="flex gap-2 mt-3">
                              <a href={exp.certificate_url} target="_blank" rel="noreferrer" className="bg-gray-100 text-xs font-bold px-3 py-1.5 rounded flex items-center gap-1 hover:bg-gray-200">
                                <FiEye size={12} /> View PDF
                              </a>
                              <button 
                                onClick={() => downloadPDF(exp.certificate_url, `Certificate_${exp.company.replace(/\s+/g, '_')}.pdf`)}
                                className="bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1.5 rounded flex items-center gap-1 hover:bg-blue-100"
                              >
                                <FiDownload size={12} /> Download
                              </button>
                            </div>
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

        {/* PROJECTS TAB */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
            {/* MASSIVE PROJECT FORM */}
            <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border h-fit">
              <h2 className="text-2xl font-bold mb-6 border-b pb-2">{p_editingId ? 'Edit Project' : 'Add New Project'}</h2>
              <form onSubmit={handleProjSubmit} className="space-y-6">

                {/* Basic Info */}
                <div className="space-y-4 bg-gray-50 p-4 rounded border border-gray-100">
                  <h3 className="font-bold text-gray-700">1. Basic Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1">Project Title*</label>
                      <input required type="text" value={p_title} onChange={e => setPTitle(e.target.value)} className="w-full border p-2 rounded" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Category & Status</label>
                      <div className="flex gap-2">
                        <select value={p_category} onChange={e => setPCategory(e.target.value)} className="w-1/2 border p-2 rounded text-sm">
                          <option value="Web">Web</option> <option value="Mobile">Mobile</option> <option value="ML/AI">ML/AI</option> <option value="IoT">IoT</option> <option value="Other">Other</option>
                        </select>
                        <select value={p_status} onChange={e => setPStatus(e.target.value)} className="w-1/2 border p-2 rounded text-sm">
                          <option value="Completed">Completed</option> <option value="Ongoing">Ongoing</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Short Description* (1-2 lines)</label>
                    <textarea required rows="2" value={p_shortDesc} onChange={e => setPShortDesc(e.target.value)} className="w-full border p-2 rounded"></textarea>
                  </div>
                </div>

                {/* Deep Dive */}
                <div className="space-y-4 bg-gray-50 p-4 rounded border border-gray-100">
                  <h3 className="font-bold text-gray-700">2. Description & Deep Dive</h3>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Detailed Description</label>
                    <textarea rows="4" value={p_detailedDesc} onChange={e => setPDetailedDesc(e.target.value)} className="w-full border p-2 rounded"></textarea>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1">Problem Statement</label>
                      <textarea rows="3" value={p_problem} onChange={e => setPProblem(e.target.value)} className="w-full border p-2 rounded"></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Solution Approach</label>
                      <textarea rows="3" value={p_solution} onChange={e => setPSolution(e.target.value)} className="w-full border p-2 rounded"></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Challenges Faced</label>
                      <textarea rows="3" value={p_challenges} onChange={e => setPChallenges(e.target.value)} className="w-full border p-2 rounded"></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Results / Metrics</label>
                      <textarea rows="3" value={p_results} onChange={e => setPResults(e.target.value)} className="w-full border p-2 rounded" placeholder="E.g., Increased speed by 40%"></textarea>
                    </div>
                  </div>
                </div>

                {/* Arrays & Tags */}
                <div className="space-y-4 bg-gray-50 p-4 rounded border border-gray-100">
                  <h3 className="font-bold text-gray-700">3. Tags & Features</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1">Tech Stack (Enter or comma separated)</label>
                      <input type="text" onKeyDown={e => addTag(e, p_techStack, setPTechStack)} placeholder="e.g. React, Node..." className="w-full border p-2 rounded mb-2" />
                      <div className="flex flex-wrap gap-1">
                        {p_techStack.map((t, i) => (
                          <span key={i} className="bg-black text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                            {t} <FiX className="cursor-pointer" onClick={() => removeTag(i, p_techStack, setPTechStack)} />
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Key Features (Enter or comma separated)</label>
                      <input type="text" onKeyDown={e => addTag(e, p_keyFeatures, setPKeyFeatures)} placeholder="e.g. Real-time auth..." className="w-full border p-2 rounded mb-2" />
                      <div className="flex flex-wrap gap-1">
                        {p_keyFeatures.map((t, i) => (
                          <span key={i} className="bg-gray-300 text-black text-xs px-2 py-1 rounded flex items-center gap-1">
                            {t} <FiX className="cursor-pointer" onClick={() => removeTag(i, p_keyFeatures, setPKeyFeatures)} />
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Assets & Links */}
                <div className="space-y-4 bg-gray-50 p-4 rounded border border-gray-100">
                  <h3 className="font-bold text-gray-700">4. Assets & Links</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 flex items-center justify-between bg-white p-3 border rounded">
                      <label className="text-sm font-semibold">Featured on Homepage?</label>
                      <input type="checkbox" checked={p_featured} onChange={e => setPFeatured(e.target.checked)} className="w-5 h-5 accent-black scale-125" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">GitHub Link*</label>
                      <input required type="url" value={p_github} onChange={e => setPGithub(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="https://github.com/..." />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Live Demo / Video URL*</label>
                      <input required type="url" value={p_liveUrl} onChange={e => setPLiveUrl(e.target.value)} placeholder="Live demo prioritised" className="w-full border p-2 rounded focus:outline-black" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Main Cover Image*</label>
                      <input type="file" accept="image/*" onChange={e => setPImageFile(e.target.files[0])} className="w-full border p-2 rounded text-sm bg-white" />
                      {p_imageUrl && !p_imageFile && <img src={p_imageUrl} alt="cover" className="h-12 mt-2 object-cover rounded" />}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Screenshots Gallery</label>
                      <input type="file" multiple accept="image/*" onChange={e => setPScreenshotFiles(Array.from(e.target.files))} className="w-full border p-2 rounded text-sm bg-white" />
                      <div className="flex flex-wrap gap-2 mt-2">
                        {p_screenshotUrls.map((url, i) => (
                          <div key={i} className="relative group">
                            <img src={url} alt="gallery" className="h-10 w-10 object-cover border rounded" />
                            <div className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 cursor-pointer" onClick={() => removeScreenshot(i)}><FiX size={10} /></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4 border-t">
                  <button disabled={formLoading} type="submit" className="flex-1 bg-black text-white py-3 rounded font-bold hover:bg-gray-800 disabled:opacity-50 text-lg">
                    {formLoading ? 'Saving Project...' : (p_editingId ? 'Update Masterpiece' : 'Publish Project')}
                  </button>
                  {p_editingId && (
                    <button type="button" onClick={resetProjForm} className="bg-gray-200 px-8 rounded font-bold hover:bg-gray-300">Cancel</button>
                  )}
                </div>
              </form>
            </div>

            {/* PROJECTS LIST */}
            <div className="lg:col-span-2">
              <AdminToolbar type="Your Projects" count={projects.length} />
              {loading ? (
                <p>Loading projects...</p>
              ) : projects.length === 0 ? (
                <p className="text-gray-500 bg-white p-6 rounded border text-center">No projects published yet.</p>
              ) : (
                <div className={viewMode === 'grid' ? "space-y-4" : "grid grid-cols-1 md:grid-cols-2 gap-4"}>
                  {getSortedItems(projects, 'projects').map((p) => (
                    <div key={p.id} className="bg-white p-5 rounded-lg border flex gap-5 hover:border-black transition-colors group relative overflow-hidden">
                      {p.featured && <div className="absolute top-0 right-0 bg-yellow-400 text-xs font-bold px-3 py-1 rounded-bl-lg">Featured</div>}
                      {p.project_image ? (
                        <img src={p.project_image} alt="Cover" className="w-32 h-24 object-cover rounded shadow-sm border" />
                      ) : (
                        <div className="w-32 h-24 bg-gray-100 flex items-center justify-center rounded border"><p className="text-xs text-gray-400">No Image</p></div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-gray-900 leading-tight truncate">{p.title}</h3>
                        <p className="text-xs font-semibold text-gray-500 mb-2">{p.category} • {p.status}</p>
                        <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">{p.short_description}</p>
                        <div className="mt-3 flex gap-2">
                          <button onClick={() => editProject(p)} className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-sm font-bold rounded hover:bg-gray-200"><FiEdit2 size={14} /> Edit</button>
                          <button onClick={() => deleteProject(p.id)} className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-600 text-sm font-bold rounded hover:bg-red-200"><FiTrash2 size={14} /> Delete</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        {/* CERTIFICATIONS TAB */}
        {activeTab === 'certifications' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-fit">
              <h2 className="text-xl font-bold mb-6">{c_editingId ? 'Edit Certification' : 'Add Certification'}</h2>
              <form onSubmit={handleCertSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Title</label>
                  <input required type="text" value={c_title} onChange={e => setCTitle(e.target.value)} className="w-full border p-2 rounded focus:outline-black focus:ring-black" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Issuer</label>
                  <input required type="text" value={c_issuer} onChange={e => setCIssuer(e.target.value)} className="w-full border p-2 rounded focus:outline-black focus:ring-black" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Issue Date</label>
                  <input type="date" value={c_issueDate} onChange={e => setCIssueDate(e.target.value)} className="w-full border p-2 rounded focus:outline-black focus:ring-black" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Credential URL (Optional)</label>
                  <input type="text" value={c_credentialUrl} onChange={e => setCCredentialUrl(e.target.value)} className="w-full border p-2 rounded focus:outline-black focus:ring-black" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Certificate (PDF)</label>
                  <input type="file" accept="application/pdf" onChange={e => setCPdfFile(e.target.files[0])} className="w-full border p-2 rounded text-sm" />
                  {c_pdfUrl && !c_pdfFile && <a href={c_pdfUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm text-blue-600 underline">View current PDF</a>}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Description</label>
                  <textarea required value={c_description} onChange={e => setCDescription(e.target.value)} rows="3" className="w-full border p-2 rounded focus:outline-black focus:ring-black"></textarea>
                </div>
                <div className="flex gap-2 pt-2">
                  <button disabled={formLoading} type="submit" className="flex-1 bg-black text-white py-2 rounded font-bold hover:bg-gray-800 disabled:opacity-50">
                    {formLoading ? 'Saving...' : (c_editingId ? 'Update' : 'Add')}
                  </button>
                  {c_editingId && (
                    <button type="button" onClick={resetCertForm} className="bg-gray-200 px-4 rounded font-bold hover:bg-gray-300">
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-2">
              <AdminToolbar type="Certifications" count={certifications.length} />
              {loading ? (
                <p>Loading...</p>
              ) : (
                <div className={viewMode === 'grid' ? "space-y-4" : "grid grid-cols-1 md:grid-cols-2 gap-4"}>
                  {getSortedItems(certifications, 'certifications').map(cert => (
                    <div key={cert.id} className="bg-white p-5 rounded-lg border border-gray-200 flex justify-between items-start gap-4">
                      {cert.image_url ? (
                        <div className="shrink-0 flex flex-col gap-2">
                          <a href={cert.image_url} target="_blank" rel="noreferrer" className="bg-gray-100 text-[10px] font-bold px-3 py-1.5 rounded flex items-center gap-1 hover:bg-gray-200">
                            <FiEye size={10} /> View
                          </a>
                          <button 
                            onClick={() => downloadPDF(cert.image_url, `Cert_${cert.title.replace(/\s+/g, '_')}.pdf`)}
                            className="bg-blue-50 text-blue-600 text-[10px] font-bold px-3 py-1.5 rounded flex items-center gap-1 hover:bg-blue-100"
                          >
                            <FiDownload size={10} /> Save
                          </button>
                        </div>
                      ) : (
                        <div className="w-16 h-16 bg-gray-50 border rounded shrink-0 flex items-center justify-center text-xs text-gray-400">No PDF</div>
                      )}
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{cert.title}</h3>
                        <p className="text-gray-500 text-sm font-semibold mb-2">{cert.issuer} {cert.issue_date && `• ${cert.issue_date}`}</p>
                        <p className="text-gray-700 text-sm whitespace-pre-wrap">{cert.description}</p>
                        {cert.credential_url && (
                          <a href={cert.credential_url} target="_blank" rel="noreferrer" className="inline-block mt-3 text-blue-600 text-sm font-bold hover:underline">
                            View Credential &rarr;
                          </a>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => editCertification(cert)} className="p-2 bg-gray-100 rounded hover:bg-gray-200"><FiEdit2 /></button>
                        <button onClick={() => deleteCertification(cert.id)} className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200"><FiTrash2 /></button>
                      </div>
                    </div>
                  ))}
                  {certifications.length === 0 && <p className="text-gray-500">No certifications found. Add some!</p>}
                </div>
              )}
            </div>
          </div>
        )}

        {/* RESUME TAB */}
        {activeTab === 'resume' && (
          <div className="max-w-2xl">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-2xl font-bold mb-2">Manage Resume</h2>
              <p className="text-gray-500 text-sm mb-6">Upload a new PDF here. The Navbar Resume button will instantly update to download the new file.</p>

              {/* Current Resume */}
              <div className="mb-8 p-4 bg-gray-50 rounded-lg border">
                <h3 className="font-bold text-sm text-gray-600 mb-2 uppercase tracking-wider">Currently Live</h3>
                {resumeUrl ? (
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <p className="text-sm text-gray-700 break-all font-mono">{resumeUrl}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a href={resumeUrl} target="_blank" rel="noreferrer" className="bg-gray-100 text-black px-4 py-2 rounded font-bold text-sm hover:bg-gray-200 flex items-center gap-2">
                        <FiEye size={16} /> View
                      </a>
                      <button 
                        onClick={() => downloadPDF(resumeUrl, 'Sayan_Paul_Resume.pdf')}
                        className="bg-black text-white px-4 py-2 rounded font-bold text-sm hover:bg-gray-800 flex items-center gap-2"
                      >
                        <FiDownload size={16} /> Download
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-400 italic text-sm">No resume uploaded yet. Upload one below!</p>
                )}
              </div>

              {/* Upload New Resume */}
              <form onSubmit={handleResumeUpload} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Upload New Resume (PDF)</label>
                  <input
                    type="file"
                    accept="application/pdf"
                    required
                    onChange={e => setResumeFile(e.target.files[0])}
                    className="w-full border-2 border-dashed border-gray-300 p-4 rounded-lg text-sm hover:border-black transition-colors cursor-pointer"
                  />
                  {resumeFile && (
                    <p className="mt-2 text-sm text-green-600 font-semibold">✓ Selected: {resumeFile.name}</p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={formLoading || !resumeFile}
                  className="w-full bg-black text-white py-3 rounded font-bold hover:bg-gray-800 disabled:opacity-50 transition-colors"
                >
                  {formLoading ? 'Uploading...' : 'Upload & Go Live'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ========== LIBRARY TAB ========== */}
        {activeTab === 'library' && (
          <div className="space-y-6">

            {/* Sub-nav */}
            <div className="flex flex-wrap gap-2">
              {[['books', 'Manage Books'], ['folders', 'Manage Folders'], ['credentials', 'Access Credentials']].map(([key, label]) => (
                <button key={key} onClick={() => setLibActiveSection(key)}
                  className={`px-4 py-2 rounded font-bold text-sm transition-all ${lib_activeSection === key ? 'bg-black text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                  {label}
                </button>
              ))}
            </div>

            {/* ---- BOOKS SECTION ---- */}
            {lib_activeSection === 'books' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Form */}
                <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border h-fit">
                  <h2 className="text-xl font-bold mb-6">{lb_editingId ? 'Edit Book' : 'Add Book'}</h2>
                  <form onSubmit={handleBookSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1">Title *</label>
                      <input required type="text" value={lb_title} onChange={e => setLbTitle(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="Book title" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Author</label>
                      <input type="text" value={lb_author} onChange={e => setLbAuthor(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="Author name" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Description</label>
                      <textarea rows="3" value={lb_description} onChange={e => setLbDescription(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="Short description..." />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Folder</label>
                      <select value={lb_folderId} onChange={e => setLbFolderId(e.target.value)} className="w-full border p-2 rounded text-sm">
                        <option value="">— Root (no folder) —</option>
                        {lib_folders.map(f => (
                          <option key={f.id} value={f.id}>{f.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Tags (Enter or comma separated)</label>
                      <input type="text" onKeyDown={e => addTag(e, lb_tags, setLbTags)} placeholder="e.g. Science, Math..." className="w-full border p-2 rounded mb-2" />
                      <div className="flex flex-wrap gap-1">
                        {lb_tags.map((t, i) => (
                          <span key={i} className="bg-black text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                            {t} <FiX className="cursor-pointer" onClick={() => removeTag(i, lb_tags, setLbTags)} />
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">PDF File</label>
                      <input type="file" accept="application/pdf" onChange={e => {
                        const file = e.target.files[0];
                        setLbPdfFile(file);
                        if (file && !lb_title) {
                          setLbTitle(file.name.replace(/\.[^/.]+$/, ""));
                        }
                      }} className="w-full border p-2 rounded text-sm" />
                      {lb_pdfUrl && !lb_pdfFile && <a href={lb_pdfUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm text-blue-600 underline">View current PDF</a>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Cover Image (Optional)</label>
                      <input type="file" accept="image/*" onChange={e => setLbCoverFile(e.target.files[0])} className="w-full border p-2 rounded text-sm" />
                      {lb_coverUrl && !lb_coverFile && <img src={lb_coverUrl} alt="cover" className="mt-2 h-16 object-cover rounded" />}
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button disabled={formLoading} type="submit" className="flex-1 bg-black text-white py-2 rounded font-bold hover:bg-gray-800 disabled:opacity-50">
                        {formLoading ? 'Saving...' : (lb_editingId ? 'Update Book' : 'Add Book')}
                      </button>
                      {lb_editingId && (
                        <button type="button" onClick={resetBookForm} className="bg-gray-200 px-4 rounded font-bold hover:bg-gray-300">Cancel</button>
                      )}
                    </div>
                  </form>
                </div>
                {/* Books list */}
                <div className="lg:col-span-2">
                  <AdminToolbar type="All Books" count={lib_books.length} />
                  <div className={viewMode === 'grid' ? "space-y-3" : "grid grid-cols-1 md:grid-cols-2 gap-3"}>
                    {getSortedItems(lib_books, 'library').map(book => (
                      <div key={book.id} className="bg-white p-4 rounded-lg border flex gap-4 items-start hover:border-black transition-colors">
                        {book.cover_url
                          ? <img src={book.cover_url} alt={book.title} className="w-14 h-20 object-cover rounded shrink-0 border" />
                          : <div
                              className="w-14 h-20 rounded shrink-0 border flex items-center justify-center p-1 text-center overflow-hidden relative"
                              style={{ 
                                background: `linear-gradient(145deg, ${getRandomColor(book.folder_id || 'root')}, ${getRandomColor(book.folder_id || 'root')}cc)`,
                              }}
                            >
                              {/* Premium Golden Border */}
                              <div className="absolute inset-0 border-[1.5px] border-transparent pointer-events-none z-20 opacity-60"
                                style={{ 
                                  background: 'linear-gradient(135deg, #bf953f, #fcf6ba, #b38728, #fbf5b7, #aa771c) border-box',
                                  WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                                  WebkitMaskComposite: 'xor',
                                  maskComposite: 'exclude'
                                }}
                              />

                              {/* Spine effect */}
                              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-black/20 border-r border-white/5 z-10" />
                              
                              {/* Reflection */}
                              <div className="absolute top-0 left-1.5 right-0 h-[40%] bg-gradient-to-b from-white/10 to-transparent pointer-events-none z-10" />

                              {/* Mini Title Plate */}
                              <div className="z-10 w-full py-2 border-y border-white/10 bg-black/10 backdrop-blur-[1px]">
                                <span className="text-white text-[10px] font-bold italic leading-[1.1] block drop-shadow-sm px-0.5" 
                                  style={{ 
                                    fontFamily: "'Times New Roman', Times, serif",
                                    textShadow: '0 1px 3px rgba(0,0,0,0.6)' 
                                  }}>
                                  {book.title}
                                </span>
                              </div>
                            </div>
                        }
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold truncate">{book.title}</h3>
                          {book.author && <p className="text-gray-500 text-sm">{book.author}</p>}
                          <p className="text-gray-400 text-xs mt-0.5">
                            📁 {lib_folders.find(f => f.id === book.folder_id)?.name || 'Root'}
                          </p>
                          {book.tags?.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {book.tags.map((t, i) => <span key={i} className="bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded">{t}</span>)}
                            </div>
                          )}
                          {book.pdf_url && (
                            <div className="flex gap-2 mt-2">
                              <a href={book.pdf_url} target="_blank" rel="noopener noreferrer" className="text-[10px] bg-gray-100 text-gray-700 px-2 py-1 rounded font-bold hover:bg-gray-200 flex items-center gap-1">
                                <FiEye size={10} /> View
                              </a>
                              <button 
                                onClick={() => downloadPDF(book.pdf_url, `${book.title.replace(/\s+/g, '_')}.pdf`)}
                                className="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded font-bold hover:bg-blue-100 flex items-center gap-1"
                              >
                                <FiDownload size={10} /> Download
                              </button>
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button onClick={() => editBook(book)} className="p-2 bg-gray-100 rounded hover:bg-gray-200"><FiEdit2 size={14} /></button>
                          <button onClick={() => deleteBook(book.id)} className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200"><FiTrash2 size={14} /></button>
                        </div>
                      </div>
                    ))}
                    {lib_books.length === 0 && <p className="text-gray-500 bg-white p-6 rounded border text-center">No books added yet. Use the form to add your first book!</p>}
                  </div>
                </div>
              </div>
            )}

            {/* ---- FOLDERS SECTION ---- */}
            {lib_activeSection === 'folders' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border h-fit">
                  <h2 className="text-xl font-bold mb-6">{lf_editingId ? 'Edit Folder' : 'Create Folder'}</h2>
                  <form onSubmit={handleFolderSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1">Folder Name *</label>
                      <input required type="text" value={lf_name} onChange={e => setLfName(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="e.g. Science, Programming..." />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Parent Folder (for nesting)</label>
                      <select value={lf_parentId} onChange={e => setLfParentId(e.target.value)} className="w-full border p-2 rounded text-sm">
                        <option value="">— Root (top-level) —</option>
                        {lib_folders.filter(f => f.id !== lf_editingId).map(f => (
                          <option key={f.id} value={f.id}>{f.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button disabled={formLoading} type="submit" className="flex-1 bg-black text-white py-2 rounded font-bold hover:bg-gray-800 disabled:opacity-50">
                        {formLoading ? 'Saving...' : (lf_editingId ? 'Update Folder' : 'Create Folder')}
                      </button>
                      {lf_editingId && <button type="button" onClick={resetFolderForm} className="bg-gray-200 px-4 rounded font-bold hover:bg-gray-300">Cancel</button>}
                    </div>
                  </form>
                </div>
                <div className="lg:col-span-2">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">Folder Tree ({lib_folders.length})</h2>
                    {lib_books.length > 0 && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">
                        {lib_books.length} total book{lib_books.length !== 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                  {lib_folders.length === 0 ? (
                    <div className="bg-white border rounded-xl p-10 text-center">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                        </svg>
                      </div>
                      <p className="text-gray-600 text-sm font-semibold">No folders yet</p>
                      <p className="text-gray-400 text-xs mt-1">Create your first folder using the form on the left.</p>
                    </div>
                  ) : (
                    <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
                      {/* Table header */}
                      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-50 border-b">
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Folder</span>
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</span>
                      </div>
                      {/* Recursive tree rows */}
                      <div className="divide-y">
                        {(() => {
                          // Recursively count books in a folder + all descendants
                          const getTotal = (id) => {
                            const direct = lib_books.filter(b => b.folder_id === id).length;
                            const kids = lib_folders.filter(f => f.parent_folder_id === id);
                            return direct + kids.reduce((s, c) => s + getTotal(c.id), 0);
                          };
                          const renderRow = (parentId, depth) =>
                            lib_folders
                              .filter(f => (f.parent_folder_id ?? null) === parentId)
                              .map(folder => {
                                const total = getTotal(folder.id);
                                const hasKids = lib_folders.some(f => f.parent_folder_id === folder.id);
                                const isEditing = lf_editingId === folder.id;
                                return (
                                  <React.Fragment key={folder.id}>
                                    <div className={`flex items-center justify-between px-4 py-3 transition-colors hover:bg-gray-50 ${isEditing ? 'bg-yellow-50 border-l-4 border-yellow-400' : ''}`}>
                                      <div className="flex items-center gap-2 min-w-0">
                                        {/* Indentation + tree connector */}
                                        {depth > 0 && (
                                          <span style={{ width: depth * 18 + 'px' }} className="shrink-0 flex items-center justify-end pr-0.5">
                                            <span className="text-gray-300 text-xs font-mono leading-none">└─</span>
                                          </span>
                                        )}
                                        {/* Folder icon — filled if it has content */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                                          fill={total > 0 ? getRandomColor(folder.id) : 'none'} 
                                          stroke={getRandomColor(folder.id)} strokeWidth="2"
                                          strokeLinecap="round" strokeLinejoin="round"
                                          className="shrink-0"
                                          style={{ filter: total > 0 ? `drop-shadow(0 0 3px ${getRandomColor(folder.id)}40)` : 'none' }}>
                                          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                                        </svg>
                                        {/* Name + sub-folder hint */}
                                        <div className="min-w-0">
                                          <p className="font-semibold text-sm text-gray-900 truncate">
                                            {folder.name}
                                            {isEditing && <span className="ml-2 text-xs text-yellow-600 font-normal italic">(editing)</span>}
                                          </p>
                                          {hasKids && (
                                            <p className="text-[11px] text-gray-400 leading-tight">
                                              {lib_folders.filter(f => f.parent_folder_id === folder.id).length} sub-folder(s)
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-2 shrink-0">
                                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full font-mono">
                                          {total} book{total !== 1 ? 's' : ''}
                                        </span>
                                        <button onClick={() => editFolder(folder)} title="Edit"
                                          className="p-1.5 bg-gray-100 rounded hover:bg-gray-200 transition-colors">
                                          <FiEdit2 size={13} />
                                        </button>
                                        <button onClick={() => deleteFolder(folder.id)} title="Delete"
                                          className="p-1.5 bg-red-50 text-red-500 rounded hover:bg-red-100 transition-colors">
                                          <FiTrash2 size={13} />
                                        </button>
                                      </div>
                                    </div>
                                    {/* Render children recursively */}
                                    {renderRow(folder.id, depth + 1)}
                                  </React.Fragment>
                                );
                              });
                          return renderRow(null, 0);
                        })()}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ---- CREDENTIALS SECTION ---- */}
            {lib_activeSection === 'credentials' && (
              <div className="max-w-lg">
                <div className="bg-white p-8 rounded-lg shadow-sm border">
                  <h2 className="text-2xl font-bold mb-1">Library Access PIN</h2>
                  <p className="text-gray-500 text-sm mb-6">
                    Set a 4-digit PIN required to enter the library at{' '}
                    <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">/library</code>
                  </p>
                  <form onSubmit={handleLibCredentials} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1">4-Digit PIN</label>
                      <div className="relative">
                        <input 
                          required 
                          type={lib_showPass ? 'text' : 'password'} 
                          value={lib_pin} 
                          onChange={e => {
                            const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                            setLibPin(val);
                          }} 
                          className="w-full border-2 p-2 pr-10 rounded focus:outline-black text-center text-2xl tracking-widest font-mono" 
                          placeholder="••••" 
                          maxLength={4}
                        />
                        <button type="button" onClick={() => setLibShowPass(v => !v)} className="absolute inset-y-0 right-0 px-3 text-gray-500 hover:text-black">
                          {lib_showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                        </button>
                      </div>
                    </div>
                    <button disabled={formLoading || lib_pin.length !== 4} type="submit" className="w-full bg-black text-white py-3 rounded font-bold hover:bg-gray-800 disabled:opacity-50 transition-colors">
                      {formLoading ? 'Saving...' : 'Save PIN'}
                    </button>
                  </form>
                  {lib_credsSaved && (
                    <div className="mt-4 flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg animate-pulse">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-green-600">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <div>
                        <p className="font-bold text-sm">PIN saved successfully!</p>
                        <p className="text-xs mt-0.5 text-green-600">Users can now log in at <strong>/library</strong></p>
                      </div>
                    </div>
                  )}
                  {lib_pin && lib_pin.length === 4 && (
                    <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-green-700 text-sm font-bold">✓ Library is configured and accessible!</p>
                      <p className="text-green-600 text-xs mt-1">Visit <strong>/library</strong> to test the PIN.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>
        )}
        {/* EDUCATION TAB */}
        {activeTab === 'education' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Form */}
            <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-fit">
              <h2 className="text-xl font-bold mb-6">{e_editingId ? 'Edit Education' : 'Add Education'}</h2>
              <form onSubmit={handleEducationSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Institution *</label>
                  <input required type="text" value={e_institution} onChange={e => setEInstitution(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="e.g. IIT Bombay" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Degree *</label>
                  <input required type="text" value={e_degree} onChange={e => setEDegree(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="e.g. B.Tech, M.Sc" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Field of Study</label>
                  <input type="text" value={e_field} onChange={e => setEField(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="e.g. Computer Science" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Start Year *</label>
                    <input required type="text" value={e_startYear} onChange={e => setEStartYear(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="2022" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">End Year</label>
                    <input type="text" value={e_endYear} onChange={e => setEEndYear(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="2026 or leave blank" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Grade / CGPA</label>
                    <input type="text" value={e_grade} onChange={e => setEGrade(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="e.g. 8.5 CGPA" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Board Name</label>
                    <input type="text" value={e_boardName} onChange={e => setEBoardName(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="e.g. CBSE, ICSE" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Description</label>
                  <textarea rows="4" value={e_description} onChange={e => setEDescription(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="Key activities, achievements..." />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Institution Logo</label>
                  <input type="file" accept="image/*" onChange={e => setELogoFile(e.target.files[0])} className="w-full border p-2 rounded text-sm" />
                  {e_logoUrl && !e_logoFile && <img src={e_logoUrl} alt="logo" className="mt-2 h-10 object-contain" />}
                </div>
                <div className="flex gap-2 pt-2">
                  <button disabled={formLoading} type="submit" className="flex-1 bg-black text-white py-2 rounded font-bold hover:bg-gray-800 disabled:opacity-50">
                    {formLoading ? 'Saving...' : (e_editingId ? 'Update' : 'Add')}
                  </button>
                  {e_editingId && (
                    <button type="button" onClick={resetEducationForm} className="bg-gray-200 px-4 rounded font-bold hover:bg-gray-300">Cancel</button>
                  )}
                </div>
              </form>
            </div>

            {/* List */}
            <div className="lg:col-span-2">
              <AdminToolbar type="Education Entries" count={educations.length} />
              {loading ? <p>Loading...</p> : (
                <div className={viewMode === 'grid' ? "space-y-4" : "grid grid-cols-1 md:grid-cols-2 gap-4"}>
                  {getSortedItems(educations, 'education').map(edu => (
                    <div key={edu.id} className="bg-white p-5 rounded-lg border border-gray-200 flex justify-between items-start gap-4">
                      <div className="flex gap-4 flex-1 min-w-0">
                        {edu.logo_url ? (
                          <img src={edu.logo_url} alt="logo" className="w-12 h-12 object-contain shrink-0 rounded" />
                        ) : (
                          <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center font-extrabold text-lg shrink-0">
                            {edu.institution.charAt(0)}
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-lg leading-tight">{edu.institution}</h3>
                          <p className="text-gray-500 text-sm font-semibold">{edu.degree} {edu.field_of_study && `— ${edu.field_of_study}`}</p>
                          <p className="text-gray-400 text-xs mt-1">{edu.start_year} – {edu.end_year || 'Present'} {edu.grade && `• ${edu.grade}`} {edu.board_name && `• ${edu.board_name}`}</p>
                          {edu.description && <p className="text-gray-600 text-sm mt-2 whitespace-pre-wrap line-clamp-2">{edu.description}</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button onClick={() => editEducation(edu)} className="p-2 bg-gray-100 rounded hover:bg-gray-200"><FiEdit2 /></button>
                        <button onClick={() => deleteEducation(edu.id)} className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200"><FiTrash2 /></button>
                      </div>
                    </div>
                  ))}
                  {educations.length === 0 && <p className="text-gray-500 text-center py-10 bg-gray-50 border border-dashed rounded-xl">No education entries yet.</p>}
                </div>
              )}
            </div>
          </div>
        )}

        {/* SKILLS TAB */}
        {activeTab === 'skills' && (
          <div className="space-y-8">
            {/* Sub-Navigation */}
            <div className="flex border-b border-gray-200">
              <button 
                onClick={() => setSkillsActiveSection('skills')}
                className={`px-6 py-3 font-bold text-sm transition-all border-b-2 ${skills_activeSection === 'skills' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              >
                Manage Skills
              </button>
              <button 
                onClick={() => setSkillsActiveSection('categories')}
                className={`px-6 py-3 font-bold text-sm transition-all border-b-2 ${skills_activeSection === 'categories' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              >
                Main Branches / Categories
              </button>
            </div>

            {skills_activeSection === 'skills' ? (
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
              {/* FORMS COLUMN */}
              <div className="xl:col-span-1 space-y-8">
                
                {/* Skill Form */}
                <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-fit">
                  <h2 className="text-xl font-bold mb-6">{s_editingId ? 'Edit Skill' : 'Add New Skill'}</h2>
                  <form onSubmit={handleSkillSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1">
                        Skill Name {s_editingId ? '*' : '(Comma separated for multiple) *'}
                      </label>
                      <input required type="text" value={s_name} onChange={e => setSName(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="e.g. React, Node.js, Python" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Branch *</label>
                      <select required value={s_categoryId} onChange={e => setSCategoryId(e.target.value)} className="w-full border p-2 rounded text-sm focus:outline-black">
                        <option value="">Select a Branch...</option>
                        {skillCategories.map(cat => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                      <button type="button" onClick={() => setSkillsActiveSection('categories')} className="text-xs text-blue-600 hover:underline mt-1 font-bold">Manage Branches &rarr;</button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-semibold mb-1">Level</label>
                        <select value={s_level} onChange={e => setSLevel(e.target.value)} className="w-full border p-2 rounded text-sm focus:outline-black">
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                          <option value="Expert">Expert</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Priority</label>
                        <input type="number" value={s_priority} onChange={e => setSPriority(Number(e.target.value))} className="w-full border p-2 rounded text-sm focus:outline-black" />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="is_featured" checked={s_isFeatured} onChange={e => setSIsFeatured(e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" />
                      <label htmlFor="is_featured" className="text-sm font-semibold select-none cursor-pointer">Feature this skill</label>
                    </div>
                    {s_error && <p className="text-red-500 text-xs">{s_error}</p>}
                    <div className="flex gap-2 pt-2">
                      <button disabled={formLoading} type="submit" className="flex-1 bg-black text-white py-2 rounded font-bold hover:bg-gray-800 disabled:opacity-50">
                        {formLoading ? 'Saving...' : (s_editingId ? 'Update Skill' : 'Add Skill')}
                      </button>
                      {s_editingId && <button type="button" onClick={resetSkillForm} className="bg-gray-200 px-4 rounded font-bold hover:bg-gray-300">Cancel</button>}
                    </div>
                  </form>
                </div>
              </div>

              {/* LIST COLUMN */}
              <div className="xl:col-span-2 space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold">Skills by Branch</h2>
                  <AdminToolbar type="Skills" count={skills.length} />
                </div>
                
                {loading ? (
                  <div className="flex justify-center py-20">
                    <div className="w-10 h-10 border-4 border-black/10 border-t-black rounded-full animate-spin" />
                  </div>
                ) : (
                  <div className="space-y-10 pb-20">
                    {groupedSkills.map((group) => (
                      <div key={group.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                        {/* Branch Header */}
                        <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-center justify-between group/branch">
                          <div className="flex items-center gap-4">
                            {group.icon_name && (
                              <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center text-gray-500 font-bold uppercase text-[10px]">
                                {group.icon_name.substring(0, 2)}
                              </div>
                            )}
                            <div className="flex flex-col">
                              <h3 className="font-bold text-lg leading-tight">{group.name}</h3>
                              <span className="text-xs text-gray-500">{group.items.length} Skills • Order: {group.display_order}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 opacity-0 group-hover/branch:opacity-100 transition-opacity">
                            <button onClick={() => editCategory(group)} className="p-2 bg-white border rounded hover:bg-gray-100 transition-colors" title="Edit Branch"><FiEdit2 size={14} /></button>
                            <button onClick={() => deleteCategory(group.id)} className="p-2 bg-white border text-red-600 rounded hover:bg-red-50 transition-colors" title="Delete Branch"><FiTrash2 size={14} /></button>
                          </div>
                        </div>

                        {/* Skills inside this Branch */}
                        <div className="p-6">
                          <div className="flex flex-wrap gap-3">
                            {group.items.map((skill) => (
                              <div
                                key={skill.id}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm transition-all ${
                                  skill.is_featured ? 'bg-yellow-50 border-yellow-200 text-yellow-800 shadow-sm' : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
                                }`}
                              >
                                <button 
                                  onClick={() => toggleSkillFeatured(skill)}
                                  className="focus:outline-none"
                                  title={skill.is_featured ? "Unfeature skill" : "Feature skill"}
                                >
                                  <FiStar size={14} className={skill.is_featured ? "text-yellow-500 fill-current" : "text-gray-300 hover:text-yellow-400"} />
                                </button>
                                <span className="font-semibold">{skill.name}</span>
                                <div className="flex items-center gap-1 border-l border-gray-300 pl-2 ml-1">
                                  <button onClick={() => editSkill(skill)} className="p-1 text-gray-400 hover:text-black transition-colors" title="Edit Skill">
                                    <FiEdit2 size={12} />
                                  </button>
                                  <button onClick={() => deleteSkill(skill.id)} className="p-1 text-gray-400 hover:text-red-500 transition-colors" title="Delete Skill">
                                    <FiTrash2 size={12} />
                                  </button>
                                </div>
                              </div>
                            ))}
                            {group.items.length === 0 && (
                              <p className="text-sm text-gray-400 italic">No skills in this branch yet.</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}

                    {skillCategories.length === 0 && (
                      <div className="text-center py-10 bg-gray-50 border border-dashed rounded-xl">
                        <p className="text-gray-500">No branches configured yet. Create a branch first.</p>
                      </div>
                    )}

                    {uncategorizedSkills.length > 0 && (
                      <div className="bg-white rounded-xl border border-red-200 overflow-hidden shadow-sm">
                        <div className="bg-red-50 border-b border-red-200 px-6 py-4 flex items-center justify-between">
                          <div className="flex flex-col">
                            <h3 className="font-bold text-lg text-red-600">Uncategorized</h3>
                            <span className="text-xs text-red-500">Needs branch assignment</span>
                          </div>
                        </div>
                        <div className="p-6">
                          <div className="flex flex-wrap gap-3">
                            {uncategorizedSkills.map((skill) => (
                              <div key={skill.id} className="flex items-center gap-2 px-3 py-1.5 rounded-full border bg-white border-red-200 text-red-700 text-sm">
                                <span className="font-semibold">{skill.name}</span>
                                <div className="flex items-center gap-1 border-l border-red-200 pl-2 ml-1">
                                  <button onClick={() => editSkill(skill)} className="p-1 text-red-400 hover:text-red-600 transition-colors" title="Edit">
                                    <FiEdit2 size={12} />
                                  </button>
                                  <button onClick={() => deleteSkill(skill.id)} className="p-1 text-red-400 hover:text-red-600 transition-colors" title="Delete">
                                    <FiTrash2 size={12} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Category Form */}
                <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-fit">
                  <h2 className="text-xl font-bold mb-6">{cat_editingId ? 'Edit Branch' : 'Add New Branch'}</h2>
                  <form onSubmit={handleCategorySubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1">Branch Name *</label>
                      <input required type="text" value={cat_name} onChange={e => setCatName(e.target.value)} className="w-full border p-2 rounded focus:outline-black" placeholder="e.g. Frontend, Machine Learning" />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-1">Display Order</label>
                      <input type="number" value={cat_displayOrder} onChange={e => setCatDisplayOrder(Number(e.target.value))} className="w-full border p-2 rounded text-sm focus:outline-black" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Icon Name (Optional)</label>
                      <input type="text" value={cat_iconName} onChange={e => setCatIconName(e.target.value)} className="w-full border p-2 rounded text-sm focus:outline-black" placeholder="e.g. brain, server, database, cpu, monitor" />
                      <p className="text-[10px] text-gray-400 mt-1">Available: monitor, server, cpu, layers, database, code, box, zap, globe, cloud, shield, brain</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1">Description (Optional)</label>
                      <textarea rows="3" value={cat_description} onChange={e => setCatDescription(e.target.value)} className="w-full border p-2 rounded text-sm focus:outline-black" placeholder="Brief description shown on the skill card..." />
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button disabled={formLoading} type="submit" className="flex-1 bg-black text-white py-2 rounded font-bold hover:bg-gray-800 disabled:opacity-50">
                        {formLoading ? 'Saving...' : (cat_editingId ? 'Update Branch' : 'Create Branch')}
                      </button>
                      {cat_editingId && <button type="button" onClick={resetCategoryForm} className="bg-gray-200 px-4 rounded font-bold hover:bg-gray-300">Cancel</button>}
                    </div>
                  </form>
                </div>

                {/* Category List */}
                <div className="lg:col-span-2">
                  <h2 className="text-xl font-bold mb-6">Configured Branches ({skillCategories.length})</h2>
                  <div className="space-y-3">
                    {skillCategories.map(cat => (
                      <div key={cat.id} className="bg-white p-4 rounded-lg border flex justify-between items-center hover:border-black transition-all group">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-neutral-900 text-white rounded-lg flex items-center justify-center font-black text-xs uppercase shadow-lg shadow-black/10">
                            {cat.icon_name ? cat.icon_name.substring(0, 2).toUpperCase() : 'B'}
                          </div>
                          <div>
                            <p className="font-bold text-lg leading-none">{cat.name}</p>
                            <p className="text-[10px] text-black/40 font-black uppercase tracking-widest mt-1">
                              Order: {cat.display_order} • Icon: {cat.icon_name || 'none'} • {skills.filter(s => s.category_id === cat.id).length} Skills
                            </p>
                            {cat.description && <p className="text-[11px] text-black/30 mt-1 line-clamp-1">{cat.description}</p>}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => editCategory(cat)} className="p-2 bg-gray-100 rounded hover:bg-gray-200 transition-colors"><FiEdit2 size={14} /></button>
                          <button onClick={() => deleteCategory(cat.id)} className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"><FiTrash2 size={14} /></button>
                        </div>
                      </div>
                    ))}
                    {skillCategories.length === 0 && (
                      <p className="text-gray-500 text-center py-10 bg-gray-50 border border-dashed rounded-xl">No branches configured yet.</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
