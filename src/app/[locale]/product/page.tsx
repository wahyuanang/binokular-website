import {redirect} from '@/i18n/navigation';
import {productSlugs} from '@/data/products';

/** `/product` has no page of its own; send visitors to the first product. */
export default async function ProductIndexPage({params}: PageProps<'/[locale]/product'>) {
  const {locale} = await params;
  redirect({href: `/product/${productSlugs[0]}`, locale});
}
