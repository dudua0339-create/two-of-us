import type { CaseData } from '../content/types';
import { C } from './activeCase';
import { Art, Photo, Portrait } from './art';

// Places, people and covers use photos when the case has them, ink drawings otherwise.

export function PlaceImage({ id, className, alt }: { id: string; className?: string; alt?: string }) {
  return C.photos ? <Photo id={id} className={className} alt={alt} /> : <Art id={id} className={`ink ${className ?? ''}`} label={alt} />;
}

export function PersonImage({ id, className, alt }: { id: string; className?: string; alt?: string }) {
  return C.photos ? <Photo id={id} className={className} alt={alt} /> : <Portrait id={id} className={`ink ${className ?? ''}`} />;
}

export function CoverImage({ c, className, alt }: { c: CaseData; className?: string; alt?: string }) {
  return c.photos ? <Photo id={c.cover} className={className} alt={alt} /> : <Art id={c.cover} className={`ink ${className ?? ''}`} label={alt} />;
}
