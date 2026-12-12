import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PlusCircle, Edit, Trash2, ShieldAlert, X, Save, 
  Upload, Check, AlertCircle, Loader2, Image as ImageIcon 
} from 'lucide-react';
import { supabase } from '../supabase/client';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form states
  const [formData, setFormData] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const defaultProjects = [
    // Category 1: Intelligent Healthcare and AI Diagnostics Platform
    {
      title: 'COVID-19 AI Diagnostics',
      description: 'Deep learning models for rapid diagnosis of COVID-19 using chest X-rays and CT scans, featuring lung segmentation and severity assessment.',
      category: 'Intelligent Healthcare and AI Diagnostics Platform',
      status: 'Completed',
      tags: ['Deep Learning', 'Diagnostics', 'COVID-19', 'Healthcare'],
      image_url: 'https://images.unsplash.com/photo-1584036561566-baf241f8e448?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Brain Tumor Detection',
      description: 'Automated MRI image segmentation and classification system using multi-modal convolutional neural networks (CNNs) for early brain tumor identification.',
      category: 'Intelligent Healthcare and AI Diagnostics Platform',
      status: 'Ongoing',
      tags: ['Brain Tumor', 'MRI', 'CNN', 'Healthcare'],
      image_url: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Leukemia Cell Classification',
      description: 'Microscopic blood smear image analysis system using deep learning for rapid classification of leukemia cell subtypes, enhancing clinical decision support.',
      category: 'Intelligent Healthcare and AI Diagnostics Platform',
      status: 'Ongoing',
      tags: ['Leukemia', 'Image Classification', 'Hematology', 'Deep Learning'],
      image_url: 'https://images.unsplash.com/photo-1579154204601-01588f351167?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Heart Disease Prediction',
      description: 'Predictive analytics framework leveraging machine learning classifiers to assess heart disease risk based on patient clinical history and real-time vital streams.',
      category: 'Intelligent Healthcare and AI Diagnostics Platform',
      status: 'Completed',
      tags: ['Machine Learning', 'Cardiovascular', 'Predictive Analytics'],
      image_url: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Automatic Wound Detection',
      description: 'Real-time wound localization, tissue classification, and healing progress tracking using mobile vision models for remote patient monitoring.',
      category: 'Intelligent Healthcare and AI Diagnostics Platform',
      status: 'Ongoing',
      tags: ['Computer Vision', 'Wound Care', 'Mobile Health', 'Diagnostics'],
      image_url: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Pandemic Monitoring Systems',
      description: 'Big data analytics and contact tracing platforms for real-time pandemic propagation modeling, resource allocation, and threat mitigation.',
      category: 'Intelligent Healthcare and AI Diagnostics Platform',
      status: 'Completed',
      tags: ['Pandemic', 'Data Analytics', 'Epidemiology', 'Smart Systems'],
      image_url: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?auto=format&fit=crop&w=600&q=80'
    },

    // Category 2: Secure IoT, IIoT and Cyber Physical Security Frameworks
    {
      title: 'APT Detection for IIoT',
      description: 'Advanced Persistent Threat detection framework designed for Industrial IoT environments, utilizing network behavior profiling and anomaly detection.',
      category: 'Secure IoT, IIoT and Cyber Physical Security Frameworks',
      status: 'Ongoing',
      tags: ['IIoT', 'APT Detection', 'Cybersecurity', 'Industrial'],
      image_url: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Insider Threat Detection',
      description: 'Machine learning models for identifying anomalous user activity, unauthorized access attempts, and data exfiltration in enterprise networks.',
      category: 'Secure IoT, IIoT and Cyber Physical Security Frameworks',
      status: 'Completed',
      tags: ['Insider Threat', 'Anomaly Detection', 'Security', 'AI'],
      image_url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Cloud Security Frameworks',
      description: 'Secure multi-tenant architecture and dynamic, automated risk assessment protocols for public and private cloud infrastructures.',
      category: 'Secure IoT, IIoT and Cyber Physical Security Frameworks',
      status: 'Ongoing',
      tags: ['Cloud Security', 'Risk Assessment', 'Infrastructure', 'Security'],
      image_url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Ransomware Detection',
      description: 'Early detection systems analyzing system call patterns and file modification behaviors to neutralize ransomware threats in smart environments.',
      category: 'Secure IoT, IIoT and Cyber Physical Security Frameworks',
      status: 'Completed',
      tags: ['Ransomware', 'Behavioral Analysis', 'Cyber Defense', 'Security'],
      image_url: 'https://images.unsplash.com/photo-1601597111158-2fceff270190?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'IoT Security for Healthcare and Transportation',
      description: 'Lightweight cryptographic protocols and intrusion detection mechanisms engineered for medical devices and connected transit fleets.',
      category: 'Secure IoT, IIoT and Cyber Physical Security Frameworks',
      status: 'Ongoing',
      tags: ['IoT Security', 'Healthcare IoT', 'Smart Transit', 'Intrusion Detection'],
      image_url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Ethical Hacking and Threat Analysis',
      description: 'Penetration testing automation suites and vulnerability scanners tailored for cyber-physical systems and complex enterprise architectures.',
      category: 'Secure IoT, IIoT and Cyber Physical Security Frameworks',
      status: 'Completed',
      tags: ['Ethical Hacking', 'Penetration Testing', 'Threat Analysis'],
      image_url: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=600&q=80'
    },

    // Category 3: Blockchain-enabled Smart and Secure Systems
    {
      title: 'Blockchain-based Smart City Authentication',
      description: 'Decentralized identity and access control protocols enabling secure, trustless authentication across diverse smart city services.',
      category: 'Blockchain-enabled Smart and Secure Systems',
      status: 'Ongoing',
      tags: ['Blockchain', 'Smart City', 'Authentication', 'Decentralized'],
      image_url: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Secure Key Exchange Protocols',
      description: 'Cryptographic key exchange mechanisms using blockchain registers to establish secure communication links in trustless environments.',
      category: 'Blockchain-enabled Smart and Secure Systems',
      status: 'Completed',
      tags: ['Key Exchange', 'Cryptography', 'Trust Management', 'Security'],
      image_url: 'https://images.unsplash.com/photo-1508847154043-be12a3bc4b1c?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Blockchain-enabled VANET Systems',
      description: 'Decentralized, tamper-proof message verification and reputation systems for Vehicular Ad-hoc Networks (VANETs).',
      category: 'Blockchain-enabled Smart and Secure Systems',
      status: 'Ongoing',
      tags: ['VANET', 'Blockchain', 'Vehicular Networks', 'Security'],
      image_url: 'https://images.unsplash.com/photo-1558441719-ff34b0524a24?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Pandemic Isolation and Monitoring Systems',
      description: 'Tamper-proof blockchain ledger systems for secure, privacy-preserving tracking of quarantine compliance and health credentials.',
      category: 'Blockchain-enabled Smart and Secure Systems',
      status: 'Completed',
      tags: ['Blockchain', 'Pandemic Control', 'Data Privacy', 'Monitoring'],
      image_url: 'https://images.unsplash.com/photo-1584931423298-c576fda54bd2?auto=format&fit=crop&w=600&q=80'
    },

    // Category 4: Intelligent Vision and Surveillance Systems
    {
      title: 'Helmet Violation Detection',
      description: 'Edge AI computer vision models deployed on traffic cameras for real-time automatic detection of motorcyclists riding without helmets.',
      category: 'Intelligent Vision and Surveillance Systems',
      status: 'Completed',
      tags: ['Computer Vision', 'Traffic Safety', 'Object Detection', 'Surveillance'],
      image_url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Human Detection and Tracking',
      description: 'Multi-camera surveillance integration for seamless human detection, cross-camera tracking, and crowd density anomaly identification.',
      category: 'Intelligent Vision and Surveillance Systems',
      status: 'Ongoing',
      tags: ['Surveillance', 'Tracking', 'Deep Learning', 'Computer Vision'],
      image_url: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Video Summarization Frameworks',
      description: 'Semantic analysis and keyframe extraction algorithms designed to convert hours of CCTV footage into short, actionable visual summaries.',
      category: 'Intelligent Vision and Surveillance Systems',
      status: 'Ongoing',
      tags: ['Video Analytics', 'Summarization', 'AI', 'Surveillance'],
      image_url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Object Recognition for Visually Impaired Individuals',
      description: 'Real-time, low-latency object recognition and auditory feedback systems deployed on smart wearables to assist visually impaired people.',
      category: 'Intelligent Vision and Surveillance Systems',
      status: 'Completed',
      tags: ['Assistive Tech', 'Object Recognition', 'Wearables', 'Vision'],
      image_url: 'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Accident Detection Systems',
      description: 'Real-time CCTV stream analysis utilizing optical flow and velocity thresholding to detect traffic accidents and trigger emergency alerts.',
      category: 'Intelligent Vision and Surveillance Systems',
      status: 'Ongoing',
      tags: ['Accident Detection', 'Surveillance', 'CCTV', 'AI'],
      image_url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=600&q=80'
    },

    // Category 5: Smart Transportation and Urban Intelligence
    {
      title: 'Smart Waste Management using VANET',
      description: 'Dynamic route optimization and fill-level tracking for waste collection vehicles leveraging vehicular ad-hoc networks.',
      category: 'Smart Transportation and Urban Intelligence',
      status: 'Completed',
      tags: ['Smart City', 'VANET', 'Waste Management', 'IoT'],
      image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Transportation Security Analysis',
      description: 'Cyber vulnerability assessments, attack path modeling, and secure routing protocols for modern urban mass transit systems.',
      category: 'Smart Transportation and Urban Intelligence',
      status: 'Ongoing',
      tags: ['Transportation Security', 'Threat Modeling', 'Urban Planning'],
      image_url: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Smart Parking Systems',
      description: 'IoT-enabled occupancy sensing, smart reservation, and indoor navigation aids for urban parking facilities.',
      category: 'Smart Transportation and Urban Intelligence',
      status: 'Completed',
      tags: ['Smart Parking', 'IoT', 'Urban Mobility', 'Smart City'],
      image_url: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Accident Detection Systems',
      description: 'Vehicular telemetry and sensor fusion systems for on-board collision detection and immediate automated emergency messaging (eCall).',
      category: 'Smart Transportation and Urban Intelligence',
      status: 'Ongoing',
      tags: ['Accident Detection', 'Vehicular Tech', 'Telematics', 'Safety'],
      image_url: 'https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Intelligent Traffic Monitoring',
      description: 'Real-time traffic flow control and adaptive signal scheduling powered by machine learning to reduce urban congestion.',
      category: 'Smart Transportation and Urban Intelligence',
      status: 'Ongoing',
      tags: ['Traffic Control', 'Congestion Prediction', 'Smart City', 'ML'],
      image_url: 'https://images.unsplash.com/photo-1494522858153-f369ca074431?auto=format&fit=crop&w=600&q=80'
    },

    // Category 6: Multimedia Intelligence and Visual Computing
    {
      title: 'HEVC and H.264 Video Coding Optimization',
      description: 'Low-latency and high-efficiency video coding algorithms optimized for high-definition real-time streaming services.',
      category: 'Multimedia Intelligence and Visual Computing',
      status: 'Completed',
      tags: ['HEVC', 'H.264', 'Video Coding', 'Compression'],
      image_url: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Real-time Video Processing',
      description: 'Hardware-accelerated image enhancement, denoising, and stabilization algorithms for live high-frame-rate video feeds.',
      category: 'Multimedia Intelligence and Visual Computing',
      status: 'Ongoing',
      tags: ['Video Processing', 'Real-time', 'Hardware Acceleration'],
      image_url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Image Forgery Detection',
      description: 'Passive forensic techniques utilizing metadata analysis and compression artifact tracing to detect image manipulation and deepfakes.',
      category: 'Multimedia Intelligence and Visual Computing',
      status: 'Completed',
      tags: ['Image Forensics', 'Forgery Detection', 'Security', 'Visual Computing'],
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Motion Compensation Optimization',
      description: 'High-performance motion estimation algorithms in fractional-pixel precision for next-generation video encoders.',
      category: 'Multimedia Intelligence and Visual Computing',
      status: 'Completed',
      tags: ['Motion Compensation', 'Video Compression', 'Optimization'],
      image_url: 'https://images.unsplash.com/photo-1502224562085-639556652f33?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Light Field Coding',
      description: 'Compression frameworks for multidimensional light field datasets, enabling immersive 3D visualization and AR/VR streaming.',
      category: 'Multimedia Intelligence and Visual Computing',
      status: 'Ongoing',
      tags: ['Light Field', 'Immersive Media', 'Data Compression', 'Visual Computing'],
      image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
    },

    // Category 7: Human-Centered Intelligent and Assistive Technologies
    {
      title: 'Assistive Systems for Visually Impaired People',
      description: 'Wearable ultrasonic and computer-vision-based navigation devices providing haptic and auditory path guidance.',
      category: 'Human-Centered Intelligent and Assistive Technologies',
      status: 'Completed',
      tags: ['Assistive Tech', 'Navigation', 'Accessibility', 'HCI'],
      image_url: 'https://images.unsplash.com/photo-1543599538-a59518cc1c46?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Cognitive Robotics Middleware',
      description: 'Robot Operating System (ROS) middleware for intuitive human-robot collaboration, adaptive task learning, and safety monitoring.',
      category: 'Human-Centered Intelligent and Assistive Technologies',
      status: 'Ongoing',
      tags: ['Robotics', 'HCI', 'Middleware', 'ROS'],
      image_url: 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Sentiment Analysis and Behavioral Intelligence',
      description: 'Natural Language Processing (NLP) models designed for mental health tracking and behavioral sentiment monitoring from text feeds.',
      category: 'Human-Centered Intelligent and Assistive Technologies',
      status: 'Ongoing',
      tags: ['Sentiment Analysis', 'Behavioral AI', 'NLP', 'HCI'],
      image_url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Mobile Application User Analytics',
      description: 'Privacy-preserving user behavior analytics, heatmap generators, and accessibility optimization tools for mobile application development.',
      category: 'Human-Centered Intelligent and Assistive Technologies',
      status: 'Completed',
      tags: ['User Analytics', 'HCI', 'Mobile Dev', 'Analytics'],
      image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const handleSeedDefaultProjects = async () => {
    if (!window.confirm('This will clear all current projects in the database and seed the 35 default category-wise projects. Are you sure you want to proceed?')) {
      return;
    }
    setFormLoading(true);
    setError(null);
    try {
      const { error: deleteError } = await supabase
        .from('projects')
        .delete()
        .neq('title', '___never_match_this___');

      if (deleteError) throw deleteError;

      const { error: insertError } = await supabase
        .from('projects')
        .insert(defaultProjects);

      if (insertError) throw insertError;

      alert('Successfully seeded 35 default projects!');
      fetchData();
    } catch (err) {
      console.error(err);
      setError('Seeding failed: ' + err.message);
    } finally {
      setFormLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const table = activeTab === 'projects' ? 'projects' : 
                    activeTab === 'publications' ? 'publications' : 'team_members';
      
      const { data, error } = await supabase
        .from(table)
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setItems(data || []);
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Failed to fetch data. Make sure your Supabase tables are created.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (item = null) => {
    setEditingItem(item);
    if (item) {
      setFormData(item);
      setImagePreview(item.image_url);
    } else {
      setFormData(getDefaultFormData());
      setImagePreview(null);
    }
    setImageFile(null);
    setIsModalOpen(true);
  };

  const getDefaultFormData = () => {
    if (activeTab === 'projects') {
      return { title: '', description: '', category: 'Intelligent Healthcare and AI Diagnostics Platform', status: 'Ongoing', tags: [] };
    } else if (activeTab === 'publications') {
      return { title: '', authors: '', venue: '', year: new Date().getFullYear(), category: 'Journal', abstract: '' };
    } else {
      return { name: '', role: '', bio: '', linkedin: '', scholar: '', email: '' };
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const uploadImage = async (file) => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${activeTab}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('images').getPublicUrl(filePath);
      return data.publicUrl;
    } catch (err) {
      console.error('Upload error:', err);
      throw new Error('Image upload failed');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setError(null);

    try {
      let finalImageUrl = formData.image_url;

      if (imageFile) {
        finalImageUrl = await uploadImage(imageFile);
      }

      const table = activeTab === 'projects' ? 'projects' : 
                    activeTab === 'publications' ? 'publications' : 'team_members';
      
      let payload = { ...formData };
      
      // Only include image_url for non-publication tabs
      if (activeTab !== 'publications') {
        payload.image_url = finalImageUrl;
      } else {
        delete payload.image_url; // Ensure no image_url is sent for publications
      }
      
      // Remove tags if empty string for projects
      if (activeTab === 'projects' && typeof payload.tags === 'string') {
        payload.tags = payload.tags.split(',').map(t => t.trim()).filter(t => t !== '');
      }

      let result;
      if (editingItem) {
        result = await supabase
          .from(table)
          .update(payload)
          .eq('id', editingItem.id);
      } else {
        result = await supabase
          .from(table)
          .insert([payload]);
      }

      if (result.error) throw result.error;

      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      setError(err.message);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      const table = activeTab === 'projects' ? 'projects' : 
                    activeTab === 'publications' ? 'publications' : 'team_members';
      
      const { error } = await supabase
        .from(table)
        .delete()
        .eq('id', id);

      if (error) throw error;
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      {/* Header */}
      <section className="section container" style={{ paddingBottom: '2rem' }}>
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.85rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <ShieldAlert size={34} color="var(--color-primary)" />
            <h1 className="page-hero-title" style={{ margin: 0 }}>
              Admin <span className="text-gradient">Dashboard</span>
            </h1>
          </div>
          <p className="page-hero-subtitle">
            Real-time control panel for VISTA content.
          </p>
        </motion.div>
      </section>

      {/* Tabs & Content */}
      <section className="container section" style={{ paddingTop: '1rem' }}>
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '2rem',
          padding: '0.45rem',
          backgroundColor: 'var(--color-surface-subtle)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--glass-border)',
          flexWrap: 'wrap'
        }}>
          {['projects', 'publications', 'team'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                flex: '1 1 90px',
                minHeight: '44px',
                background: activeTab === tab ? 'var(--color-primary)' : 'none',
                border: 'none',
                padding: '0.7rem 0.6rem',
                borderRadius: 'var(--radius-md)',
                fontSize: 'clamp(0.85rem, 2vw, 1rem)',
                fontWeight: '600',
                color: activeTab === tab ? '#fff' : 'var(--color-text-light)',
                cursor: 'pointer',
                transition: 'all 0.25s ease'
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {error && (
          <div style={{
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.3)',
            color: '#EF4444',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', gap: '1rem', flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.8rem)', margin: 0 }}>Manage {activeTab}</h2>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {activeTab === 'projects' && (
              <Button onClick={handleSeedDefaultProjects} variant="outline" disabled={formLoading}>
                Seed Default Projects
              </Button>
            )}
            <Button onClick={() => handleOpenModal()} variant="primary">
              <PlusCircle size={18} /> Add {activeTab === 'team' ? 'Member' : activeTab.slice(0, -1)}
            </Button>
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
            <Loader2 size={48} className="spin" color="var(--color-primary)" />
          </div>
        ) : (
          <Card style={{ padding: '1.5rem', overflowX: 'auto' }} hoverEffect={false}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--glass-border)' }}>
                  <th style={{ padding: '1rem', color: 'var(--color-text-light)' }}>
                    {activeTab === 'team' ? 'Name' : 'Title'}
                  </th>
                  <th style={{ padding: '1rem', color: 'var(--color-text-light)' }}>
                    {activeTab === 'projects' ? 'Category' : activeTab === 'publications' ? 'Year' : 'Role'}
                  </th>
                  <th style={{ padding: '1rem', color: 'var(--color-text-light)', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan="3" style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-text-light)' }}>
                      No {activeTab} found. Add your first one!
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr key={item.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                      <td style={{ padding: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          {(item.image_url && activeTab !== 'publications') && (
                            <img 
                              src={item.image_url} 
                              alt="" 
                              style={{ width: '40px', height: '40px', borderRadius: activeTab === 'team' ? '50%' : '4px', objectFit: 'cover' }} 
                            />
                          )}
                          <span style={{ fontWeight: '500' }}>{item.title || item.name}</span>
                        </div>
                      </td>
                      <td style={{ padding: '1rem' }}>{item.category || item.year || item.role}</td>
                      <td style={{ padding: '1rem', textAlign: 'right' }}>
                        <button 
                          onClick={() => handleOpenModal(item)}
                          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', marginRight: '1rem' }}
                        >
                          <Edit size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(item.id)}
                          style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </Card>
        )}
      </section>

      {/* Modal Form */}
      <AnimatePresence>
        {isModalOpen && (
          <div style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1300, padding: 'clamp(0.75rem, 3vw, 2rem)'
          }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="glass"
              style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', padding: 'clamp(1.25rem, 4vw, 2.5rem)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.8rem)', margin: 0 }}>
                  {editingItem ? 'Edit' : 'Add'} {activeTab.slice(0, -1)}
                </h2>
                <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--color-text-light)', cursor: 'pointer', padding: '0.25rem' }}>
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {/* Common Image Upload for Team & Projects (Removed for Publications) */}
                {(activeTab === 'team' || activeTab === 'projects') && (
                  <div style={{ textAlign: 'center' }}>
                    <div
                      onClick={() => document.getElementById('imageInput').click()}
                      style={{
                        width: activeTab === 'team' ? '120px' : '100%',
                        height: activeTab === 'team' ? '120px' : '180px',
                        margin: '0 auto 0.75rem',
                        borderRadius: activeTab === 'team' ? '50%' : 'var(--radius-md)',
                        border: '2px dashed var(--glass-border)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        overflow: 'hidden',
                        position: 'relative',
                        backgroundColor: 'var(--color-surface-subtle)'
                      }}
                    >
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <>
                          <Upload size={32} color="var(--color-text-light)" />
                          <span style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--color-text-light)' }}>Upload Image</span>
                        </>
                      )}
                    </div>
                    <input id="imageInput" type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
                  </div>
                )}

                {/* Dynamic Fields based on tab */}
                {activeTab === 'projects' && (
                  <>
                    <input name="title" placeholder="Project Title" value={formData.title || ''} onChange={handleInputChange} required style={inputStyle} />
                    <textarea name="description" placeholder="Project Description" value={formData.description || ''} onChange={handleInputChange} style={{ ...inputStyle, minHeight: '100px' }} />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                      <select name="category" value={formData.category || ''} onChange={handleInputChange} style={inputStyle}>
                        <option>Intelligent Healthcare and AI Diagnostics Platform</option>
                        <option>Secure IoT, IIoT and Cyber Physical Security Frameworks</option>
                        <option>Blockchain-enabled Smart and Secure Systems</option>
                        <option>Intelligent Vision and Surveillance Systems</option>
                        <option>Smart Transportation and Urban Intelligence</option>
                        <option>Multimedia Intelligence and Visual Computing</option>
                        <option>Human-Centered Intelligent and Assistive Technologies</option>
                      </select>
                      <select name="status" value={formData.status || ''} onChange={handleInputChange} style={inputStyle}>
                        <option>Ongoing</option>
                        <option>Completed</option>
                      </select>
                    </div>
                    <input name="tags" placeholder="Tags (comma separated)" value={formData.tags || ''} onChange={handleInputChange} style={inputStyle} />
                  </>
                )}

                {activeTab === 'publications' && (
                  <>
                    <input name="title" placeholder="Publication Title" value={formData.title || ''} onChange={handleInputChange} required style={inputStyle} />
                    <input name="authors" placeholder="Authors (comma separated)" value={formData.authors || ''} onChange={handleInputChange} required style={inputStyle} />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                      <input name="venue" placeholder="Venue (Journal/Conf)" value={formData.venue || ''} onChange={handleInputChange} style={inputStyle} />
                      <input name="year" type="number" placeholder="Year" value={formData.year || ''} onChange={handleInputChange} style={inputStyle} />
                    </div>
                    <textarea name="abstract" placeholder="Abstract (optional)" value={formData.abstract || ''} onChange={handleInputChange} style={{ ...inputStyle, minHeight: '120px' }} />
                  </>
                )}

                {activeTab === 'team' && (
                  <>
                    <input name="name" placeholder="Full Name" value={formData.name || ''} onChange={handleInputChange} required style={inputStyle} />
                    <input name="role" placeholder="Role (e.g. PhD Student)" value={formData.role || ''} onChange={handleInputChange} style={inputStyle} />
                    <textarea name="bio" placeholder="Short Bio" value={formData.bio || ''} onChange={handleInputChange} style={{ ...inputStyle, minHeight: '80px' }} />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                      <input name="linkedin" placeholder="LinkedIn URL" value={formData.linkedin || ''} onChange={handleInputChange} style={inputStyle} />
                      <input name="scholar" placeholder="Scholar URL" value={formData.scholar || ''} onChange={handleInputChange} style={inputStyle} />
                    </div>
                    <input name="email" type="email" placeholder="Email Address" value={formData.email || ''} onChange={handleInputChange} style={inputStyle} />
                  </>
                )}

                <div style={{ display: 'flex', gap: '0.85rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsModalOpen(false)}
                    style={{ flex: '1 1 110px' }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={formLoading}
                    style={{ flex: '2 1 160px', gap: '0.5rem' }}
                  >
                    {formLoading ? <Loader2 size={18} className="spin" /> : editingItem ? <Check size={18} /> : <Save size={18} />}
                    {formLoading ? 'Saving...' : editingItem ? 'Update' : 'Save'}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '0.8rem 1rem',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--glass-border)',
  backgroundColor: 'rgba(255,255,255,0.05)',
  color: 'var(--color-text)',
  fontSize: '1rem',
  outline: 'none',
  transition: 'border-color 0.3s'
};

export default Admin;
