import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Star, Clock, Globe } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { doctors, departments } from '../data/mockData';

const Doctors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('');

  const filteredDoctors = useMemo(() => {
    return doctors.filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            doc.specialization.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = selectedDept ? doc.departmentId === selectedDept : true;
      return matchesSearch && matchesDept;
    });
  }, [searchTerm, selectedDept]);

  const departmentOptions = useMemo(() => {
    return [
      { label: 'All Departments', value: '' },
      ...departments.map(d => ({ label: d.name, value: d.id }))
    ];
  }, []);

  return (
    <PageWrapper>
      <Helmet>
        <title>Our Doctors | FirstMed Hospitals</title>
        <meta name="description" content="Find and book appointments with our expert doctors at FirstMed Hospitals." />
      </Helmet>

      {/* Header */}
      <section className="bg-primary/5 pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Find a Doctor</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
              Our specialists are highly qualified and experienced in providing the best possible care.
            </p>
            
            {/* Search and Filter */}
            <div className="max-w-4xl mx-auto bg-white p-4 rounded-2xl shadow-card flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input 
                  placeholder="Search doctors by name or specialty..." 
                  className="pl-10 h-14 bg-gray-50 border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="w-full sm:w-64">
                <Select 
                  options={departmentOptions} 
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="h-14 bg-gray-50 border-transparent"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-20 bg-gray-50 min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredDoctors.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No doctors found</h3>
              <p className="text-gray-600">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredDoctors.map((doc, index) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (index % 4) * 0.1 }}
                >
                  <Card className="h-full flex flex-col hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                    <div className="relative pt-[100%] overflow-hidden rounded-t-2xl">
                      <img 
                        src={doc.photo} 
                        alt={doc.name} 
                        className="absolute inset-0 w-full h-full object-cover bg-gray-100"
                        loading="lazy"
                      />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-gray-900 flex items-center shadow-sm">
                        <Star className="h-3 w-3 text-yellow-500 mr-1 fill-yellow-500" /> {doc.rating}
                      </div>
                    </div>
                    
                    <CardContent className="flex-grow p-6 flex flex-col">
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-gray-900">{doc.name}</h3>
                        <p className="text-primary font-medium text-sm">{doc.specialization}</p>
                        <p className="text-gray-500 text-xs mt-1">{doc.qualification} • {doc.experience}</p>
                      </div>

                      <div className="space-y-3 mb-6 mt-auto text-sm text-gray-600">
                        <div className="flex items-start gap-2">
                          <Clock className="h-4 w-4 text-gray-400 shrink-0 mt-0.5" />
                          <span>{doc.time}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <Globe className="h-4 w-4 text-gray-400 shrink-0 mt-0.5" />
                          <span>{doc.languages.join(', ')}</span>
                        </div>
                      </div>

                      <Link to={`/appointment?doc=${doc.id}&dept=${doc.departmentId}`} className="mt-auto w-full">
                        <Button variant="outline" className="w-full">Book Appointment</Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageWrapper>
  );
};

export default Doctors;
