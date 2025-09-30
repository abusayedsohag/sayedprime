import React from 'react';
import { Link } from 'react-router-dom';

const Terms = () => {

    return (
        <div>
            <div className="bg-purple-600 py-8 flex justify-center flex-col items-center gap-4">
                <h1 className="font-bold text-2xl md:text-4xl text-white text-center">Terms And Conditions</h1>
                <p className="text-white font-semibold text-sm md:text-base text-center">Last updated July 29, 2025</p>
            </div>


            <div className="md:w-4/5 text-sm mx-auto p-3 md:p-10 bg-white shadow-lg rounded-lg my-12">

                <div className="text-gray-700 mt-2 space-y-4">
                    <h2 className="text-lg md:text-2xl font-semibold mb-4">AGREEMENT TO OUR LEGAL TERMS</h2>
                    <p>
                        Welcome to <b>Sayed Prime .</b>
                    </p>
                    <p>
                        We operate the website{" "}
                        <a href="https://sayedprime.shop" className="text-blue-600 hover:underline">
                            sayedprime.shop
                        </a>{" "}, as well as any other related products and services that refer
                        or link to these legal terms.
                    </p>

                    <p>
                        You can contact us by email at{" "}
                        <a href="mailto:info@sayedprime.shop" className="text-blue-600 hover:underline">
                            info@sayedprime.shop
                        </a>
                    </p>

                    <p className="text-gray-700 mb-4">
                        These Legal Terms constitute a legally binding agreement made between you, whether
                        personally or on behalf of an entity (<strong>"you"</strong>), and <b>Sayed Prime .</b>, concerning
                        your access to and use of the Services. You agree that by accessing the Services, you have
                        read, understood, and agreed to be bound by all of these Legal Terms.
                        <strong className="text-red-600">
                            {" "}IF YOU DO NOT AGREE WITH ALL OF THESE LEGAL TERMS, THEN YOU ARE EXPRESSLY PROHIBITED FROM
                            USING THE SERVICES AND YOU MUST DISCONTINUE USE IMMEDIATELY.
                        </strong>
                    </p>

                    <p className="text-gray-700 mb-4">
                        Supplemental terms and conditions or documents that may be posted on the Services from time
                        to time are hereby expressly incorporated herein by reference. We reserve the right, in our
                        sole discretion, to make changes or modifications to these Legal Terms at any time and for
                        any reason. We will alert you about any changes by updating the "Last updated" date of
                        these Legal Terms, and you waive any right to receive specific notice of each such change.
                        It is your responsibility to periodically review these Legal Terms to stay informed of updates.
                        You will be subject to, and will be deemed to have been made aware of and to have accepted,
                        the changes in any revised Legal Terms by your continued use of the Services after the date
                        such revised Legal Terms are posted.
                    </p>

                    <p className="text-gray-700 mb-4">
                        The Services are intended for users who are at least 18 years old. Persons under the age of
                        18 are not permitted to use or register for the Services.
                    </p>

                    <p className="text-gray-700 mb-4">
                        We recommend that you print a copy of these Legal Terms for your records.
                    </p>
                </div>

                <div className='mb-8'>
                    <div id='section-1'>
                        <h3 className="text-lg md:text-2xl font-bold mt-8">1. Affiliate Disclosure</h3>
                        <p className="text-gray-700 mt-4">
                            Some links on our website are Amazon Affiliate links. This means that if you click on them and make a purchase, we may receive a small commission. Rest assured, this comes at no extra cost to you. We are a participant in the Amazon Services  Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by linking to Amazon.com and affiliated sites.
                        </p>
                    </div>

                    <div id='section-2'>
                        <h3 className="text-lg md:text-2xl font-bold mt-8">2. INTELLECTUAL PROPERTY RIGHTS</h3>
                        <div className="mt-10 space-y-6">

                            <p>Please understand that we are not the seller of any products featured on this website. All items are sold directly by Amazon. Therefore, we are not responsible for the price, stock, quality, or any aspects of these products, nor for their delivery. Our role is solely to provide convenient links to products on Amazon.</p>
                        </div>
                    </div>

                    <div id='section-3' className="mt-10 space-y-6">
                        <h1 className='text-lg md:text-2xl font-semibold'>3. Returns and Refunds Policy </h1>

                        <p>Please be aware that we do not directly handle product returns, exchanges, or refunds. As an affiliate website, our role is to recommend products and provide links to Amazon.com. Once you make a purchase on Amazon, your transaction, including any post-purchase support, returns, or refund requests, falls under Amazon's own policies and procedures.</p>

                        <p>If you need to return an item, request a refund, or have any issues with a product you purchased through our links, you must contact Amazon or the specific seller on Amazon directly. We cannot process these requests, nor do we have access to your order details or the ability to facilitate these processes on your behalf. We advise reviewing Amazon's comprehensive return and refund policies on their website before making a purchase.</p>

                    </div>

                    <div id='section-4' className="mt-10 space-y-6">
                        <h1 className='text-lg md:text-2xl font-semibold'>4. Privacy Policy & Data Handling</h1>

                        <p>Your privacy is important to us. While we do not use cookies on this website, we may still collect certain non-personally identifiable information through standard web server logs (e.g., your IP address, browser type, pages visited) to understand website traffic and improve our services.
                        </p>

                        <p>For detailed information on how we collect, use, and protect your data, please refer to our dedicated <a to="/privacy-policy" className='font-bold link text-blue-500'>Privacy Policy</a>. This policy also explains any data collection practices employed by third parties (like <a className='underline text-blue-500 font-semibold' href='https://www.amazon.com' target='_blank' rel='noopener noreferrer'>Amazon</a>) when you click on their links from our site. We encourage you to review both our Privacy Policy and Amazon's privacy policy.
                        </p>
                    </div>

                    <div id='section-5' className="mt-10 space-y-6">
                        <h1 className='text-lg md:text-2xl font-semibold'>5. Prohibited Activities </h1>

                        <p>To ensure a safe and respectful environment for all users, the following activities are strictly prohibited on this website:</p>

                        <ul className='list-decimal pl-6 md:pl-8'>
                            <li className='pl-2'>
                                <span className='text-md md:text-md font-semibold'>Providing False Information:
                                </span> {" "}

                                Submitting any inaccurate, misleading, or fraudulent information, including but not limited to, personal details or content submissions.
                            </li>

                            <li className='pl-2'>
                                <span className='text-md md:text-md font-semibold'>Spamming:</span> {" "}

                                Engaging in any form of spamming, unsolicited advertising, promotional materials, or any other form of similar solicitation.
                            </li>

                            <li className='pl-2'>
                                <span className='text-md md:text-md font-semibold'>Attempted Hacking or Unauthorized Access:
                                </span> {" "}

                                Any attempts to gain unauthorized access to our website's systems, data, or accounts of other users, or to disrupt the integrity or performance of the website.
                            </li>

                            <li className='pl-2'>
                                <span className='text-md md:text-md font-semibold'>Malicious Software:</span> {" "}

                                Introducing viruses, worms, Trojan horses, or any other malicious code, files, or programs designed to interrupt, destroy, or limit the functionality of any computer software or hardware.
                            </li>

                            <li className='pl-2'>
                                <span className='text-md md:text-md font-semibold'>Harassment or Abusive Behavior:</span> {" "}

                                Engaging in any conduct that is unlawful, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, or otherwise objectionable.
                            </li>

                            <li className='pl-2'>
                                <span className='text-md md:text-md font-semibold'>Violation of Laws:</span> {" "}

                                Using the website for any purpose that is unlawful or prohibited by these Terms and Conditions or by applicable local, national, or international laws and regulations.
                            </li>

                        </ul>

                        <p>Violation of these prohibited activities may result in immediate termination of your access to the website and potential legal action.</p>
                    </div>

                    <div id='section-6' className="mt-10 space-y-6">
                        <h1 className='text-lg md:text-2xl font-semibold'>6. Limitations of Liability</h1>

                        <p>By using our website and clicking on any links, you agree that <span className='font-semibold'> we shall not be held liable for any direct, indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from:</span></p>

                        <ul className='list-decimal pl-6 md:pl-8'>

                            <li>
                                Your access to or use of or inability to access or use the services of Amazon or any other third-party vendor linked from our site.
                            </li>
                            <li>
                                Any conduct or content of any third party on Amazon.com or affiliated sites.
                            </li>
                            <li>
                                Any products, services, or information obtained from Amazon.com or affiliated sites.
                            </li>
                            <li>
                                Unauthorized access, use, or alteration of your transmissions or content on Amazon.com.
                            </li>
                            <li>
                                Any issues related to the purchase, quality, delivery, or use of products acquired through links on our website.
                            </li>
                        </ul>

                        <p>
                            You acknowledge and agree that your purchase of products from Amazon or any other third-party vendor is solely at your own discretion and risk. We merely provide links for your convenience and are not involved in the actual transaction between you and the seller.
                        </p>
                    </div>

                    <div id='section-7' className="mt-10 space-y-6">
                        <h1 className='text-lg md:text-2xl font-semibold'>7. Dispute Resolution</h1>

                        <p>We aim to provide a positive and helpful experience for all our users. If you have any complaints, concerns, or disputes regarding our website, its content, or these Terms and Conditions, we encourage you to contact us directly in the first instance.</p>

                        <p>Please send your detailed complaint to <a className='text-blue-500 underline font-semibold' href="mailto:info@sayedprime.shop">info@sayedprime.shop</a>. We commit to reviewing your concerns promptly and will attempt to resolve any issues informally through good-faith discussions.</p>

                        <p>Should a resolution not be reached informally, any disputes arising out of or related to the use of this website will be governed by and construed in accordance with the laws of <span className='font-semibold'>[Your Country/State]</span> without regard to its conflict of law provisions. By using this website, you agree to submit to the exclusive jurisdiction of the courts located in <span className='font-semibold'>[Your City/Region]</span> for the resolution of any such disputes.
                        </p>
                    </div>

                    <div id='section-25' className="mt-10 space-y-6">
                        <h1 className='text-lg md:text-2xl font-semibold'>8. CONTACT US</h1>
                        <p>If you have any questions or concerns regarding these Terms and Conditions, our website, or our affiliate practices, please don't hesitate to contact us.</p>

                        <p className='font-bold'>Sayed Prime . <br />
                            <a href="mailto:info@sayedprime.shop">info@sayedprime.shop</a></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Terms;


