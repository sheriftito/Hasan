import { MetricCard } from '@/components/MetricCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Users, FileText, UserCheck, Wallet, Clock } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { getDashboardSummary, getRecentInvoices } from '@/api/dashboard';
import { Skeleton } from '@/components/ui/skeleton';

export default function Dashboard() {
  const { data: summary, isLoading: summaryLoading } = useQuery({
    queryKey: ['dashboard', 'summary'],
    queryFn: getDashboardSummary,
  });

  const { data: recentInvoices, isLoading: invoicesLoading } = useQuery({
    queryKey: ['dashboard', 'recent-invoices'],
    queryFn: () => getRecentInvoices(5),
  });

  const formatCurrency = (amount: string) => {
    const num = parseFloat(amount);
    return new Intl.NumberFormat('ar-SA', {
      style: 'decimal',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num) + ' ر.س';
  };

  const getInvoiceTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      export: 'صادر',
      import: 'استيراد',
      transit: 'ترانزيت',
      free: 'حر',
    };
    return types[type] || type;
  };

  const getStatusLabel = (status: string) => {
    return status === 'paid' ? 'مدفوعة' : 'معلقة';
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-semibold mb-2">لوحة التحكم</h1>
        <p className="text-muted-foreground">نظرة عامة على العمليات الجمركية</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {summaryLoading ? (
          <>
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
            ))}
          </>
        ) : summary ? (
          <>
            <MetricCard
              title="إجمالي الإيرادات"
              value={formatCurrency(summary.totalRevenue)}
              icon={DollarSign}
              iconColor="bg-green-600"
            />
            <MetricCard
              title="عدد العملاء"
              value={summary.totalCustomers.toString()}
              icon={Users}
              iconColor="bg-blue-600"
            />
            <MetricCard
              title="إجمالي الفواتير"
              value={summary.totalInvoices.toString()}
              icon={FileText}
              iconColor="bg-purple-600"
            />
            <MetricCard
              title="رصيد الخزنة"
              value={formatCurrency(summary.treasuryBalance)}
              icon={Wallet}
              iconColor="bg-orange-600"
            />
            <MetricCard
              title="الموظفون النشطون"
              value={summary.activeEmployees.toString()}
              icon={UserCheck}
              iconColor="bg-indigo-600"
            />
            <MetricCard
              title="الفواتير المعلقة"
              value={summary.pendingInvoices.toString()}
              icon={Clock}
              iconColor="bg-yellow-600"
            />
          </>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>أحدث الفواتير</CardTitle>
          </CardHeader>
          <CardContent>
            {invoicesLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : recentInvoices && recentInvoices.length > 0 ? (
              <div className="space-y-4">
                {recentInvoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between p-4 rounded-md border hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex-1 text-right">
                      <p className="font-medium">{invoice.customerName}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-sm text-muted-foreground">{invoice.invoiceNumber}</p>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                          {getInvoiceTypeLabel(invoice.type)}
                        </span>
                      </div>
                    </div>
                    <div className="text-left">
                      <p className="font-semibold" dir="ltr">{formatCurrency(invoice.total)}</p>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          invoice.status === 'paid'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                            : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                        }`}
                      >
                        {getStatusLabel(invoice.status)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>لا توجد فواتير حتى الآن</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
