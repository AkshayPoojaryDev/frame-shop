import React from 'react'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'

export default function Newsletter() {
    return (
        <section className="py-24 px-6">
            <div className="max-w-5xl mx-auto bg-gray-900 rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-64 h-64 bg-indigo-500 rounded-full blur-3xl" />
                    <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-purple-500 rounded-full blur-3xl" />
                </div>

                <div className="relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
                            Join the Art Club
                        </h2>
                        <p className="text-gray-300 text-lg max-w-xl mx-auto mb-10">
                            Subscribe to our newsletter for exclusive frame drops, interior design tips, and <span className="text-white font-semibold">10% off your first order</span>.
                        </p>

                        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                            <div className="relative flex-grow">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full pl-12 pr-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-all"
                                />
                            </div>
                            <button className="bg-white text-gray-900 font-bold px-8 py-4 rounded-full hover:bg-gray-100 hover:scale-105 transition-all shadow-lg">
                                Subscribe
                            </button>
                        </form>

                        <p className="text-gray-500 text-sm mt-6">
                            No spam, ever. Unsubscribe anytime.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
