import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import HomeDashboard from './pages/home-dashboard';
import OrderForm from './pages/order-form';
import OrderConfirmation from './pages/order-confirmation';
import TimeSlotSelection from './pages/time-slot-selection';
import MethodSelection from './pages/method-selection';
import IngredientInformation from './pages/ingredient-information';
import InvoiceDetailsPage from './pages/invoice-details';

const Routes: React.FC = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          {/* Define your routes here */}
        <Route path="/" element={<HomeDashboard />} />
        <Route path="/home-dashboard" element={<HomeDashboard />} />
        <Route path="/order-form" element={<OrderForm />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/time-slot-selection" element={<TimeSlotSelection />} />
        <Route path="/method-selection" element={<MethodSelection />} />
        <Route path="/ingredient-information" element={<IngredientInformation />} />
        <Route path="/invoice-details" element={<InvoiceDetailsPage />} />
        <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
