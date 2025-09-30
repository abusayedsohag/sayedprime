import React from 'react';
import { Link } from 'react-router-dom';

const Contact = () => {
    return (
        <div>
            <div className="bg-purple-600 py-8 flex justify-center flex-col items-center gap-4">
                <h1 className="font-bold text-2xl md:text-4xl text-white">Contact Us</h1>
                <p className="text-white w-1/2 text-sm text-center">Last updated July 29, 2025</p>
            </div>

            <div  className="md:w-4/5 mx-auto p-5 text-sm md:p-10 bg-white shadow-lg rounded-lg my-12">
                <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
                <p className="mb-4">
                    Welcome to <strong>https://sayedprime.shop</strong>, We’re always eager to hear from you. Whether you want to share feedback, ask questions, or simply say hello, we’re here and ready to listen. At <strong>https://sayedprime.shop</strong>, your thoughts and suggestions help us grow, improve, and deliver a better experience.
                </p>
                <p className="font-bold mb-2">You can contact us for any of the following:</p>
                <ul className="list-disc pl-6 space-y-2">
                    <li><b>Website Feedback:</b> If you have any thoughts, opinions, or comments about our website, we would love to hear them.</li>
                    <li><b>Content Queries:</b> Have a question or concern about our content? Feel free to ask.</li>
                    <li><b>Corrections or Updates:</b> If you find any outdated or incorrect information, let us know.</li>
                    <li><b>Design Suggestions:</b> We’d appreciate your ideas on improving our website’s appearance.</li>
                    <li><b>Improvement Suggestions:</b> Share your suggestions to enhance <strong>https://sayedprime.shop</strong>.</li>
                    <li><b>Technical Issues:</b> Report any bugs or issues to help us improve your experience.</li>
                </ul>
                <p className="mt-4 font-bold">Don't hesitate to contact us:</p>
                <p><strong>Email:</strong> <Link href="mailto:info@sayedprime.shop" className="text-blue-500">info@sayedprime.shop</Link></p>
                <p><strong>Phone:</strong> 09638399784</p>
                <p className="mt-4">We look forward to assisting you! Thank you for being a part of our community and helping us grow!</p>
            </div>
        </div>
    );
};

export default Contact;