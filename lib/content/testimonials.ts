// Real performer stories only, published with the performer's consent.
// Copy lives in messages: becomePerformer.testimonials.items.<id>.{name,quote}.
export type Testimonial = {
  id: string;
  avatar?: string;
};

export const TESTIMONIALS: readonly Testimonial[] = [];
