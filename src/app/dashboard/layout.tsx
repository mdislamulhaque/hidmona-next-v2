import { DashboardLayout } from '@/components/Dashboard/DashboardLayout';

export default function DashboardRootLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
