import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import PageWrapper from '../components/layout/PageWrapper';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const signupSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SignUpFormValues = z.infer<typeof signupSchema>;

const SignUp = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignUpFormValues) => {
    try {
      setError(null);
      setIsLoading(true);
      
      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      // 2. Save additional user details in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        createdAt: new Date().toISOString(),
      });

      navigate('/appointment'); // Redirect to booking on success
    } catch (err: any) {
      setError(err.message || 'Failed to create an account.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageWrapper className="min-h-screen bg-gray-50 pt-32 pb-20 flex items-center justify-center">
      <Helmet>
        <title>Sign Up | FirstMed Hospitals</title>
      </Helmet>
      
      <div className="max-w-xl w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create an Account</h1>
          <p className="text-gray-600">Join FirstMed to easily manage your appointments.</p>
        </div>

        <Card className="border-none shadow-card">
          <CardContent className="p-8">
            {error && (
              <div className="bg-red-50 text-red-500 p-4 rounded-lg mb-6 text-sm">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input 
                  label="Full Name" 
                  placeholder="John Doe" 
                  {...register('fullName')}
                  error={errors.fullName?.message}
                />
                <Input 
                  label="Phone Number" 
                  type="tel" 
                  placeholder="+1 (555) 000-0000" 
                  {...register('phone')}
                  error={errors.phone?.message}
                />
              </div>

              <Input 
                label="Email Address" 
                type="email" 
                placeholder="you@example.com" 
                {...register('email')}
                error={errors.email?.message}
              />
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input 
                  label="Password" 
                  type="password" 
                  placeholder="••••••••" 
                  {...register('password')}
                  error={errors.password?.message}
                />
                <Input 
                  label="Confirm Password" 
                  type="password" 
                  placeholder="••••••••" 
                  {...register('confirmPassword')}
                  error={errors.confirmPassword?.message}
                />
              </div>

              <Button type="submit" className="w-full" isLoading={isLoading}>
                Create Account
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="text-primary hover:underline font-medium">
                Sign In
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageWrapper>
  );
};

export default SignUp;
