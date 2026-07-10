import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Target, Eye, Shield, Award, Clock } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import { Card, CardContent } from '../components/ui/Card';

const About = () => {
  return (
    <PageWrapper>
      <Helmet>
        <title>About Us | FirstMed Hospitals</title>
        <meta name="description" content="Learn about FirstMed Hospitals, our mission, vision, and our commitment to providing world-class healthcare." />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=2000" 
            alt="FirstMed Hospital Interior" 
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
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">About FirstMed Hospitals</h1>
            <p className="text-xl text-gray-700">
              A legacy of trust, compassion, and clinical excellence. We are dedicated to healing and transforming lives through innovative healthcare.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-primary/5 rounded-3xl p-10 border border-primary/10"
            >
              <Target className="h-12 w-12 text-primary mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To provide compassionate, accessible, high-quality, cost-effective healthcare to the community. We aim to promote health and well-being through excellence in clinical care, education, and research.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-secondary/5 rounded-3xl p-10 border border-secondary/10"
            >
              <Eye className="h-12 w-12 text-secondary mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To be the healthcare provider of choice, recognized for clinical excellence, innovation, and a patient-centric approach that sets the standard for medical care globally.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600">The principles that guide our every action and decision.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Integrity', desc: 'We act ethically and honestly in all we do.' },
              { icon: Award, title: 'Excellence', desc: 'We strive for the highest standards of care.' },
              { icon: Clock, title: 'Commitment', desc: 'Dedicated to patient recovery and well-being.' },
              { icon: Target, title: 'Innovation', desc: 'Embracing new technologies for better outcomes.' }
            ].map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full bg-white border-none shadow-soft hover:shadow-card transition-shadow text-center">
                  <CardContent className="p-8 flex flex-col items-center">
                    <div className="h-16 w-16 rounded-full bg-gray-50 flex items-center justify-center mb-6">
                      <val.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{val.title}</h3>
                    <p className="text-gray-600">{val.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline/History */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Our Journey</h2>
          <div className="space-y-12">
            {[
              { year: '2005', title: 'Foundation', desc: 'FirstMed Hospitals was established with a 50-bed facility.' },
              { year: '2012', title: 'Expansion', desc: 'Expanded to a multi-specialty 500-bed hospital.' },
              { year: '2018', title: 'Research Center', desc: 'Inaugurated the advanced clinical research institute.' },
              { year: '2024', title: 'Global Reach', desc: 'Recognized as a leading international healthcare destination.' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 md:pl-0"
              >
                <div className="md:grid md:grid-cols-2 items-center gap-8 text-left">
                  <div className={`hidden md:block ${i % 2 === 0 ? 'text-right' : 'md:col-start-2'}`}>
                    <div className="text-4xl font-black text-primary/10">{item.year}</div>
                    <h4 className="text-xl font-bold text-gray-900">{item.title}</h4>
                    <p className="text-gray-600 mt-2">{item.desc}</p>
                  </div>
                  
                  {/* Mobile View */}
                  <div className="md:hidden">
                    <div className="text-3xl font-black text-primary mb-2">{item.year}</div>
                    <h4 className="text-xl font-bold text-gray-900">{item.title}</h4>
                    <p className="text-gray-600 mt-2">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default About;
