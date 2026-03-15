import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { X } from 'lucide-react';

interface TermsAndConditionsProps {
  open: boolean;
  onAccept: () => void;
  onClose: () => void;
}

export default function TermsAndConditions({ open, onAccept, onClose }: TermsAndConditionsProps) {
  const [accepted, setAccepted] = useState(false);

  if (!open) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            className="relative w-full max-w-2xl rounded-xl border bg-background shadow-lg"
          >
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-semibold text-foreground">Terms and Conditions</h2>
              <button onClick={onClose} className="rounded-md p-1 text-muted-foreground hover:text-foreground transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            <ScrollArea className="h-[60vh] px-6 py-4">
              <div className="prose prose-sm max-w-none text-muted-foreground space-y-4 text-[13px] leading-relaxed">
                <p className="font-semibold text-foreground text-base">Pathfinder AI — Terms and Conditions</p>
                <p><strong>Last Updated:</strong> March 15, 2026</p>

                <p>Welcome to Pathfinder AI. These Terms and Conditions ("Terms") govern your access to and use of the Pathfinder AI career assessment platform ("Platform", "Service", "Application"), operated and maintained by Pathfinder AI Technologies ("Company", "we", "us", "our"). By accessing or using our Service, you acknowledge that you have read, understood, and agree to be bound by these Terms in their entirety. If you do not agree with any part of these Terms, you must not use our Service.</p>

                <h3 className="text-foreground font-semibold">1. Definitions and Interpretation</h3>
                <p>1.1. "User" refers to any individual who accesses, uses, or interacts with the Pathfinder AI platform, whether registered or unregistered. 1.2. "Assessment" refers to the career aptitude evaluation process conducted through the Platform, which collects data regarding skills, interests, and personality traits. 1.3. "Personal Data" means any information relating to an identified or identifiable natural person, including but not limited to names, email addresses, assessment responses, behavioral data, and any other information that can directly or indirectly identify an individual. 1.4. "Processing" means any operation or set of operations performed on Personal Data, whether or not by automated means, such as collection, recording, organization, structuring, storage, adaptation, alteration, retrieval, consultation, use, disclosure by transmission, dissemination, alignment, combination, restriction, erasure, or destruction. 1.5. "Cookies" are small data files placed on your device that enable us to collect information about your browsing activities and preferences. 1.6. "Third-Party Services" refers to any external services, APIs, or integrations used in conjunction with our Platform. 1.7. "Intellectual Property" refers to all patents, copyrights, trademarks, trade secrets, and other proprietary rights associated with the Platform and its content.</p>

                <h3 className="text-foreground font-semibold">2. Data Collection and Privacy</h3>
                <p>2.1. <strong>Types of Data Collected.</strong> When you use the Pathfinder AI assessment, we collect the following categories of information: (a) Assessment Responses: Your selections regarding skills, areas of interest, and personality trait ratings as provided through the assessment interface. These responses form the core input data used by our matching algorithm to generate career recommendations. (b) Device and Technical Information: We may automatically collect technical data including your IP address, browser type and version, operating system, device identifiers, screen resolution, and referring URLs. This information helps us optimize the Platform for various devices and troubleshoot technical issues. (c) Usage Analytics: We collect data about how you interact with the Platform, including pages visited, time spent on each assessment step, click patterns, scroll behavior, and navigation paths. This data is used to improve the user experience and identify potential usability issues. (d) Session Data: We maintain session identifiers and related metadata to ensure a seamless experience during your assessment. This includes timestamps, session duration, and interaction sequences.</p>

                <p>2.2. <strong>Purpose of Data Collection.</strong> Your data is collected and processed for the following purposes: (a) To generate personalized career recommendations based on your unique combination of skills, interests, and personality traits using our Multiple Intelligence framework matching algorithm. (b) To improve and refine our matching algorithms and career database through aggregate analysis of assessment patterns and outcomes. (c) To conduct research and statistical analysis aimed at enhancing the accuracy and relevance of career recommendations provided by the Platform. (d) To maintain and improve the technical performance, security, and reliability of our Platform. (e) To communicate with you regarding your assessment results, platform updates, and related services, subject to your communication preferences. (f) To comply with legal obligations and respond to lawful requests from governmental authorities.</p>

                <p>2.3. <strong>Data Retention.</strong> We retain your assessment data for a period of twenty-four (24) months from the date of your last interaction with the Platform, unless a longer retention period is required by applicable law or regulation. After this retention period, your data will be anonymized or securely deleted in accordance with our data management procedures. You may request early deletion of your data at any time by contacting our data protection team, subject to any legal obligations that may require us to retain certain information.</p>

                <p>2.4. <strong>Data Security Measures.</strong> We implement appropriate technical and organizational measures to protect your Personal Data against unauthorized or unlawful processing, accidental loss, destruction, or damage. These measures include, but are not limited to: (a) Encryption of data in transit using industry-standard TLS/SSL protocols. (b) Encryption of data at rest using AES-256 encryption standards. (c) Regular security assessments and penetration testing of our infrastructure. (d) Access controls and authentication mechanisms to limit data access to authorized personnel only. (e) Regular backup procedures and disaster recovery planning. (f) Employee training on data protection and security best practices. While we strive to protect your Personal Data, no method of transmission over the Internet or method of electronic storage is completely secure. We cannot guarantee absolute security of your data.</p>

                <h3 className="text-foreground font-semibold">3. Consent and Legal Basis for Processing</h3>
                <p>3.1. By checking the acceptance box and proceeding with the assessment, you provide your explicit, informed, and freely given consent to the collection and processing of your data as described in these Terms. This consent constitutes the primary legal basis for our processing activities under applicable data protection laws, including but not limited to the General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA), and other relevant privacy legislation.</p>
                <p>3.2. You have the right to withdraw your consent at any time without affecting the lawfulness of processing based on consent before its withdrawal. To withdraw consent, you may contact us using the information provided in Section 14 of these Terms. Please note that withdrawing consent may affect our ability to provide you with certain features or services of the Platform.</p>
                <p>3.3. In addition to consent, we may process your data on the basis of legitimate interests pursued by us or by a third party, provided that such interests are not overridden by your fundamental rights and freedoms. Our legitimate interests include improving our services, conducting research, and ensuring the security of our Platform.</p>

                <h3 className="text-foreground font-semibold">4. User Rights Under Data Protection Laws</h3>
                <p>4.1. Depending on your jurisdiction, you may have the following rights regarding your Personal Data: (a) Right of Access: You have the right to request confirmation of whether we process your Personal Data and to obtain a copy of such data. (b) Right to Rectification: You have the right to request correction of inaccurate Personal Data and completion of incomplete Personal Data. (c) Right to Erasure: You have the right to request deletion of your Personal Data under certain circumstances, such as when the data is no longer necessary for the purposes for which it was collected. (d) Right to Restriction: You have the right to request restriction of processing of your Personal Data under certain circumstances. (e) Right to Data Portability: You have the right to receive your Personal Data in a structured, commonly used, and machine-readable format and to transmit it to another controller. (f) Right to Object: You have the right to object to processing of your Personal Data based on legitimate interests or for direct marketing purposes. (g) Right Not to Be Subject to Automated Decision-Making: You have the right not to be subject to a decision based solely on automated processing, including profiling, which produces legal effects concerning you or similarly significantly affects you.</p>
                <p>4.2. To exercise any of these rights, please contact our data protection team using the contact information provided in Section 14. We will respond to your request within thirty (30) days of receipt, or within the timeframe required by applicable law. We may request verification of your identity before processing your request.</p>

                <h3 className="text-foreground font-semibold">5. Cookies and Tracking Technologies</h3>
                <p>5.1. Our Platform uses cookies and similar tracking technologies to enhance your experience and collect information about how you use our Service. The types of cookies we use include: (a) Strictly Necessary Cookies: These cookies are essential for the operation of the Platform and cannot be disabled. They enable core functionality such as session management, security features, and accessibility options. (b) Performance and Analytics Cookies: These cookies collect information about how you use the Platform, such as which pages you visit most often and whether you encounter error messages. This information is used to improve the performance and usability of our Platform. (c) Functionality Cookies: These cookies enable enhanced functionality and personalization, such as remembering your assessment progress and preferences. (d) Targeting and Advertising Cookies: We may use these cookies to deliver relevant advertisements and measure the effectiveness of our marketing campaigns.</p>
                <p>5.2. You can manage your cookie preferences through your browser settings. Please note that disabling certain cookies may affect the functionality of the Platform and your ability to complete the assessment.</p>

                <h3 className="text-foreground font-semibold">6. Third-Party Sharing and Disclosure</h3>
                <p>6.1. We may share your Personal Data with the following categories of third parties: (a) Service Providers: We engage trusted third-party service providers to assist us in operating and maintaining the Platform, including hosting providers, analytics services, and customer support tools. These providers are contractually bound to process your data only on our behalf and in accordance with our instructions. (b) Research Partners: We may share anonymized and aggregated data with academic institutions and research organizations for the purpose of advancing career assessment methodologies and labor market research. Such shared data will not contain any personally identifiable information. (c) Legal and Regulatory Authorities: We may disclose your Personal Data to governmental authorities, law enforcement agencies, or other third parties when required by law, regulation, legal process, or governmental request, or when we believe in good faith that disclosure is necessary to protect our rights, your safety, or the safety of others. (d) Business Transfers: In the event of a merger, acquisition, reorganization, bankruptcy, or other similar event, your Personal Data may be transferred to the acquiring entity or successor organization, subject to the same privacy protections as described in these Terms.</p>
                <p>6.2. We do not sell your Personal Data to third parties for their own marketing purposes. We do not engage in the practice of selling user data to data brokers or similar entities.</p>

                <h3 className="text-foreground font-semibold">7. Assessment Methodology and Disclaimer</h3>
                <p>7.1. The Pathfinder AI career assessment utilizes a Multiple Intelligence (MI) framework inspired by Howard Gardner's theory of multiple intelligences. The assessment evaluates eight dimensions of intelligence: Linguistic, Logical-Mathematical, Spatial, Musical, Bodily-Kinesthetic, Interpersonal, Intrapersonal, and Naturalistic. Your responses regarding skills, interests, and personality traits are mapped to these intelligence dimensions using weighted scoring algorithms.</p>
                <p>7.2. The matching algorithm calculates a compatibility score between your MI profile and the ideal MI profiles of various career paths in our database. The algorithm uses an average difference calculation method to determine match percentages, comparing your scores across all eight dimensions against career-specific benchmarks.</p>
                <p>7.3. <strong>IMPORTANT DISCLAIMER:</strong> The career recommendations generated by the Platform are provided for informational and educational purposes only. They do not constitute professional career counseling, vocational guidance, or employment advice. The recommendations are based on statistical models and algorithmic analysis, which have inherent limitations and may not account for all relevant factors in career decision-making. Users should consider the recommendations as one of many inputs in their career planning process and should seek professional career counseling for comprehensive guidance.</p>
                <p>7.4. We make no warranties, express or implied, regarding the accuracy, completeness, reliability, or suitability of the career recommendations for any particular purpose. The career landscape is dynamic and subject to rapid changes due to technological advancement, economic shifts, and other factors that may not be fully reflected in our assessment models.</p>
                <p>7.5. We do not guarantee employment, job placement, or career success based on the recommendations provided by the Platform. Individual career outcomes depend on numerous factors beyond the scope of our assessment, including education, experience, market conditions, geographic location, personal circumstances, and individual effort.</p>

                <h3 className="text-foreground font-semibold">8. Intellectual Property Rights</h3>
                <p>8.1. All content, features, and functionality of the Platform, including but not limited to the assessment questions, matching algorithms, career database, user interface design, graphics, logos, icons, text, software code, and documentation, are the exclusive property of Pathfinder AI Technologies or its licensors and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.</p>
                <p>8.2. You are granted a limited, non-exclusive, non-transferable, revocable license to access and use the Platform for personal, non-commercial purposes in accordance with these Terms. This license does not include the right to: (a) Modify, copy, distribute, transmit, display, perform, reproduce, publish, license, create derivative works from, or sell any information, software, products, or services obtained from the Platform. (b) Use any data mining, robots, or similar data gathering or extraction methods on the Platform. (c) Reverse engineer, decompile, or disassemble any portion of the Platform's software or algorithms. (d) Remove, alter, or obscure any proprietary notices or labels on the Platform.</p>
                <p>8.3. Any feedback, suggestions, or ideas you provide regarding the Platform may be used by us without any obligation to compensate you, and we shall own all rights in any such feedback.</p>

                <h3 className="text-foreground font-semibold">9. User Conduct and Responsibilities</h3>
                <p>9.1. By using the Platform, you agree to: (a) Provide accurate, current, and complete information during the assessment process. Providing false or misleading information may result in inaccurate career recommendations and may violate these Terms. (b) Use the Platform only for lawful purposes and in accordance with these Terms. (c) Not attempt to gain unauthorized access to any portion of the Platform, other user accounts, computer systems, or networks connected to the Platform. (d) Not use the Platform in any manner that could disable, overburden, damage, or impair the Platform or interfere with any other party's use of the Platform. (e) Not use any automated means, including scripts, bots, spiders, or scrapers, to access the Platform or collect data from it without our prior written consent. (f) Not introduce any viruses, trojan horses, worms, logic bombs, or other malicious or technologically harmful material to the Platform.</p>
                <p>9.2. We reserve the right to terminate or suspend your access to the Platform at any time, without prior notice or liability, for any reason, including but not limited to a breach of these Terms.</p>

                <h3 className="text-foreground font-semibold">10. Limitation of Liability</h3>
                <p>10.1. TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL PATHFINDER AI TECHNOLOGIES, ITS DIRECTORS, OFFICERS, EMPLOYEES, AGENTS, PARTNERS, SUPPLIERS, OR AFFILIATES BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION, LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM: (a) YOUR ACCESS TO OR USE OF OR INABILITY TO ACCESS OR USE THE PLATFORM; (b) ANY CONDUCT OR CONTENT OF ANY THIRD PARTY ON THE PLATFORM; (c) ANY CONTENT OBTAINED FROM THE PLATFORM, INCLUDING CAREER RECOMMENDATIONS; (d) UNAUTHORIZED ACCESS, USE, OR ALTERATION OF YOUR DATA OR TRANSMISSIONS; (e) ANY DECISIONS MADE OR ACTIONS TAKEN IN RELIANCE ON THE CAREER RECOMMENDATIONS PROVIDED BY THE PLATFORM.</p>
                <p>10.2. IN NO EVENT SHALL OUR TOTAL AGGREGATE LIABILITY TO YOU FOR ALL CLAIMS ARISING OUT OF OR RELATING TO THESE TERMS OR YOUR USE OF THE PLATFORM EXCEED THE AMOUNT YOU HAVE PAID US IN THE TWELVE (12) MONTHS PRIOR TO THE EVENT GIVING RISE TO THE LIABILITY, OR ONE HUNDRED UNITED STATES DOLLARS (USD $100.00), WHICHEVER IS GREATER.</p>
                <p>10.3. THE LIMITATIONS OF LIABILITY SET FORTH IN THIS SECTION SHALL APPLY REGARDLESS OF THE LEGAL THEORY ON WHICH THE CLAIM IS BASED, INCLUDING BUT NOT LIMITED TO CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY, OR ANY OTHER LEGAL OR EQUITABLE THEORY, AND REGARDLESS OF WHETHER WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.</p>

                <h3 className="text-foreground font-semibold">11. Indemnification</h3>
                <p>11.1. You agree to defend, indemnify, and hold harmless Pathfinder AI Technologies and its officers, directors, employees, agents, licensors, and suppliers from and against any and all claims, actions, demands, liabilities, costs, and expenses, including reasonable attorneys' fees, arising out of or related to: (a) Your use of the Platform; (b) Your violation of these Terms; (c) Your violation of any rights of another party, including any intellectual property rights; (d) Any content you submit or transmit through the Platform; (e) Your negligent or wrongful conduct.</p>

                <h3 className="text-foreground font-semibold">12. International Data Transfers</h3>
                <p>12.1. Your Personal Data may be transferred to and processed in countries other than the country in which you reside. These countries may have data protection laws that are different from the laws of your country of residence. By using the Platform and providing your data, you consent to the transfer of your data to countries outside your country of residence, including countries that may not provide the same level of data protection as your home country.</p>
                <p>12.2. Where we transfer your Personal Data to countries outside the European Economic Area (EEA), we ensure that appropriate safeguards are in place to protect your data, including: (a) Standard Contractual Clauses approved by the European Commission; (b) Binding Corporate Rules for transfers within our corporate group; (c) Adequacy decisions by the European Commission; (d) Your explicit consent, where applicable.</p>
                <p>12.3. We take all reasonable steps to ensure that your data is treated securely and in accordance with these Terms and applicable data protection laws when it is transferred internationally.</p>

                <h3 className="text-foreground font-semibold">13. Governing Law and Dispute Resolution</h3>
                <p>13.1. These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Pathfinder AI Technologies is incorporated, without regard to its conflict of law provisions. Any disputes arising out of or relating to these Terms or your use of the Platform shall be resolved through the following dispute resolution process:</p>
                <p>13.2. <strong>Informal Resolution:</strong> Before initiating any formal dispute resolution proceedings, you agree to first attempt to resolve any dispute informally by contacting us and providing a written description of the dispute, including any relevant documentation. We will attempt to resolve the dispute within thirty (30) days of receiving your notice.</p>
                <p>13.3. <strong>Mediation:</strong> If informal resolution is unsuccessful, either party may initiate mediation through a mutually agreed-upon mediation service. The costs of mediation shall be shared equally between the parties, unless otherwise agreed.</p>
                <p>13.4. <strong>Arbitration:</strong> If mediation is unsuccessful, any remaining disputes shall be resolved through binding arbitration conducted in accordance with the rules of the applicable arbitration association in the jurisdiction of incorporation. The arbitration shall be conducted by a single arbitrator, and the decision of the arbitrator shall be final and binding on both parties.</p>
                <p>13.5. <strong>Class Action Waiver:</strong> TO THE MAXIMUM EXTENT PERMITTED BY LAW, YOU AGREE THAT ANY DISPUTE RESOLUTION PROCEEDINGS WILL BE CONDUCTED ONLY ON AN INDIVIDUAL BASIS AND NOT IN A CLASS, CONSOLIDATED, OR REPRESENTATIVE ACTION. You waive any right to participate in a class action lawsuit or class-wide arbitration against Pathfinder AI Technologies.</p>

                <h3 className="text-foreground font-semibold">14. Contact Information</h3>
                <p>14.1. If you have any questions, concerns, or requests regarding these Terms, our data practices, or your rights under applicable data protection laws, please contact us at:</p>
                <p>Pathfinder AI Technologies<br />
                Data Protection Office<br />
                Email: privacy@pathfinderai.com<br />
                Website: www.pathfinderai.com/privacy</p>
                <p>14.2. For data protection inquiries specifically related to GDPR or other European data protection regulations, you may also contact our designated Data Protection Officer at dpo@pathfinderai.com.</p>
                <p>14.3. If you are not satisfied with our response to your inquiry, you have the right to lodge a complaint with the supervisory authority in your country of residence.</p>

                <h3 className="text-foreground font-semibold">15. Children's Privacy</h3>
                <p>15.1. The Platform is not intended for use by individuals under the age of sixteen (16). We do not knowingly collect Personal Data from children under sixteen. If you are a parent or guardian and you become aware that your child has provided us with Personal Data without your consent, please contact us immediately. If we become aware that we have collected Personal Data from a child under sixteen without verification of parental consent, we will take steps to remove that information from our servers promptly.</p>
                <p>15.2. If you are between the ages of sixteen and eighteen, you should review these Terms with your parent or legal guardian to ensure they understand and agree to them before you use the Platform.</p>

                <h3 className="text-foreground font-semibold">16. Accessibility</h3>
                <p>16.1. We are committed to ensuring that the Platform is accessible to all users, including those with disabilities. We strive to comply with applicable accessibility standards, including the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. If you encounter any accessibility barriers while using the Platform, please contact us so we can address the issue and provide you with the information or service you need through an alternative communication method.</p>

                <h3 className="text-foreground font-semibold">17. Force Majeure</h3>
                <p>17.1. We shall not be liable for any failure or delay in performing our obligations under these Terms where such failure or delay results from circumstances beyond our reasonable control, including but not limited to acts of God, natural disasters, epidemics or pandemics, war, terrorism, riots, embargoes, acts of civil or military authorities, fire, floods, earthquakes, strikes, labor disputes, power failures, internet or telecommunications failures, cyber attacks, or any other force majeure event. During such events, our obligations under these Terms shall be suspended for the duration of the force majeure event.</p>

                <h3 className="text-foreground font-semibold">18. Severability</h3>
                <p>18.1. If any provision of these Terms is held to be invalid, illegal, or unenforceable by a court of competent jurisdiction, such provision shall be modified to the minimum extent necessary to make it valid, legal, and enforceable while preserving its original intent. If such modification is not possible, the provision shall be severed from these Terms, and the remaining provisions shall continue in full force and effect. The invalidity or unenforceability of any provision in a particular jurisdiction shall not affect the validity or enforceability of such provision in any other jurisdiction.</p>

                <h3 className="text-foreground font-semibold">19. Waiver</h3>
                <p>19.1. No waiver of any term or condition of these Terms shall be deemed a further or continuing waiver of such term or condition or a waiver of any other term or condition, and any failure to assert a right or provision under these Terms shall not constitute a waiver of such right or provision. Any waiver must be in writing and signed by the party granting the waiver to be effective.</p>

                <h3 className="text-foreground font-semibold">20. Entire Agreement</h3>
                <p>20.1. These Terms, together with any privacy policy, cookie policy, or other legal notices published by us on the Platform, constitute the entire agreement between you and Pathfinder AI Technologies with respect to the subject matter hereof and supersede all prior or contemporaneous communications, proposals, agreements, and understandings, whether oral or written, between you and us regarding the Platform.</p>
                <p>20.2. Any ambiguities in the interpretation of these Terms shall not be construed against the drafting party. The headings used in these Terms are for convenience only and shall not affect the interpretation of any provision.</p>

                <h3 className="text-foreground font-semibold">21. Modifications to These Terms</h3>
                <p>21.1. We reserve the right to modify, amend, or update these Terms at any time, at our sole discretion. Any changes will be effective immediately upon posting the updated Terms on the Platform. We will notify you of material changes by posting a prominent notice on the Platform or by sending you an email notification, if applicable. Your continued use of the Platform after the posting of revised Terms constitutes your acceptance of and agreement to the updated Terms.</p>
                <p>21.2. We encourage you to review these Terms periodically to stay informed about our data practices and your rights. The "Last Updated" date at the top of these Terms indicates when the most recent revisions were made.</p>

                <h3 className="text-foreground font-semibold">22. Assignment</h3>
                <p>22.1. You may not assign, transfer, or sublicense any of your rights or obligations under these Terms without our prior written consent. We may assign, transfer, or sublicense our rights and obligations under these Terms without restriction and without notice to you. Any attempted assignment in violation of this section shall be null and void.</p>

                <h3 className="text-foreground font-semibold">23. Third-Party Links and Services</h3>
                <p>23.1. The Platform may contain links to third-party websites, services, or resources that are not owned or controlled by Pathfinder AI Technologies. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services. You acknowledge and agree that we are not responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods, or services available on or through any such websites or services.</p>
                <p>23.2. We strongly advise you to read the terms of service and privacy policies of any third-party websites or services that you visit or use in connection with the Platform.</p>

                <h3 className="text-foreground font-semibold">24. Electronic Communications</h3>
                <p>24.1. By using the Platform, you consent to receiving electronic communications from us. These communications may include notices about your assessment results, updates to the Platform, changes to these Terms, and other information related to your use of the Service. You agree that all agreements, notices, disclosures, and other communications that we provide to you electronically satisfy any legal requirement that such communications be in writing.</p>
                <p>24.2. You may opt out of receiving non-essential communications by following the unsubscribe instructions provided in our communications or by contacting us using the information in Section 14.</p>

                <h3 className="text-foreground font-semibold">25. Survival</h3>
                <p>25.1. The following sections of these Terms shall survive any termination or expiration of these Terms: Sections 2 (Data Collection and Privacy), 4 (User Rights), 7 (Assessment Methodology and Disclaimer), 8 (Intellectual Property Rights), 10 (Limitation of Liability), 11 (Indemnification), 12 (International Data Transfers), 13 (Governing Law and Dispute Resolution), and 25 (Survival). Any other provisions that by their nature are intended to survive termination shall also survive.</p>

                <p className="text-xs text-muted-foreground/70 pt-4 border-t">© 2026 Pathfinder AI Technologies. All rights reserved. This document constitutes a legally binding agreement between the user and Pathfinder AI Technologies. By accepting these Terms, you acknowledge that you have had the opportunity to review them in their entirety and that you understand and agree to all provisions contained herein. These Terms are effective as of the date of your acceptance and shall remain in effect until terminated in accordance with the provisions set forth herein.</p>
              </div>
            </ScrollArea>

            <div className="flex items-center justify-between border-t px-6 py-4">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <Checkbox
                  checked={accepted}
                  onCheckedChange={(v) => setAccepted(v === true)}
                />
                <span className="text-sm text-foreground">
                  I have read and agree to the Terms and Conditions
                </span>
              </label>
              <button
                disabled={!accepted}
                onClick={onAccept}
                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:shadow-ring-hover active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
              >
                Accept & Continue
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
