import React from 'react'
import { motion } from 'framer-motion'
import { Upload, Sliders, Smile } from 'lucide-react'

export default function HowItWorks() {
    const steps = [
        {
            icon: Upload,
            title: "1. Upload Your Art",
            desc: "Upload your photo or choose from our curated collection of digital art.",
            color: "bg-blue-50 text-blue-600"
        },
        {
            icon: Sliders,
            title: "2. Customize Frame",
            desc: "Select your frame style, mat color, and size to match your decor perfectly.",
            color: "bg-purple-50 text-purple-600"
        },
        {
            icon: Smile,
            title: "3. We Ship & You Enjoy",
            desc: "We hand-craft your frame and ship it ready to hang on your wall.",
            color: "bg-green-50 text-green-600"
        }
    ]

    return (
        <section className="py-24 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">Simple as 1-2-3</h2>
                    <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                        We've streamlined the custom framing process so you can focus on the art.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-100 -z-10" />

                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="flex flex-col items-center text-center group"
                        >
                            <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 ${step.color} transition-transform duration-300 group-hover:scale-110 shadow-sm`}>
                                <step.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                            <p className="text-gray-500 leading-relaxed max-w-xs">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
