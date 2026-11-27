import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/config/site';

export function Brand() {
  return <Link className="brand" href="/" aria-label="LJR Assessoria — início">{site.logo ? <Image src={site.logo} alt={site.name} width={180} height={48} className="brand-image" /> : <span>{site.name}</span>}</Link>;
}
