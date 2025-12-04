import type { InvoiceItem } from '../types';

interface InvoiceItemsTableProps {
  items: InvoiceItem[];
}

const InvoiceItemsTable = ({ items }: InvoiceItemsTableProps) => {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              <th className="px-6 py-4 text-left text-xs font-mono font-semibold text-muted-foreground uppercase tracking-wider">
                Item
              </th>
              <th className="px-6 py-4 text-center text-xs font-mono font-semibold text-muted-foreground uppercase tracking-wider">
                Quantity
              </th>
              <th className="px-6 py-4 text-right text-xs font-mono font-semibold text-muted-foreground uppercase tracking-wider">
                Unit Price
              </th>
              <th className="px-6 py-4 text-right text-xs font-mono font-semibold text-muted-foreground uppercase tracking-wider">
                Total
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((item) => (
              <tr key={item.id} className="bg-card hover:bg-muted/30 transition-colors duration-base">
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-foreground">
                    {item.name}
                  </p>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary font-mono font-semibold">
                    {item.quantity}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <p className="text-sm font-mono text-foreground">
                    KES {item.unitPrice.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </td>
                <td className="px-6 py-4 text-right">
                  <p className="text-sm font-mono font-semibold text-foreground">
                    KES {item.totalPrice.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-border">
        {items.map((item) => (
          <div key={item.id} className="p-4 bg-card space-y-3">
            <div className="flex items-start justify-between">
              <p className="text-sm font-medium text-foreground flex-1">
                {item.name}
              </p>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary font-mono font-semibold text-sm ml-3">
                {item.quantity}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground font-mono">Unit Price:</span>
              <span className="font-mono text-foreground">
                KES {item.unitPrice.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-muted-foreground font-mono font-semibold">Total:</span>
              <span className="font-mono font-semibold text-foreground">
                KES {item.totalPrice.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InvoiceItemsTable;