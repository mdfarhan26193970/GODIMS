import React from 'react';

const TOC = () => {
  return (
    // <div className="max-w-3xl mx-auto p-6 text-gray-800 mt-10 md:mt-16">
    <div className="max-w-7xl mx-auto mb-6 bg-gray-100 p-4 rounded-lg border border-gray-300 mt-10 md:mt-16">
      <h1 className="text-3xl font-bold text-center mb-6">Terms and Conditions</h1>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold">1. Introduction</h2>
        <p>Welcome to GoDims. These Terms and Conditions ("Terms") govern the provision of our web and app development services ("Services") to you. By engaging our Services, you agree to be bound by these Terms.</p>
      </section>
      
      <section className="mb-6"> 
        <h2 className="text-xl font-semibold">3. Pricing and Payment Terms</h2> 
          <h3 className="font-medium">For Website Development:</h3> 
          <ul className="list-disc list-inside"> 
            <li> UI/UX design services are not included for projects below ₹9,999. Additional charges apply. </li> 
            <li> Source code access is not included for projects below ₹8,999 unless purchased separately. </li> 
            <li> A 30% non-refundable advance payment is required before project initiation. </li> 
            <li> Two post-completion modifications are included; additional changes will be chargeable. </li> 
          </ul> 
          <h3 className="font-medium mt-4">For App Development:</h3> 
          <ul className="list-disc list-inside"> 
            <li> UI/UX design services are not included for projects below ₹19,999. Additional charges apply. </li> 
            <li> Source code access is not included for projects below ₹18,999 unless purchased separately. </li> 
            <li> A 30% non-refundable advance payment is required before project initiation. </li> <li> Two revisions after development are included; additional revisions will be chargeable. </li> 
          </ul> 
            <h3 className="font-medium mt-4">Important Note:</h3> 
            <p className="mt-2"> We shall not be responsible for preserving source code, project files, backups, or related assets after 15 days from project completion or delivery. </p> 
      </section>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold">3. Pricing and Payment Terms</h2>
        <h3 className="font-medium">For Website Development:</h3>
        <ul className="list-disc list-inside">
          <li>UI/UX design services are not included for projects below ₹9,999. Additional charges apply.</li>
          <li>No source code access for projects below ₹8,999 unless paid separately.</li>
          <li>30% non-refundable advance payment is required before starting.</li>
          <li>Two post-completion changes allowed, additional changes are chargeable.</li>
        </ul>
        
        <h3 className="font-medium mt-4">For App Development:</h3>
        <ul className="list-disc list-inside">
          <li>UI/UX design services are not included for projects below ₹19,999. Additional charges apply.</li>
          <li>No source code access for projects below ₹18,999 unless paid separately.</li>
          <li>30% non-refundable advance payment is required before starting.</li>
          <li>Two revisions allowed after development. Additional revisions will be charged.</li>
        </ul>
        <h3 className="font-medium mt-4">NOTE: No responsibility of source code after 15days , if deleted.</h3>
      </section>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold">4. Client Responsibilities</h2>
        <ul className="list-disc list-inside">
          <li>Provide necessary content and materials on time.</li>
          <li>Review and approve deliverables promptly.</li>
          <li>We are not responsible for issues arising from unauthorized modifications to the source code.</li>
        </ul>
      </section>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold">5. Intellectual Property Rights</h2>
        <ul className="list-disc list-inside">
          <li>Full ownership of deliverables is transferred upon complete payment.</li>
          <li>We retain rights to any pre-existing code, libraries, or tools used.</li>
          <li>We reserve the right to showcase the project in our portfolio unless otherwise agreed.</li>
        </ul>
      </section>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold">6. Confidentiality</h2>
        <p>Both parties agree to maintain confidentiality of proprietary information during and after the project.</p>
      </section>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold">7. Limitation of Liability</h2>
        <p>Our liability is limited to the amount paid for the Services. We are not responsible for indirect or consequential damages.</p>
      </section>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold">8. Termination</h2>
        <p>Either party may terminate this agreement with written notice if the other breaches any material term and does not remedy it within 14 days.</p>
      </section>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold">9. Governing Law</h2>
        <p>This agreement is governed by the laws of the National Capital Territory of Delhi, India. Disputes shall be subject to Delhi courts.</p>
      </section>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold">10. Amendments</h2>
        <p>We may modify these Terms at any time. Changes will be communicated in writing and take effect upon acceptance.</p>
      </section>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold">11. Entire Agreement</h2>
        <p>These Terms constitute the entire agreement between you and GoDims, superseding all prior agreements.</p>
      </section>

      <section className="mb-6"> 
        <h2 className="text-xl font-semibold"> 12. Source Code Delivery & Retention Policy </h2> 
        <ul className="list-disc list-inside space-y-2"> 
          <li> Upon completion of the project and full payment clearance, the source code will be made available to the client. </li> 
          <li> The client is responsible for downloading and securely storing the source code within 15 (fifteen) days from the date of project completion or delivery. </li> 
          <li> If the client fails to collect or download the source code within this 15-day period, we shall not be responsible for any loss, deletion, corruption, or unavailability of the source code thereafter. </li> 
          <li> After the 15-day retention period, we reserve the right to permanently delete project files, backups, source code, and related assets from our systems without further notice. </li> 
          <li> Any request for recovery after this period will be subject to file availability and may incur additional charges. </li> 
        </ul> 
      </section>
      
      <p className="text-center font-semibold">By engaging our Services, you acknowledge that you have read, understood, and agree to these Terms.</p>
    </div>
  );
};

export default TOC;