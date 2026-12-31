import AllCategoriesPage from '@/components/modules/category/AllCategoriesPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bekolpo | All Categories',
  description: 'Browse all product categories',
};

export default function Page() {
  return <AllCategoriesPage />;
}
