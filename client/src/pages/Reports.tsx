import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BarChart3, FileText, DollarSign, Users, TrendingUp, Download } from 'lucide-react';

const reportCategories = [
  {
    title: 'التقارير المالية',
    icon: DollarSign,
    reports: [
      { name: 'تقرير الإيرادات والمصروفات', description: 'عرض تفصيلي للإيرادات والمصروفات' },
      { name: 'قائمة الدخل', description: 'الأرباح والخسائر للفترة المحددة' },
      { name: 'ميزان المراجعة', description: 'أرصدة الحسابات الختامية' },
      { name: 'التدفقات النقدية', description: 'حركة النقد خلال الفترة' },
    ],
  },
  {
    title: 'تقارير العملاء',
    icon: Users,
    reports: [
      { name: 'كشف حساب عميل', description: 'تفاصيل حساب عميل محدد' },
      { name: 'أرصدة العملاء', description: 'جميع أرصدة العملاء' },
      { name: 'العملاء المدينين', description: 'قائمة العملاء ذوي الأرصدة المدينة' },
      { name: 'العملاء الدائنين', description: 'قائمة العملاء ذوي الأرصدة الدائنة' },
    ],
  },
  {
    title: 'تقارير الفواتير',
    icon: FileText,
    reports: [
      { name: 'الفواتير حسب النوع', description: 'تصنيف الفواتير (صادر، استيراد، ترانزيت، حر)' },
      { name: 'الفواتير حسب الفترة', description: 'فواتير خلال فترة زمنية محددة' },
      { name: 'الفواتير المعلقة', description: 'الفواتير غير المدفوعة' },
      { name: 'تحليل الإيرادات', description: 'تحليل الإيرادات من الفواتير' },
    ],
  },
  {
    title: 'تقارير الخزنة والبنوك',
    icon: BarChart3,
    reports: [
      { name: 'حركة الخزنة', description: 'جميع المقبوضات والمدفوعات النقدية' },
      { name: 'كشف حساب بنكي', description: 'حركة حساب بنكي محدد' },
      { name: 'مقارنة الحسابات البنكية', description: 'مقارنة أرصدة وحركات البنوك' },
      { name: 'السندات حسب النوع', description: 'تقرير سندات القبض والصرف' },
    ],
  },
];

export default function Reports() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">التقارير</h1>
        <p className="text-muted-foreground">تقارير مالية وتحليلية شاملة</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>خيارات التقرير</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">من تاريخ</label>
              <input
                type="date"
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                data-testid="input-date-from"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">إلى تاريخ</label>
              <input
                type="date"
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                data-testid="input-date-to"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">تنسيق التصدير</label>
              <Select defaultValue="pdf">
                <SelectTrigger data-testid="select-export-format">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="excel">Excel</SelectItem>
                  <SelectItem value="csv">CSV</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {reportCategories.map((category) => (
        <Card key={category.title}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <category.icon className="h-5 w-5" />
              </div>
              <CardTitle>{category.title}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {category.reports.map((report) => (
                <div
                  key={report.name}
                  className="flex items-start justify-between p-4 rounded-lg border hover-elevate active-elevate-2"
                >
                  <div className="flex-1 text-right">
                    <h3 className="font-medium mb-1">{report.name}</h3>
                    <p className="text-sm text-muted-foreground">{report.description}</p>
                  </div>
                  <Button size="sm" variant="ghost" data-testid={`button-generate-${report.name}`}>
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
