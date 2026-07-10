import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import PageWrapper from '../components/layout/PageWrapper';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Textarea } from '../components/ui/Textarea';
import { departments, doctors } from '../data/mockData';

const appointmentSchema = z.object({
  patientName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  department: z.string().min(1, 'Please select a department'),
  doctor: z.string().optional(),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a preferred time'),
  reason: z.string().min(10, 'Please provide a brief reason for the visit (min 10 characters)'),
  insurance: z.string().optional(),
  message: z.string().optional(),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

const timeSlots = [
  { label: '09:00 AM - 10:00 AM', value: '09:00' },
  { label: '10:00 AM - 11:00 AM', value: '10:00' },
  { label: '11:00 AM - 12:00 PM', value: '11:00' },
  { label: '01:00 PM - 02:00 PM', value: '13:00' },
  { label: '02:00 PM - 03:00 PM', value: '14:00' },
  { label: '03:00 PM - 04:00 PM', value: '15:00' },
  { label: '04:00 PM - 05:00 PM', value: '16:00' },
];

const Appointment = () => {
  const [searchParams] = useSearchParams();
  const initialDept = searchParams.get('dept') || '';
  const initialDoc = searchParams.get('doc') || '';

  const { currentUser } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      department: initialDept,
      doctor: initialDoc,
    },
  });

  const selectedDepartment = watch('department');

  // Available doctors based on selected department
  const availableDoctors = selectedDepartment 
    ? doctors.filter(doc => doc.departmentId === selectedDepartment)
    : doctors;

  useEffect(() => {
    // If department changes and current doctor is not in new department, reset doctor
    if (selectedDepartment) {
      const currentDoc = watch('doctor');
      if (currentDoc) {
        const docExists = doctors.find(d => d.id === currentDoc && d.departmentId === selectedDepartment);
        if (!docExists) setValue('doctor', '');
      }
    }
  }, [selectedDepartment, setValue, watch]);

  const onSubmit = async (data: AppointmentFormValues) => {
    try {
      setIsSubmitting(true);
      setSubmitError(null);
      
      await addDoc(collection(db, 'bookings'), {
        ...data,
        userId: currentUser?.uid,
        userEmail: currentUser?.email,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      
      setIsSuccess(true);
    } catch (error) {
      console.error("Error booking appointment: ", error);
      setSubmitError("There was an error submitting your appointment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageWrapper className="bg-gray-50 min-h-screen py-32">
      <Helmet>
        <title>Book Appointment | FirstMed Hospitals</title>
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {isSuccess ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="h-24 w-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-12 w-12" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Appointment Confirmed!</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto">
              Your appointment request has been successfully received. We will send you a confirmation email with details shortly.
            </p>
            <Button onClick={() => window.location.href = '/'} size="lg">
              Return to Home
            </Button>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Book an Appointment</h1>
              <p className="text-lg text-gray-600">Please fill out the form below to schedule your visit.</p>
            </div>

            {submitError && (
              <div className="bg-red-50 text-red-500 p-4 rounded-lg mb-8 text-center max-w-4xl mx-auto">
                {submitError}
              </div>
            )}

            <Card className="border-none shadow-card overflow-hidden">
              <div className="h-2 bg-primary w-full"></div>
              <CardContent className="p-8 md:p-12">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  
                  {/* Patient Details */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Patient Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input 
                        label="Full Name *" 
                        placeholder="John Doe" 
                        {...register('patientName')} 
                        error={errors.patientName?.message} 
                      />
                      <Input 
                        label="Email Address *" 
                        type="email" 
                        placeholder="john@example.com" 
                        {...register('email')} 
                        error={errors.email?.message} 
                      />
                      <Input 
                        label="Phone Number *" 
                        type="tel" 
                        placeholder="+1 (555) 000-0000" 
                        {...register('phone')} 
                        error={errors.phone?.message} 
                      />
                      <Input 
                        label="Insurance Provider (Optional)" 
                        placeholder="Blue Cross, Medicare, etc." 
                        {...register('insurance')} 
                      />
                    </div>
                  </div>

                  {/* Appointment Details */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Appointment Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Select 
                        label="Department *" 
                        options={departments.map(d => ({ label: d.name, value: d.id }))}
                        {...register('department')}
                        error={errors.department?.message}
                      />
                      <Select 
                        label="Doctor (Optional)" 
                        options={[{label: 'Any Available Doctor', value: 'any'}, ...availableDoctors.map(d => ({ label: d.name, value: d.id }))]}
                        {...register('doctor')}
                        error={errors.doctor?.message}
                        disabled={!selectedDepartment && availableDoctors.length === doctors.length}
                      />
                      
                      <div className="relative">
                        <Input 
                          label="Preferred Date *" 
                          type="date" 
                          min={new Date().toISOString().split('T')[0]}
                          {...register('date')}
                          error={errors.date?.message}
                        />
                      </div>
                      
                      <Select 
                        label="Preferred Time *" 
                        options={timeSlots}
                        {...register('time')}
                        error={errors.time?.message}
                      />
                    </div>
                  </div>

                  {/* Medical Information */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Medical Information</h3>
                    <div className="space-y-6">
                      <Textarea 
                        label="Reason for Visit *" 
                        placeholder="Please describe your symptoms or reason for consultation..." 
                        {...register('reason')}
                        error={errors.reason?.message}
                      />
                      <Textarea 
                        label="Additional Message (Optional)" 
                        placeholder="Any previous medical history or specific requirements..." 
                        {...register('message')}
                      />
                    </div>
                  </div>

                  <div className="pt-6 border-t flex justify-end">
                    <Button type="submit" size="lg" isLoading={isSubmitting} className="w-full md:w-auto md:px-12">
                      Confirm Appointment
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  );
};

export default Appointment;
