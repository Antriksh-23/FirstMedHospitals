import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, Users, Star, Clock } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { departments, doctors, statistics, testimonials } from '../data/mockData';
import { DynamicIcon } from '../components/ui/Icon';

const Home = () => {
  const featuredDepartments = departments.slice(0, 4);
  const featuredDoctors = doctors.slice(0, 4);

  return (
    <PageWrapper>
      <Helmet>
        <title>FirstMed Hospitals | Compassion. Innovation. Trusted Healthcare.</title>
        <meta name="description" content="Welcome to FirstMed Hospitals. We provide premium, accessible, and comprehensive healthcare services." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/@fs/C:/Users/antri/.gemini/antigravity-ide/brain/dfba1969-264c-4951-8a62-9fcef922df44/firstmed_hospital_exterior_1783584438098.png" 
            alt="FirstMed Hospital Building" 
            className="w-full h-full object-cover object-center lg:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 md:via-white/60 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
                Premium Healthcare Services
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-6">
                Compassion. Innovation. <br/><span className="text-primary">Trusted Healthcare.</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed">
                Experience world-class medical facilities, expert doctors, and personalized care designed to prioritize your health and well-being.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link to="/appointment">
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8">
                    Book Appointment <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/doctors">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 bg-white/50 backdrop-blur-sm">
                    Find a Doctor
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Photo Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Expert Team of Physicians</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  At FirstMed Hospitals, we believe that exceptional healthcare starts with exceptional people. Our diverse team of world-renowned specialists, compassionate nurses, and dedicated medical staff work collaboratively to provide you with the highest standard of personalized care.
                </p>
              </div>
              <Link to="/doctors">
                <Button size="lg" className="px-8 text-lg">
                  View All Doctors <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/10 rounded-3xl transform rotate-3" />
              <img 
                src="/@fs/C:/Users/antri/.gemini/antigravity-ide/brain/dfba1969-264c-4951-8a62-9fcef922df44/doctor_team_1783585080862.png" 
                alt="FirstMed Expert Medical Team" 
                className="relative rounded-3xl shadow-card object-cover h-64 sm:h-80 md:h-[450px] w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {statistics.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-primary-foreground/80 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Departments */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Centers of Excellence</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">We offer comprehensive healthcare services across various specialties with state-of-the-art facilities.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredDepartments.map((dept, index) => (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/departments#${dept.id}`}>
                  <Card className="h-full hover:shadow-card hover:-translate-y-1 transition-all duration-300 cursor-pointer border-transparent hover:border-primary/20 bg-gray-50/50">
                    <CardContent className="p-8">
                      <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                        <DynamicIcon name={dept.icon} className="h-7 w-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{dept.name}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{dept.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/departments">
              <Button variant="ghost" className="font-semibold">View All Departments <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=1000" 
                alt="Modern Hospital Equipment" 
                className="rounded-3xl shadow-soft object-cover h-64 sm:h-80 md:h-[500px] w-full"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose FirstMed Hospitals?</h2>
                <p className="text-lg text-gray-600">Our commitment to excellence ensures that you receive the best possible care using the latest technology and treatments.</p>
              </div>

              <div className="space-y-6">
                {[
                  { icon: Activity, title: 'Advanced Technology', desc: 'Equipped with the latest medical technology and diagnostic tools.' },
                  { icon: Users, title: 'Expert Team', desc: 'A dedicated team of highly qualified and experienced medical professionals.' },
                  { icon: Clock, title: '24/7 Emergency', desc: 'Round-the-clock emergency and trauma care services.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="h-12 w-12 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/10 skew-x-12 transform origin-bottom-right z-0" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">Your Health is Our Priority</h2>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
            Don't delay your healthcare needs. Schedule an appointment with our specialists today and take the first step towards better health.
          </p>
          <Link to="/appointment">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-50 text-lg px-8 h-14 rounded-full shadow-lg">
              Book Your Appointment Now
            </Button>
          </Link>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Home;
