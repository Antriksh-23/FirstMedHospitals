export const departments = [
  { id: 'cardiology', name: 'Cardiology', icon: 'Heart', description: 'Comprehensive heart care and cardiovascular treatments.', treatments: ['Angioplasty', 'Echocardiogram', 'Bypass Surgery'], facilities: ['24/7 Cath Lab', 'Cardiac ICU'] },
  { id: 'neurology', name: 'Neurology', icon: 'Brain', description: 'Advanced neurological disorders and brain care.', treatments: ['Stroke Management', 'Epilepsy Treatment', 'Neuro Surgery'], facilities: ['Neuro ICU', 'Advanced MRI'] },
  { id: 'orthopedics', name: 'Orthopedics', icon: 'Bone', description: 'Expert bone, joint, and spine care.', treatments: ['Joint Replacement', 'Spine Surgery', 'Sports Medicine'], facilities: ['Rehab Center', 'Bone Densitometry'] },
  { id: 'pediatrics', name: 'Pediatrics', icon: 'Baby', description: 'Specialized medical care for infants, children, and adolescents.', treatments: ['Vaccinations', 'Pediatric Surgery', 'Neonatal Care'], facilities: ['NICU', 'Play Area'] },
  { id: 'dermatology', name: 'Dermatology', icon: 'Smile', description: 'Skin, hair, and nail care.', treatments: ['Acne Treatment', 'Laser Therapy', 'Skin Surgery'], facilities: ['Laser Clinic', 'Cosmetic Center'] },
  { id: 'ent', name: 'ENT', icon: 'Ear', description: 'Ear, Nose, and Throat specialities.', treatments: ['Sinus Surgery', 'Hearing Aids', 'Throat Care'], facilities: ['Audiology Lab', 'Endoscopy'] },
  { id: 'general-medicine', name: 'General Medicine', icon: 'Stethoscope', description: 'Primary care and internal medicine.', treatments: ['Preventive Checkups', 'Diabetes Care', 'Fever Management'], facilities: ['24/7 Outpatient', 'Diagnostic Lab'] },
  { id: 'emergency', name: 'Emergency Medicine', icon: 'Ambulance', description: 'Immediate trauma and emergency care.', treatments: ['Trauma Care', 'Critical Care', 'Poisoning Treatment'], facilities: ['Trauma Bay', 'Ambulance Fleet'] },
  { id: 'gynecology', name: 'Gynecology', icon: 'Activity', description: 'Women\'s health and maternity care.', treatments: ['Maternity Care', 'IVF', 'Women Wellness'], facilities: ['Labor Rooms', 'Maternal ICU'] },
  { id: 'oncology', name: 'Oncology', icon: 'Dna', description: 'Advanced cancer treatment and research.', treatments: ['Chemotherapy', 'Radiation', 'Surgical Oncology'], facilities: ['Radiation Center', 'Day Care'] },
  { id: 'radiology', name: 'Radiology', icon: 'Scan', description: 'Medical imaging and diagnostics.', treatments: ['MRI', 'CT Scan', 'X-Ray', 'Ultrasound'], facilities: ['3T MRI', '128-slice CT'] },
  { id: 'physiotherapy', name: 'Physiotherapy', icon: 'Activity', description: 'Rehabilitation and physical therapy.', treatments: ['Post-Op Rehab', 'Sports Injury', 'Pain Management'], facilities: ['Gymnasium', 'Hydrotherapy'] }
];

