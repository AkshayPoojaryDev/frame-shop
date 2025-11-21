import React from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export default function Testimonials() {
    const reviews = [
        {
            name: "Sarah Jenkins",
            role: "Interior Designer",
            quote: "The quality of the frames is absolutely stunning. My clients are always impressed with the finish.",
            rating: 5
        },
        {
            name: "Michael Chen",
            role: "Photographer",
            quote: "Finally, a framing service that does justice to my prints. The custom sizing is a game changer.",
            rating: 5
        },
        {
            name: "Emma Wilson",
            role: "Art Collector",
            quote: "Fast shipping and secure packaging. The 'Live Preview' feature helped me pick the perfect match.",
            rating: 5
        }
    ]

    return (
        <section className="py-24 px-6 bg-stone-50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">Loved by Artists & Collectors</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-md transition-all"
                        >
                            <div className="flex gap-1 mb-6 text-yellow-400">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={20} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-gray-600 text-lg leading-relaxed mb-8 italic">
                                "{review.quote}"
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xl font-serif font-bold text-gray-500">
                                    {review.name[0]}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                                    <p className="text-sm text-gray-500">{review.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
