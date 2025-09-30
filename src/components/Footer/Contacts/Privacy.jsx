import { Link } from 'react-router-dom';

const Privacy = () => {



    return (
        <div>
            <div className="bg-purple-600 py-8 flex justify-center flex-col items-center gap-4">
                <h1 className="font-bold text-4xl text-white">Privacy Policy</h1>
                <p className="text-white w-1/2 text-center">Last updated July 29, 2025</p>
            </div>

            <div className="md:w-4/5 mx-auto p-3 md:p-10 text-sm bg-white shadow-lg rounded-lg my-12">

                <div className="text-gray-700 mt-2 space-y-4">
                    <h2 className="text-lg md:text-2xl font-semibold mb-4">PRIVACY NOTICE</h2>
                    <p><span className='font-bold'>Welcome to</span> <a className='font-bold text-blue-500' href="https://sayedprime.shop" target='_blank'>Sayed Prime</a>. Your privacy is critically important to us. This Privacy Policy outlines how we collect, use, and protect information when you visit our website.
                    </p>

                    <p>As an Amazon affiliate website, <span className='font-bold'>Sayed Prime primarily functions by providing information, reviews, and links to products on <a href="https://amazon.com" className='text-blue-500'>Amazon.com</a></span>. We aim to guide you to great products; however, we are not the direct seller of any items.
                    </p>

                    <p className='font-bold'>What this means for your data:</p>

                    <ul className='list-disc pl-8'>
                        <li>We DO NOT directly collect personally identifiable information from you when you browse our site, such as your name, email address, physical address, or payment details.</li>

                        <li>We DO NOT use cookies on our website to track your individual Browse behavior.</li>

                        <li>When you click on a product link on Sayed Prime and are redirected to Amazon.com, Amazon will then collect data according to their own Privacy Policy and Terms of Service. This includes using cookies and potentially collecting personal information required to process your purchase. We strongly encourage you to review Amazon's privacy policy when you visit their site.</li>

                        <li>
                            We may collect non-personally identifiable information through standard web server logs (e.g., your IP address, browser type, pages visited) to understand overall website traffic and improve our content. This data is aggregated and does not identify you individually.
                        </li>
                    </ul>

                    <p>By using Sayed Prime, you agree to the terms outlined in this Privacy Policy. We are committed to ensuring your online experience is secure and transparent.</p>
                </div>

                <div className="mt-10 space-y-6">
                    <h2 className="text-lg md:text-2xl font-semibold mb-4">What Information We Collect</h2>

                    <p className='font-semibold italic'>We collect certain types of information, as detailed below:</p>

                    <ul className='list-disc pl-8'>
                        <li>
                            Information You Voluntarily Provide:
                            <ul className='list-disc pl-6 pb-4'>
                                <li>
                                    Name and Email: We only collect your name and email address if you choose to provide them to us through our contact email. This information is used solely to respond to your inquiries.
                                </li>
                            </ul>
                        </li>
                        <li>
                            Information Collected Automatically (Non-Personally Identifiable):
                            <ul className='list-disc pl-6'>
                                <li>
                                    IP address, Browser Type, and Device Information: When you visit our site, your browser automatically sends us certain technical information, such as your Internet Protocol (IP) address, browser type, operating system, and device details. This information is used for website analytics to understand our audience better, improve site performance, and ensure security. This data is collected in an aggregated, anonymous form and does not personally identify you.
                                </li>
                            </ul>
                        </li>
                    </ul>

                    <p>
                        Important Note:

                        <ul className='list-disc pl-6'>
                            <li>
                                No Cookies or Tracking Scripts: We do not use cookies or tracking scripts on this website. Our website does not place any tracking files on your device to monitor your individual Browse behavior.
                            </li>
                        </ul>
                    </p>
                </div>


                <div id='section-1' className="mt-10 space-y-6">

                    <h1 className='text-lg md:text-2xl font-semibold'>How We Use Your Information</h1>

                    <h2 className='text-lg font-semibold'>We use the limited information we collect to enhance your experience on Sayed Prime and to fulfill the purpose for which our site was created.</h2>

                    <p className='font-bold'>We utilize the information collected for the following purposes:</p>

                    <ul className='list-disc pl-6'>

                        <li>
                            To Improve Our Content and User Experience: We analyze the non-personally identifiable data (like IP addresses and browser types) to understand how our website is being used. This helps us identify popular content, improve site navigation, and ensure our website functions optimally for all visitors.
                        </li>
                        <li>
                            To Respond to Your Contact or Inquiries: If you contact us via our contact form or email, we use the name and email address you provide to respond to your questions, comments, or requests directly.
                        </li>
                        <li>
                            To Recommend Products via Amazon Affiliate Links: Our primary function is to provide helpful product recommendations. While we don't use your personal data for this, we use our understanding of product categories and user interests (derived from aggregated, anonymous data) to present relevant Amazon affiliate links to you. When you click these links, you are directed to Amazon, where any subsequent data collection is governed by Amazon's privacy policy.
                        </li>
                    </ul>
                </div>

                <div id='section-2' className="mt-10 space-y-6">
                    <h1 className='text-lg md:text-2xl font-semibold'>Amazon Affiliate Disclosure</h1>

                    <p>Sayed Prime is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by linking to Amazon.com. This means that when you click on links on our website that direct you to Amazon and make a purchase, we may earn a commission from Amazon. This comes at no extra cost to you.</p>

                    <p className='font-semibold'>Important Note on Amazon's Data Practices:
                    </p>
                    <p>When you navigate from our site to Amazon.com, Amazon may use its own cookies, tracking technologies, and collect your data for affiliate purposes, to process your orders, and for their own advertising and analytics. We want to make it clear that we do not control, access, or have any visibility into these Amazon-specific cookies or tracking activities. Your interaction with Amazon.com is governed solely by Amazon's privacy policy and terms of service, which we encourage you to review upon visiting their site.</p>
                </div>

                <div id='section-3' className="mt-10 space-y-6">
                    <h1 className='text-lg md:text-2xl font-semibold'>Data Protection</h1>

                    <p>
                        At Sayed Prime, your data security is important to us. While we collect very limited personal information (only what you voluntarily provide via contact mail), we are committed to protecting it.
                    </p>

                    <ul className='list-disc pl-6'>
                        <li>
                            No Selling or Renting: We want to assure you that we do not sell, rent, trade, or otherwise transfer your personal data to third parties for their marketing purposes or any other reason.
                        </li>
                        <li>
                            Security Measures: We take reasonable and appropriate technical and organizational steps to protect the information we collect from loss, misuse, unauthorized access, disclosure, alteration, or destruction. However, please remember that no method of transmission over the internet or method of electronic storage is 100% secure.
                        </li>
                    </ul>
                </div>

                <div id='section-4' className="mt-10 space-y-6">
                    <h1 className='text-lg md:text-2xl font-semibold'>Children's Privacy</h1>

                    <p>Our website, Sayed Prime, is not intended for or directed at anyone under the age of 18. We do not knowingly collect personal information from children under 18. If we become aware that we have inadvertently received personal information from a visitor under the age of 18, we will delete the information from our records. We encourage parents and legal guardians to monitor their children's internet usage and to help enforce our Privacy Policy by instructing their children never to provide personal information through our website.</p>
                </div>

                <div id='section-5' className="mt-10 space-y-6">
                    <h1 className='text-lg md:text-2xl font-semibold'>Changes to This Policy</h1>

                    <p>We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. When we make changes, we will revise the "Last Updated" date at the top of this Privacy Policy. We encourage you to periodically review this Privacy Policy to stay informed about how we are protecting the information we collect. Your continued use of the website after any changes to this Privacy Policy will constitute your acceptance of such changes.</p>
                </div>

                <div id='section-12' className="mt-10 space-y-6">
                    <h1 className='text-lg md:text-2xl font-semibold'>Contact Us</h1>

                    <p>If you have any questions or concerns regarding this Privacy Policy or our data practices, please feel free to contact us:</p>
                    <ul className='list-disc pl-10 md:pl-14'>
                        <li><a href="mailto:info@sayedprime.shop" className="text-blue-600 hover:underline">
                            info@sayedprime.shop
                        </a>{" "}</li>
                        <li><a href="https://sayedprime.shop" target='_blank' className="text-blue-600 hover:underline">
                            sayedprime.shop
                        </a>{" "}</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Privacy;