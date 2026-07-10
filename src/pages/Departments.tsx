import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { departments } from '../data/mockData';
import { DynamicIcon } from '../components/ui/Icon';

const Departments = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  return (
    <PageWrapper>
      <Helmet>
        <title>Departments & Specialties | FirstMed Hospitals</title>
        <meta name="description" content="Explore our comprehensive medical departments and specialized care units at FirstMed Hospitals." />
      </Helmet>

      {/* Header */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2000" 
            alt="FirstMed High-Tech Department" 
            className="w-full h-full object-cover object-center lg:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 md:via-white/60 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Centers of Excellence</h1>
            <p className="text-xl text-gray-700">
              Our multidisciplinary teams work together to provide comprehensive, integrated care across a wide range of medical specialties.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Departments List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {departments.map((dept, index) => (
            <motion.div
              id={dept.id}
              key={dept.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="scroll-mt-32"
            >
              <Card className="overflow-hidden border-none shadow-card bg-white">
                <div className="grid lg:grid-cols-3 gap-0">
                  {/* Title & Description */}
                  <div className="p-8 lg:p-12 lg:col-span-1 bg-gray-50 flex flex-col justify-center">
                    <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                      <DynamicIcon name={dept.icon} className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{dept.name}</h2>
                    <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                      {dept.description}
                    </p>
                    <Link to={`/appointment?dept=${dept.id}`}>
                      <Button className="w-full sm:w-auto">Book Appointment</Button>
                    </Link>
                  </div>

                  {/* Details */}
                  <div className="p-8 lg:p-12 lg:col-span-2 grid sm:grid-cols-2 gap-10 bg-white">
                    {/* Treatments */}
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">Key Treatments</h3>
                      <ul className="space-y-4">
                        {dept.treatments.map((treatment, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle2 className="h-5 w-5 text-secondary mr-3 shrink-0 mt-0.5" />
                            <span className="text-gray-700">{treatment}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Facilities */}
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">Facilities & Tech</h3>
                      <ul className="space-y-4">
                        {dept.facilities.map((facility, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0 mt-0.5" />
                            <span className="text-gray-700">{facility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
};

export default Departments;
