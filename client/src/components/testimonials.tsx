import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "These stories have become an essential part of our bedtime routine. My daughter loves the guardian angel stories, and I love how they reinforce our Catholic faith in such a gentle, beautiful way.",
    name: "Maria Gonzalez",
    relation: "Mother of Sofia (6)"
  },
  {
    quote: "My son has been asking so many wonderful questions about our faith since we started reading these stories. The way they explain complex Catholic concepts in child-friendly language is incredible.",
    name: "Thomas Wilson",
    relation: "Father of James (7)"
  }
];

export default function Testimonials() {
  return (
    <section className="mb-20">
      <div className="text-center mb-12">
        <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">From Catholic Families</h2>
        <p className="max-w-2xl mx-auto text-lg">Hear what parents and children are saying about our heavenly bedtime stories.</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
            <div className="flex items-start mb-4">
              <div className="flex-shrink-0 mr-4">
                <div className="w-12 h-12 rounded-full bg-primary-violet bg-opacity-20 flex items-center justify-center text-primary-violet">
                  <Quote className="h-6 w-6" />
                </div>
              </div>
              <div>
                <p className="italic mb-4">{testimonial.quote}</p>
                <div className="flex items-center">
                  <div>
                    <p className="font-heading font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.relation}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
