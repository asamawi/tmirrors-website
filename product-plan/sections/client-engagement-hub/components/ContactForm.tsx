import { useState, type FormEvent } from 'react'
import { Loader2, Send } from 'lucide-react'
import type { ContactFormProps, InquiryFormState, ProjectType } from '../types'

export function ContactForm({ projectTypes, onSubmit, isSubmitting = false }: ContactFormProps) {
    const [formData, setFormData] = useState<InquiryFormState>({
        name: '',
        companyName: '',
        email: '',
        phone: '',
        projectType: 'Other',
        message: ''
    })

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        await onSubmit(formData)
        // Optional: Reset form on success
    }

    return (
        <div className="bg-white px-6 py-24 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-heading">
                    Get a Quote
                </h2>
                <p className="mt-2 text-lg leading-8 text-slate-600 font-body">
                    Ready to start your project? Tell us about your requirements.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="mx-auto max-w-xl">
                <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                    {/* Name */}
                    <div className="sm:col-span-2">
                        <label htmlFor="name" className="block text-sm font-semibold leading-6 text-slate-900">
                            Full Name
                        </label>
                        <div className="mt-2.5">
                            <input
                                type="text"
                                name="name"
                                id="name"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="block w-full rounded-md border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-amber-500 sm:text-sm sm:leading-6"
                            />
                        </div>
                    </div>

                    {/* Company */}
                    <div className="sm:col-span-2">
                        <label htmlFor="company" className="block text-sm font-semibold leading-6 text-slate-900">
                            Company Name
                        </label>
                        <div className="mt-2.5">
                            <input
                                type="text"
                                name="company"
                                id="company"
                                value={formData.companyName}
                                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                className="block w-full rounded-md border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-amber-500 sm:text-sm sm:leading-6"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="sm:col-span-1">
                        <label htmlFor="email" className="block text-sm font-semibold leading-6 text-slate-900">
                            Email
                        </label>
                        <div className="mt-2.5">
                            <input
                                type="email"
                                name="email"
                                id="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="block w-full rounded-md border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-amber-500 sm:text-sm sm:leading-6"
                            />
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="sm:col-span-1">
                        <label htmlFor="phone" className="block text-sm font-semibold leading-6 text-slate-900">
                            Phone Number
                        </label>
                        <div className="mt-2.5">
                            <input
                                type="tel"
                                name="phone"
                                id="phone"
                                required
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="block w-full rounded-md border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-amber-500 sm:text-sm sm:leading-6"
                            />
                        </div>
                    </div>

                    {/* Project Type */}
                    <div className="sm:col-span-2">
                        <label htmlFor="project-type" className="block text-sm font-semibold leading-6 text-slate-900">
                            Project Type
                        </label>
                        <div className="mt-2.5">
                            <select
                                id="project-type"
                                name="project-type"
                                value={formData.projectType}
                                onChange={(e) => setFormData({ ...formData, projectType: e.target.value as ProjectType })}
                                className="block w-full rounded-md border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-amber-500 sm:text-sm sm:leading-6"
                            >
                                {projectTypes.map((type) => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Message */}
                    <div className="sm:col-span-2">
                        <label htmlFor="message" className="block text-sm font-semibold leading-6 text-slate-900">
                            Message / Requirements
                        </label>
                        <div className="mt-2.5">
                            <textarea
                                name="message"
                                id="message"
                                rows={4}
                                required
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="block w-full rounded-md border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-amber-500 sm:text-sm sm:leading-6"
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-10">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="block w-full rounded-md bg-amber-500 px-3.5 py-2.5 text-center text-sm font-bold text-white shadow-sm hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                            </>
                        ) : (
                            <>
                                Submit Request <Send className="h-4 w-4" />
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    )
}
