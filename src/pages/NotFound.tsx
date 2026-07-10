import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageWrapper from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';

const NotFound = () => {
  return (
    <PageWrapper>
      <Helmet>
        <title>Page Not Found | FirstMed Hospitals</title>
      </Helmet>
      <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 text-center">
          <div>
            <h1 className="text-9xl font-extrabold text-primary/20">404</h1>
            <h2 className="mt-6 text-3xl font-bold text-gray-900">Page not found</h2>
            <p className="mt-2 text-lg text-gray-600">
              Sorry, we couldn't find the page you're looking for.
            </p>
          </div>
          <div className="mt-8">
            <Link to="/">
              <Button size="lg" className="w-full sm:w-auto">
                Go back home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default NotFound;
