import React from 'react';

const ContactPage = () => {
  return (
    <div className="bg-gray-50/50">
        <div className="container mx-auto px-4 py-16 lg:py-24">
            <header className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="font-inter font-semibold text-4xl lg:text-6xl text-black">Contact Us</h1>
                <p className="font-inter text-base text-black-60 mt-6">
                    Have a question, a comment, or a collaboration idea? We'd love to hear from you! Fill out the form below, and we'll get back to you as soon as possible.
                </p>
            </header>
            <div className="max-w-4xl mx-auto bg-white p-8 lg:p-12 rounded-3xl shadow-sm border border-gray-100">
                <form>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label htmlFor="name" className="block font-inter font-semibold text-sm text-black mb-2">NAME</label>
                            <input type="text" id="name" name="name" placeholder="Enter your name..." className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-dark/50 transition-shadow" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block font-inter font-semibold text-sm text-black mb-2">EMAIL ADDRESS</label>
                            <input type="email" id="email" name="email" placeholder="Your email address..." className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-dark/50 transition-shadow" required />
                        </div>
                        <div className="md:col-span-2">
                             <label htmlFor="subject" className="block font-inter font-semibold text-sm text-black mb-2">SUBJECT</label>
                            <input type="text" id="subject" name="subject" placeholder="Enter subject..." className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-dark/50 transition-shadow" />
                        </div>
                        <div className="md:col-span-2">
                             <label htmlFor="enquiry-type" className="block font-inter font-semibold text-sm text-black mb-2">ENQUIRY TYPE</label>
                            <select id="enquiry-type" name="enquiry-type" className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-dark/50 transition-shadow bg-white">
                                <option>Advertising</option>
                                <option>Collaboration</option>
                                <option>General Enquiry</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label htmlFor="message" className="block font-inter font-semibold text-sm text-black mb-2">MESSAGES</label>
                            <textarea id="message" name="message" rows="6" placeholder="Enter your messages..." className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-dark/50 transition-shadow"></textarea>
                        </div>
                    </div>
                    <div className="text-left mt-8">
                        <button type="submit" className="bg-black text-white font-inter font-semibold text-sm rounded-xl px-8 py-5 hover:bg-gray-800 transition-colors">
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
  );
};

export default ContactPage;
