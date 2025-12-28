import React, { useState, useEffect } from 'react';
import { Shield, CheckCircle2, Circle, Download, Upload, Search, AlertTriangle, History, Save, Calendar, FileText, Plus, ChevronDown } from 'lucide-react';

const SecurityAuditApp = () => {
  const [selectedFramework, setSelectedFramework] = useState('');
  const [checklists, setChecklists] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [progress, setProgress] = useState({});
  const [auditHistory, setAuditHistory] = useState([]);
  const [draftHistory, setDraftHistory] = useState([]);
  const [currentAuditName, setCurrentAuditName] = useState('');
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [isDraft, setIsDraft] = useState(true);
  const [showFrameworkDropdown, setShowFrameworkDropdown] = useState(false);

  const frameworks = {
    'ISO-27001': {
      name: 'ISO 27001:2022',
      description: 'Information Security Management System',
      categories: [
        {
          name: 'Organizational Controls',
          items: [
            'Information security policies defined and approved',
            'Information security roles and responsibilities assigned',
            'Segregation of duties implemented',
            'Management responsibilities documented',
            'Contact with authorities established',
            'Contact with special interest groups maintained',
            'Threat intelligence processes established'
          ]
        },
        {
          name: 'People Controls',
          items: [
            'Screening procedures before employment',
            'Terms and conditions of employment include security responsibilities',
            'Information security awareness, education and training program',
            'Disciplinary process established',
            'Responsibilities after termination or change defined',
            'Confidentiality or non-disclosure agreements signed'
          ]
        },
        {
          name: 'Physical Controls',
          items: [
            'Physical security perimeters defined',
            'Physical entry controls implemented',
            'Securing offices, rooms and facilities',
            'Physical security monitoring',
            'Protection against physical and environmental threats',
            'Working in secure areas procedures',
            'Clear desk and clear screen policy',
            'Equipment siting and protection',
            'Supporting utilities secured',
            'Secure disposal or reuse of equipment'
          ]
        },
        {
          name: 'Technological Controls',
          items: [
            'User endpoint devices secured',
            'Privileged access rights managed',
            'Information access restriction implemented',
            'Access to source code restricted',
            'Secure authentication implemented',
            'Capacity management procedures',
            'Protection against malware',
            'Technical vulnerability management',
            'Information backup procedures',
            'Event logging implemented',
            'Protection of log information',
            'Administrator and operator logs',
            'Clock synchronization',
            'Secure system engineering principles',
            'Secure development policy',
            'Cryptographic controls implemented'
          ]
        }
      ]
    },
    'SOC2': {
      name: 'SOC 2 Type II',
      description: 'Service Organization Control 2',
      categories: [
        {
          name: 'Security (Common Criteria)',
          items: [
            'Access controls prevent unauthorized access',
            'System and data changes are authorized',
            'Logical and physical access restricted to authorized users',
            'System boundaries and components documented',
            'Security incidents detected and responded to',
            'Security monitoring procedures in place',
            'Vulnerability management program established'
          ]
        },
        {
          name: 'Availability',
          items: [
            'System availability commitments met',
            'Business continuity and disaster recovery plans tested',
            'Environmental protections implemented',
            'System capacity monitored and managed',
            'Backup and recovery procedures documented',
            'Redundancy measures in place'
          ]
        },
        {
          name: 'Processing Integrity',
          items: [
            'System processing is complete, valid, accurate and timely',
            'Processing errors detected and corrected',
            'Data inputs validated',
            'Processing procedures documented',
            'System outputs reviewed for accuracy'
          ]
        },
        {
          name: 'Confidentiality',
          items: [
            'Confidential information identified and classified',
            'Encryption used for confidential data',
            'Confidentiality agreements in place',
            'Access to confidential information restricted',
            'Confidential data disposal procedures'
          ]
        },
        {
          name: 'Privacy',
          items: [
            'Privacy notice provided to data subjects',
            'Data collection limited to specified purposes',
            'Consent obtained where required',
            'Data retention and disposal procedures',
            'Data subject rights processes established',
            'Third-party privacy requirements enforced'
          ]
        }
      ]
    },
    'NIST-CSF': {
      name: 'NIST Cybersecurity Framework',
      description: 'National Institute of Standards and Technology',
      categories: [
        {
          name: 'Identify',
          items: [
            'Asset management - inventory of systems and data',
            'Business environment understanding documented',
            'Governance policies and procedures established',
            'Risk assessment processes in place',
            'Risk management strategy defined',
            'Supply chain risk management program',
            'Cybersecurity roles and responsibilities assigned'
          ]
        },
        {
          name: 'Protect',
          items: [
            'Identity management and access control',
            'Awareness and training program implemented',
            'Data security measures in place',
            'Information protection processes and procedures',
            'Maintenance activities documented',
            'Protective technology deployed',
            'Secure configuration management'
          ]
        },
        {
          name: 'Detect',
          items: [
            'Anomalies and events detection processes',
            'Security continuous monitoring implemented',
            'Detection processes tested and maintained',
            'Threat intelligence integrated',
            'Logging and monitoring infrastructure',
            'Detection baseline established'
          ]
        },
        {
          name: 'Respond',
          items: [
            'Response planning documented and tested',
            'Response communications procedures',
            'Analysis and mitigation activities defined',
            'Incident response team established',
            'Improvements incorporated from lessons learned',
            'Coordination with internal and external stakeholders'
          ]
        },
        {
          name: 'Recover',
          items: [
            'Recovery planning and processes',
            'Recovery improvements from lessons learned',
            'Recovery communications with stakeholders',
            'Business continuity procedures tested',
            'Restoration timeframes defined',
            'Recovery strategy documented'
          ]
        }
      ]
    },
    'GDPR': {
      name: 'GDPR Compliance',
      description: 'General Data Protection Regulation',
      categories: [
        {
          name: 'Lawfulness and Transparency',
          items: [
            'Legal basis for processing identified',
            'Privacy notices provided to data subjects',
            'Consent mechanisms implemented where required',
            'Purpose of processing clearly defined',
            'Data minimization principles applied',
            'Accuracy and update procedures'
          ]
        },
        {
          name: 'Data Subject Rights',
          items: [
            'Right of access procedures (Subject Access Requests)',
            'Right to rectification process',
            'Right to erasure (right to be forgotten)',
            'Right to data portability mechanism',
            'Right to object procedures',
            'Rights related to automated decision making',
            'Response timeframes established (1 month)'
          ]
        },
        {
          name: 'Security Measures',
          items: [
            'Appropriate technical measures implemented',
            'Appropriate organizational measures implemented',
            'Encryption of personal data',
            'Pseudonymization techniques used',
            'Regular security testing conducted',
            'Data breach detection procedures',
            'Data breach notification procedures (72 hours)'
          ]
        },
        {
          name: 'Accountability',
          items: [
            'Data Protection Officer (DPO) appointed if required',
            'Records of processing activities maintained',
            'Data Protection Impact Assessments (DPIA) conducted',
            'Data processing agreements with processors',
            'International data transfer safeguards',
            'Regular compliance audits',
            'Privacy by design principles implemented'
          ]
        }
      ]
    },
    'PCI-DSS': {
      name: 'PCI DSS 4.0',
      description: 'Payment Card Industry Data Security Standard',
      categories: [
        {
          name: 'Build and Maintain Secure Network',
          items: [
            'Firewalls installed and configured',
            'Default passwords and security parameters changed',
            'Network segmentation implemented',
            'Network security controls documented',
            'Wireless networks secured',
            'Configuration standards established'
          ]
        },
        {
          name: 'Protect Cardholder Data',
          items: [
            'Stored cardholder data protected',
            'Cardholder data retention minimized',
            'Strong cryptography implemented for transmission',
            'Primary Account Numbers (PAN) rendered unreadable',
            'Encryption key management procedures',
            'Data storage locations documented'
          ]
        },
        {
          name: 'Maintain Vulnerability Management',
          items: [
            'Anti-malware software deployed',
            'Secure systems and applications developed',
            'Security patches applied timely',
            'Vulnerability scanning performed quarterly',
            'Web application firewall in use',
            'Change control procedures established'
          ]
        },
        {
          name: 'Implement Strong Access Control',
          items: [
            'Access to cardholder data restricted by business need',
            'Unique ID assigned to each user',
            'Physical access to cardholder data restricted',
            'Multi-factor authentication implemented',
            'Access logs maintained and reviewed',
            'User access reviews conducted'
          ]
        },
        {
          name: 'Monitor and Test Networks',
          items: [
            'Security systems and processes tracked and monitored',
            'Logging mechanisms in place',
            'Log reviews performed',
            'Security testing conducted regularly',
            'Intrusion detection systems deployed',
            'File integrity monitoring implemented'
          ]
        },
        {
          name: 'Maintain Information Security Policy',
          items: [
            'Security policy established and published',
            'Risk assessment process conducted annually',
            'Security awareness program implemented',
            'Third-party service providers managed',
            'Incident response plan documented',
            'Personnel background checks performed'
          ]
        }
      ]
    },
    'HIPAA': {
      name: 'HIPAA Security Rule',
      description: 'Health Insurance Portability and Accountability Act',
      categories: [
        {
          name: 'Administrative Safeguards',
          items: [
            'Security management process implemented',
            'Risk analysis conducted',
            'Risk management procedures',
            'Sanction policy for violations',
            'Information system activity review',
            'Security officer assigned',
            'Workforce security procedures',
            'Access authorization and establishment',
            'Workforce clearance procedures',
            'Security awareness and training program',
            'Contingency planning and disaster recovery',
            'Business associate agreements in place'
          ]
        },
        {
          name: 'Physical Safeguards',
          items: [
            'Facility access controls implemented',
            'Workstation use policies defined',
            'Workstation security measures',
            'Device and media controls',
            'Disposal procedures for ePHI',
            'Media reuse procedures',
            'Accountability tracking for hardware',
            'Data backup and storage'
          ]
        },
        {
          name: 'Technical Safeguards',
          items: [
            'Unique user identification',
            'Emergency access procedures',
            'Automatic logoff implemented',
            'Encryption and decryption mechanisms',
            'Audit controls for ePHI access',
            'Integrity controls for data alteration',
            'Authentication of users and entities',
            'Transmission security for ePHI',
            'Access controls to limit ePHI access'
          ]
        },
        {
          name: 'Policies and Documentation',
          items: [
            'Written policies and procedures',
            'Documentation retention (6 years)',
            'Periodic policy review and updates',
            'Security incident procedures documented',
            'Evaluation procedures for compliance',
            'Breach notification procedures',
            'Training records maintained'
          ]
        }
      ]
    }
  };

  useEffect(() => {
    const savedData = localStorage.getItem('securityAuditData');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setChecklists(parsed.checklists || {});
      setProgress(parsed.progress || {});
    }
    
    const savedHistory = localStorage.getItem('auditHistory');
    if (savedHistory) {
      setAuditHistory(JSON.parse(savedHistory));
    }

    const savedDrafts = localStorage.getItem('draftHistory');
    if (savedDrafts) {
      setDraftHistory(JSON.parse(savedDrafts));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('securityAuditData', JSON.stringify({ checklists, progress }));
    calculateProgress();
  }, [checklists]);

  useEffect(() => {
    localStorage.setItem('auditHistory', JSON.stringify(auditHistory));
  }, [auditHistory]);

  useEffect(() => {
    localStorage.setItem('draftHistory', JSON.stringify(draftHistory));
  }, [draftHistory]);

  const calculateProgress = () => {
    const newProgress = {};
    Object.keys(frameworks).forEach(fwKey => {
      const total = frameworks[fwKey].categories.reduce((sum, cat) => sum + cat.items.length, 0);
      const completed = frameworks[fwKey].categories.reduce((sum, cat) => {
        return sum + cat.items.filter((item, idx) => 
          checklists[`${fwKey}-${cat.name}-${idx}`]?.status === 'complete'
        ).length;
      }, 0);
      newProgress[fwKey] = { completed, total, percentage: Math.round((completed / total) * 100) };
    });
    setProgress(newProgress);
  };

  const toggleItem = (key, currentStatus) => {
    if (!isDraft) return;
    const newStatus = currentStatus === 'complete' ? 'incomplete' : 
                      currentStatus === 'na' ? 'incomplete' : 'complete';
    setChecklists(prev => ({
      ...prev,
      [key]: { 
        status: newStatus, 
        notes: prev[key]?.notes || '',
        timestamp: new Date().toISOString()
      }
    }));
  };

  const setNA = (key) => {
    if (!isDraft) return;
    setChecklists(prev => ({
      ...prev,
      [key]: { 
        status: 'na', 
        notes: prev[key]?.notes || '',
        timestamp: new Date().toISOString()
      }
    }));
  };

  const updateNotes = (key, notes) => {
    if (!isDraft) return;
    setChecklists(prev => ({
      ...prev,
      [key]: { 
        ...prev[key],
        notes,
        timestamp: new Date().toISOString()
      }
    }));
  };

  const saveAudit = (name) => {
    const auditData = {
      id: Date.now().toString(),
      name: name || `Audit - ${new Date().toLocaleDateString()}`,
      framework: selectedFramework,
      frameworkName: frameworks[selectedFramework].name,
      checklists: { ...checklists },
      progress: { ...progress },
      savedDate: new Date().toISOString(),
      lastModified: new Date().toISOString(),
      isReadOnly: true,
      isDraft: false
    };
    
    setAuditHistory(prev => [auditData, ...prev]);
    setCurrentAuditName(name);
    setIsDraft(false);
    setShowSaveModal(false);
  };

  const saveDraft = (name) => {
    const draftData = {
      id: Date.now().toString(),
      name: name || `Draft - ${new Date().toLocaleDateString()}`,
      framework: selectedFramework,
      frameworkName: frameworks[selectedFramework].name,
      checklists: { ...checklists },
      progress: { ...progress },
      savedDate: new Date().toISOString(),
      lastModified: new Date().toISOString(),
      isReadOnly: false,
      isDraft: true
    };
    
    setDraftHistory(prev => [draftData, ...prev]);
    setCurrentAuditName(name);
    setIsDraft(true);
    setShowSaveModal(false);
  };

  const loadAudit = (audit) => {
    setChecklists(audit.checklists);
    setProgress(audit.progress);
    setSelectedFramework(audit.framework);
    setCurrentAuditName(audit.name);
    // Drafts are always editable (isDraft: true), Saved Audits are read-only (isDraft: false)
    const draftStatus = audit.isDraft === true;
    setIsDraft(draftStatus);
  };

  const startNewAudit = (frameworkKey) => {
    setChecklists({});
    setCurrentAuditName('');
    setSearchTerm('');
    setFilterStatus('all');
    setSelectedFramework(frameworkKey);
    setIsDraft(true);
    setShowFrameworkDropdown(false);
  };

  const exportData = () => {
    const dataStr = JSON.stringify({ checklists, progress, exportDate: new Date().toISOString() }, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `security-audit-${selectedFramework}-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const importData = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          setChecklists(data.checklists || {});
          setProgress(data.progress || {});
        } catch (err) {
          alert('Invalid file format');
        }
      };
      reader.readAsText(file);
    }
  };

  const filteredCategories = selectedFramework && frameworks[selectedFramework] ? 
    frameworks[selectedFramework].categories.map(cat => ({
      ...cat,
      items: cat.items.filter((item, idx) => {
        const key = `${selectedFramework}-${cat.name}-${idx}`;
        const matchesSearch = item.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === 'all' || 
          (filterStatus === 'complete' && checklists[key]?.status === 'complete') ||
          (filterStatus === 'incomplete' && (!checklists[key] || checklists[key]?.status === 'incomplete')) ||
          (filterStatus === 'na' && checklists[key]?.status === 'na');
        return matchesSearch && matchesFilter;
      })
    })).filter(cat => cat.items.length > 0) : [];

  // Group saved audits by framework
  const auditsByFramework = auditHistory.reduce((acc, audit) => {
    if (!acc[audit.framework]) {
      acc[audit.framework] = [];
    }
    acc[audit.framework].push(audit);
    return acc;
  }, {});

  // Main dashboard view
  if (!selectedFramework) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 mb-6 border border-white/20">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <Shield className="w-12 h-12 text-blue-400" />
                <div>
                  <h1 className="text-4xl font-bold text-white">Security Audit Repository</h1>
                  <p className="text-blue-200">Manage and track all your security compliance audits</p>
                </div>
              </div>
              <div className="relative">
                <button
                  onClick={() => setShowFrameworkDropdown(!showFrameworkDropdown)}
                  type="button"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition text-lg font-semibold"
                >
                  <Plus className="w-5 h-5" /> New Audit
                  <ChevronDown className="w-5 h-5" />
                </button>
                {showFrameworkDropdown && (
                  <div className="absolute right-0 mt-2 w-80 bg-slate-800 rounded-xl shadow-2xl border border-white/20 z-50 max-h-96 overflow-y-auto">
                    {Object.entries(frameworks).map(([key, fw]) => (
                      <button
                        key={key}
                        onClick={() => startNewAudit(key)}
                        type="button"
                        className="w-full text-left px-6 py-4 hover:bg-white/10 transition border-b border-white/10 last:border-b-0"
                      >
                        <h3 className="text-lg font-bold text-white mb-1">{fw.name}</h3>
                        <p className="text-sm text-blue-200">{fw.description}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Drafts Section */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-8 h-8 text-indigo-400" />
                <h2 className="text-2xl font-bold text-white">Drafts</h2>
                <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-sm">{draftHistory.length}</span>
              </div>
              {draftHistory.length === 0 ? (
                <div className="bg-white/5 rounded-xl p-8 text-center border border-white/10">
                  <FileText className="w-12 h-12 text-blue-300 mx-auto mb-3 opacity-50" />
                  <p className="text-blue-200">No drafts yet. Start a new audit to create one.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {draftHistory.map(draft => (
                    <button
                      key={draft.id}
                      onClick={() => loadAudit(draft)}
                      type="button"
                      className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-5 text-left transition-all border border-white/20 hover:border-indigo-400"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-bold text-white">{draft.name}</h3>
                        <span className="bg-indigo-600 text-white px-2 py-1 rounded text-xs">Draft</span>
                      </div>
                      <p className="text-blue-200 text-sm mb-3">{draft.frameworkName}</p>
                      <div className="flex items-center gap-2 text-xs text-blue-300 mb-3">
                        <Calendar className="w-4 h-4" />
                        {new Date(draft.savedDate).toLocaleDateString()}
                      </div>
                      {draft.progress[draft.framework] && (
                        <div>
                          <div className="w-full bg-white/20 rounded-full h-2 mb-1">
                            <div 
                              className="bg-gradient-to-r from-indigo-400 to-purple-500 h-2 rounded-full transition-all"
                              style={{ width: `${draft.progress[draft.framework].percentage}%` }}
                            />
                          </div>
                          <p className="text-xs text-blue-200">{draft.progress[draft.framework].percentage}% complete</p>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Audits Section */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <History className="w-8 h-8 text-purple-400" />
                <h2 className="text-2xl font-bold text-white">Saved Audits</h2>
                <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm">{auditHistory.length}</span>
              </div>
              {auditHistory.length === 0 ? (
                <div className="bg-white/5 rounded-xl p-8 text-center border border-white/10">
                  <History className="w-12 h-12 text-blue-300 mx-auto mb-3 opacity-50" />
                  <p className="text-blue-200">No saved audits yet. Complete a draft and save it as final.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {Object.entries(auditsByFramework).map(([fwKey, audits]) => (
                    <div key={fwKey}>
                      <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-purple-400" />
                        {frameworks[fwKey].name}
                      </h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {audits.map(audit => (
                          <button
                            key={audit.id}
                            onClick={() => loadAudit(audit)}
                            type="button"
                            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-5 text-left transition-all border border-white/20 hover:border-purple-400"
                          >
                            <div className="flex items-start justify-between mb-3">
                              <h3 className="text-lg font-bold text-white">{audit.name}</h3>
                              <span className="bg-purple-600 text-white px-2 py-1 rounded text-xs">Final</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-blue-300 mb-3">
                              <Calendar className="w-4 h-4" />
                              {new Date(audit.savedDate).toLocaleDateString()}
                            </div>
                            {audit.progress[audit.framework] && (
                              <div>
                                <div className="w-full bg-white/20 rounded-full h-2 mb-1">
                                  <div 
                                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all"
                                    style={{ width: `${audit.progress[audit.framework].percentage}%` }}
                                  />
                                </div>
                                <p className="text-xs text-blue-200">{audit.progress[audit.framework].percentage}% complete</p>
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Audit detail view
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 mb-6 border border-white/20">
          <div className="flex items-center gap-4 mb-4">
            <Shield className="w-12 h-12 text-blue-400" />
            <div>
              <h1 className="text-4xl font-bold text-white">Security Audit Repository</h1>
              <p className="text-blue-200">Manage and track all your security compliance audits</p>
              {currentAuditName && (
                <p className="text-green-300 text-sm mt-1">Current: {currentAuditName}</p>
              )}
            </div>
          </div>

          {!selectedFramework ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {Object.entries(frameworks).map(([key, fw]) => (
                <button
                  key={key}
                  onClick={() => setSelectedFramework(key)}
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-6 text-left transition-all border border-white/20 hover:border-blue-400 group"
                >
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300">{fw.name}</h3>
                  <p className="text-blue-200 text-sm mb-4">{fw.description}</p>
                  {progress[key] && (
                    <div>
                      <div className="flex justify-between text-sm text-blue-200 mb-1">
                        <span>Progress</span>
                        <span>{progress[key].completed}/{progress[key].total}</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all"
                          style={{ width: `${progress[key].percentage}%` }}
                        />
                      </div>
                      <p className="text-right text-xs text-blue-300 mt-1">{progress[key].percentage}%</p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div>
              {isDraft ? (
                <>
                  <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedFramework('')}
                        type="button"
                        className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition pointer-events-auto relative z-10"
                      >
                        ← Back to Dashboard
                      </button>
                      <button
                        onClick={() => setShowClearConfirm(true)}
                        type="button"
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition pointer-events-auto relative z-10"
                      >
                        Clear & New Audit
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowSaveModal(true)}
                        type="button"
                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
                      >
                        <Save className="w-4 h-4" /> Save
                      </button>
                      <button
                        onClick={exportData}
                        type="button"
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
                      >
                        <Download className="w-4 h-4" /> Export
                      </button>
                      <label className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer transition">
                        <Upload className="w-4 h-4" /> Import
                        <input type="file" accept=".json" onChange={importData} className="hidden" />
                      </label>
                    </div>
                  </div>

                  {progress[selectedFramework] && (
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-6 border border-white/20">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="text-lg font-semibold text-white">Overall Progress</h3>
                        <span className="text-2xl font-bold text-blue-300">{progress[selectedFramework].percentage}%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-4">
                        <div 
                          className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 h-4 rounded-full transition-all"
                          style={{ width: `${progress[selectedFramework].percentage}%` }}
                        />
                      </div>
                      <p className="text-blue-200 text-sm mt-2">
                        {progress[selectedFramework].completed} of {progress[selectedFramework].total} items completed
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex-1 min-w-[200px]">
                      <div className="relative">
                        <Search className="absolute left-3 top-3 w-5 h-5 text-blue-300" />
                        <input
                          type="text"
                          placeholder="Search items..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-300"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setFilterStatus('all')}
                        className={`px-4 py-2 rounded-lg transition ${filterStatus === 'all' ? 'bg-blue-600 text-white' : 'bg-white/10 text-blue-200'}`}
                      >
                        All
                      </button>
                      <button
                        onClick={() => setFilterStatus('complete')}
                        className={`px-4 py-2 rounded-lg transition ${filterStatus === 'complete' ? 'bg-green-600 text-white' : 'bg-white/10 text-blue-200'}`}
                      >
                        Complete
                      </button>
                      <button
                        onClick={() => setFilterStatus('incomplete')}
                        className={`px-4 py-2 rounded-lg transition ${filterStatus === 'incomplete' ? 'bg-yellow-600 text-white' : 'bg-white/10 text-blue-200'}`}
                      >
                        Incomplete
                      </button>
                      <button
                        onClick={() => setFilterStatus('na')}
                        className={`px-4 py-2 rounded-lg transition ${filterStatus === 'na' ? 'bg-gray-600 text-white' : 'bg-white/10 text-blue-200'}`}
                      >
                        N/A
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="mb-6">
                  <button
                    onClick={() => setSelectedFramework('')}
                    type="button"
                    className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition"
                  >
                    ← Back to Dashboard
                  </button>
                  <div className="mt-6 text-center">
                    <h2 className="text-3xl font-bold text-white mb-2">{frameworks[selectedFramework].name}</h2>
                    <p className="text-xl text-white mb-1">{currentAuditName}</p>
                    <p className="text-blue-200">Completed Audit - Read Only</p>
                  </div>
                </div>
              )}

              <div className="space-y-6">
                {filteredCategories.map((category, catIdx) => (
                  <div key={catIdx} className={isDraft ? "bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20" : "mb-8"}>
                    <h3 className={isDraft ? "text-2xl font-bold text-white mb-4" : "text-2xl font-bold text-white mb-4 pb-2 border-b border-white/20"}>{category.name}</h3>
                    <div className="space-y-3">
                      {category.items.map((item, itemIdx) => {
                        const originalIdx = frameworks[selectedFramework].categories[catIdx].items.indexOf(item);
                        const key = `${selectedFramework}-${category.name}-${originalIdx}`;
                        const itemData = checklists[key] || {};
                        return (
                          <div key={key} className={isDraft ? "bg-white/5 rounded-lg p-4 border border-white/10" : "py-3 border-b border-white/10"}>
                            <div className="flex items-start gap-3">
                              {isDraft ? (
                                <button
                                  onClick={() => toggleItem(key, itemData.status)}
                                  className="mt-1 flex-shrink-0"
                                >
                                  {itemData.status === 'complete' ? (
                                    <CheckCircle2 className="w-6 h-6 text-green-400" />
                                  ) : itemData.status === 'na' ? (
                                    <AlertTriangle className="w-6 h-6 text-gray-400" />
                                  ) : (
                                    <Circle className="w-6 h-6 text-blue-300" />
                                  )}
                                </button>
                              ) : (
                                <div className="mt-1 flex-shrink-0 w-6">
                                  <span className="text-white">
                                    {itemData.status === 'complete' ? '✓' : itemData.status === 'na' ? 'N/A' : '○'}
                                  </span>
                                </div>
                              )}
                              <div className="flex-1">
                                <p className={`text-lg ${itemData.status === 'complete' ? 'text-white line-through' : 'text-white'}`}>
                                  {item}
                                </p>
                                {isDraft ? (
                                  <>
                                    <textarea
                                      placeholder="Add notes or evidence..."
                                      value={itemData.notes || ''}
                                      onChange={(e) => updateNotes(key, e.target.value)}
                                      className="w-full mt-2 p-2 bg-white/10 border border-white/20 rounded text-white placeholder-blue-300 text-sm"
                                      rows="2"
                                    />
                                    <div className="flex justify-between items-center mt-2">
                                      <button
                                        onClick={() => setNA(key)}
                                        className="text-xs text-gray-400 hover:text-gray-200"
                                      >
                                        Mark as N/A
                                      </button>
                                      {itemData.timestamp && (
                                        <span className="text-xs text-blue-300">
                                          Last updated: {new Date(itemData.timestamp).toLocaleString()}
                                        </span>
                                      )}
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    {itemData.notes && (
                                      <div className="mt-2 text-white text-sm ml-4">
                                        {itemData.notes}
                                      </div>
                                    )}
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {showSaveModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">Save Draft</h3>
            <p className="text-blue-200 mb-4">Drafts remain editable. You can also save as a final audit (read-only).</p>
            <input
              type="text"
              placeholder="Enter name..."
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-300 mb-6"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  saveDraft(e.target.value);
                }
              }}
              autoFocus
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowSaveModal(false)}
                type="button"
                className="flex-1 bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={(e) => {
                  const input = e.target.closest('.bg-slate-800').querySelector('input');
                  if (input.value.trim()) {
                    saveAudit(input.value);
                  }
                }}
                type="button"
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg transition"
              >
                Save as Final
              </button>
              <button
                onClick={(e) => {
                  const input = e.target.closest('.bg-slate-800').querySelector('input');
                  if (input.value.trim()) {
                    saveDraft(input.value);
                  }
                }}
                type="button"
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-lg transition"
              >
                Save Draft
              </button>
            </div>
          </div>
        </div>
      )}

      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">Clear Current Audit?</h3>
            <p className="text-blue-200 mb-6">This will clear all current progress. Make sure you've saved if needed.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setChecklists({});
                  setCurrentAuditName('');
                  setSearchTerm('');
                  setFilterStatus('all');
                  setSelectedFramework('');
                  setIsDraft(true);
                  setShowClearConfirm(false);
                }}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg transition"
              >
                Clear & Start New
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SecurityAuditApp;