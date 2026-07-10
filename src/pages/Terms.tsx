import { Helmet } from 'react-helmet-async';
import PageWrapper from '../components/layout/PageWrapper';

const Terms = () => {
  return (
    <PageWrapper className="pt-32 pb-20">
      <Helmet>
        <title>Terms of Service | FirstMed Hospitals</title>
      </Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        <div className="prose prose-blue max-w-none text-gray-600">
          <p className="text-lg mb-4">Last updated: October 2023</p>
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
          <p className="mb-4">By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Medical Disclaimer</h2>
          <p className="mb-4">The content on this website is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.</p>
          <p className="mt-8 text-sm text-gray-500">This is a sample terms of service for demonstration purposes.</p>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Terms;
