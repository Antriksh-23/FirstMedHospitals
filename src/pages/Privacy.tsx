import { Helmet } from 'react-helmet-async';
import PageWrapper from '../components/layout/PageWrapper';

const Privacy = () => {
  return (
    <PageWrapper className="pt-32 pb-20">
      <Helmet>
        <title>Privacy Policy | FirstMed Hospitals</title>
      </Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        <div className="prose prose-blue max-w-none text-gray-600">
          <p className="text-lg mb-4">Last updated: October 2023</p>
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
          <p className="mb-4">We collect information that you provide directly to us when you book an appointment, fill out a form, or communicate with us.</p>
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
          <p className="mb-4">We use the information we collect to provide, maintain, and improve our healthcare services, process your appointments, and communicate with you.</p>
          {/* Add more generic privacy content as needed */}
          <p className="mt-8 text-sm text-gray-500">This is a sample privacy policy for demonstration purposes.</p>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Privacy;