export const doctors = [
  // Cardiology
  { id: 'doc-1', name: 'Dr. Sarah Jenkins', qualification: 'MD, DM, FACC', experience: '15 Years', specialization: 'Cardiology', departmentId: 'cardiology', languages: ['English', 'Spanish'], time: '09:00 AM - 04:00 PM', rating: 4.9, bio: 'Expert in interventional cardiology and structural heart diseases.', photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'doc-2', name: 'Dr. Michael Chen', qualification: 'MD, FACC', experience: '12 Years', specialization: 'Cardiology', departmentId: 'cardiology', languages: ['English', 'Mandarin'], time: '10:00 AM - 05:00 PM', rating: 4.8, bio: 'Specializes in heart failure and heart transplants.', photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'doc-3', name: 'Dr. Emily Carter', qualification: 'MD, Ph.D.', experience: '10 Years', specialization: 'Cardiology', departmentId: 'cardiology', languages: ['English'], time: '08:00 AM - 02:00 PM', rating: 4.7, bio: 'Focuses on preventive cardiology and echocardiography.', photo: 'https://images.unsplash.com/photo-1594824436998-ef2282228c28?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'doc-4', name: 'Dr. Robert Davis', qualification: 'MD, FESC', experience: '20 Years', specialization: 'Cardiology', departmentId: 'cardiology', languages: ['English', 'French'], time: '11:00 AM - 06:00 PM', rating: 4.9, bio: 'Renowned expert in electrophysiology and arrhythmias.', photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300' },

  // Neurology
  { id: 'doc-5', name: 'Dr. Amanda Lewis', qualification: 'MD, DM', experience: '14 Years', specialization: 'Neurology', departmentId: 'neurology', languages: ['English'], time: '09:00 AM - 05:00 PM', rating: 4.8, bio: 'Specialist in movement disorders and Parkinson\'s disease.', photo: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'doc-6', name: 'Dr. David Kim', qualification: 'MD, FAAN', experience: '18 Years', specialization: 'Neurology', departmentId: 'neurology', languages: ['English', 'Korean'], time: '08:00 AM - 03:00 PM', rating: 4.9, bio: 'Expert in stroke management and neurocritical care.', photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'doc-7', name: 'Dr. Laura Martinez', qualification: 'MD', experience: '9 Years', specialization: 'Neurology', departmentId: 'neurology', languages: ['English', 'Spanish'], time: '10:00 AM - 06:00 PM', rating: 4.6, bio: 'Focuses on epilepsy and pediatric neurology.', photo: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'doc-8', name: 'Dr. James Wilson', qualification: 'MD, Ph.D.', experience: '22 Years', specialization: 'Neurology', departmentId: 'neurology', languages: ['English'], time: '09:00 AM - 01:00 PM', rating: 5.0, bio: 'Leading researcher in Alzheimer\'s and dementia.', photo: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&q=80&w=300&h=300' },
  
  // Add orthopedics
  { id: 'doc-9', name: 'Dr. Thomas Anderson', qualification: 'MS Ortho', experience: '16 Years', specialization: 'Orthopedics', departmentId: 'orthopedics', languages: ['English'], time: '09:00 AM - 05:00 PM', rating: 4.8, bio: 'Specialist in joint replacement.', photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'doc-10', name: 'Dr. Lisa Patel', qualification: 'MS Ortho', experience: '11 Years', specialization: 'Orthopedics', departmentId: 'orthopedics', languages: ['English', 'Hindi'], time: '10:00 AM - 04:00 PM', rating: 4.7, bio: 'Expert in sports injuries.', photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'doc-11', name: 'Dr. John Clark', qualification: 'MS Ortho', experience: '19 Years', specialization: 'Orthopedics', departmentId: 'orthopedics', languages: ['English'], time: '08:00 AM - 02:00 PM', rating: 4.9, bio: 'Spine surgery specialist.', photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'doc-12', name: 'Dr. Maria Garcia', qualification: 'MS Ortho', experience: '14 Years', specialization: 'Orthopedics', departmentId: 'orthopedics', languages: ['English', 'Spanish'], time: '11:00 AM - 06:00 PM', rating: 4.8, bio: 'Pediatric orthopedics.', photo: 'https://images.unsplash.com/photo-1594824436998-ef2282228c28?auto=format&fit=crop&q=80&w=300&h=300' },
];

export const testimonials = [
  { id: 1, name: 'John Smith', content: 'The care I received at FirstMed was exceptional. The doctors were attentive and the facilities are world-class.', role: 'Patient' },
  { id: 2, name: 'Emily White', content: 'Outstanding service! The staff is so compassionate and the whole environment feels very premium and comforting.', role: 'Patient' },
  { id: 3, name: 'Michael Brown', content: 'From booking my appointment to the consultation, everything was seamless. Truly the best healthcare experience.', role: 'Patient' },
];

export const statistics = [
  { label: 'Doctors', value: '150+' },
  { label: 'Patients Served', value: '50k+' },
  { label: 'Departments', value: '25+' },
  { label: 'Years of Experience', value: '20+' },
];
