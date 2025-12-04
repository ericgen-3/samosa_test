import { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import OrderContextNavigation from '../../components/ui/OrderContextNavigation';
import InvoiceHeader from './components/InvoiceHeader';
import InvoiceItemsTable from './components/InvoiceItemsTable';
import InvoiceSummary from './components/InvoiceSummary';
import InvoiceActions from './components/InvoiceActions';
import type { InvoiceDetails } from './types';

const InvoiceDetailsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const invoiceRef = useRef<HTMLDivElement>(null);

  // Get orderId from location state or generate mock
  const orderId = location.state?.orderId || 'NSS-2024-001234';

  // Mock invoice data
  const [invoice] = useState<InvoiceDetails>({
    orderId: orderId,
    orderDate: new Date(),
    customerName: 'James Mwangi',
    customerEmail: 'james.mwangi@email.com',
    customerPhone: '+254 722 123 456',
    deliveryAddress: 'Westlands, Nairobi',
    fulfillmentMethod: 'delivery',
    timeSlot: 'Today, 14:00 - 14:30',
    items: [
      {
        id: '1',
        name: 'Premium Beef Samosa',
        quantity: 12,
        unitPrice: 50.00,
        totalPrice: 600.00
      },
      {
        id: '2',
        name: 'Vegetable Samosa',
        quantity: 6,
        unitPrice: 40.00,
        totalPrice: 240.00
      }
    ],
    subtotal: 840.00,
    deliveryFee: 150.00,
    total: 990.00,
    paymentStatus: 'paid',
    notes: 'Please call upon arrival. Gate code: 1234'
  });

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Mock download functionality
    const blob = new Blob(['Invoice PDF content'], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `NSS-Invoice-${invoice.orderId}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleEmail = () => {
    // Mock email functionality
    const subject = encodeURIComponent(`Invoice ${invoice.orderId} - Nairobi Street Samosa`);
    const body = encodeURIComponent(`Your invoice for order ${invoice.orderId} is attached.`);
    window.location.href = `mailto:${invoice.customerEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <Helmet>
        <title>Invoice Details - Nairobi Street Samosa</title>
        <meta 
          name="description" 
          content="View and download your Nairobi Street Samosa order invoice with complete order details and payment information." 
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-20">
          <div className="max-w-4xl mx-auto px-5 lg:px-8 py-8 lg:py-12">
            {/* Page Header */}
            <div className="mb-8">
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-base mb-4"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Back
              </button>
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                Invoice Details
              </h1>
              <p className="text-muted-foreground">
                Complete order documentation and receipt
              </p>
            </div>

            {/* Invoice Container */}
            <div className="space-y-6">
              {/* Printable Invoice Section */}
              <div 
                ref={invoiceRef}
                className="bg-card border border-border rounded-lg shadow-warm-lg overflow-hidden print:shadow-none print:border-0"
              >
                <div className="p-6 lg:p-8 space-y-8">
                  <InvoiceHeader invoice={invoice} />
                  <InvoiceItemsTable items={invoice.items} />
                  <InvoiceSummary invoice={invoice} />
                </div>
              </div>

              {/* Actions Section (Hidden on Print) */}
              <div className="print:hidden">
                <InvoiceActions
                  orderId={invoice.orderId}
                  onPrint={handlePrint}
                  onDownload={handleDownload}
                  onEmail={handleEmail}
                />
              </div>

              {/* Order Context Navigation */}
              <div className="print:hidden">
                <OrderContextNavigation
                  orderId={invoice.orderId}
                  showInvoice={false}
                  showTracking={true}
                />
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body {
            background: white;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          .print\\:border-0 {
            border: 0 !important;
          }
        }
      `}</style>
    </>
  );
};

export default InvoiceDetailsPage;