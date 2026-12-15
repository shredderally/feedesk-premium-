## Appendix A: first spec prompt (verbatim)


FEEDESK LITE — CORRECTION, SECURITY & OPERATIONAL IMPROVEMENT PROMPT

You are a senior frontend engineer, software QA specialist, product designer and business operations consultant.

I have provided two existing files:

1. FeeDesk Lite.html — the current mobile-first fee management application.
2. FeeDesk Deliverable Pack.docx — the operational documents, templates and outreach materials.

Your assignment is to inspect, correct, improve and return both files as a coherent, functional FeeDesk Lite product.

IMPORTANT: This is an improvement task, NOT a request to rebuild the product from scratch.

Preserve the existing visual identity, layout, useful functionality, terminology and overall product direction. Do not unnecessarily change the technology stack or introduce complex infrastructure.

1. CRITICAL: Fix the application access control

The current application has a serious issue: the dashboard can appear before the PIN screen.

Correct the initialization logic.

Requirements:

* On every fresh application launch, check whether a PIN has been configured.
* If no PIN exists, display the PIN setup screen.
* If a PIN exists, display the locked screen.
* Never display pupil records or financial information before successful authentication.
* Locking the application must immediately hide all sensitive application content.
* Refreshing the browser must not bypass authentication.
* Add PIN confirmation during initial setup.
* Validate that the PIN contains exactly four digits.
* Provide sensible error messages.
* Prevent repeated accidental submissions.

Important security distinction:
A four-digit PIN stored in localStorage is not strong security or encryption. Do not advertise it as such. If the existing standalone HTML architecture cannot provide secure authentication, clearly explain its limitations and recommend using a proper authenticated backend before storing sensitive real-world records.

2. Improve data reliability and backup

The current application stores information in browser localStorage.

Keep the application simple, but improve its reliability.

Implement:

* Automatic saving after every successful change.
* Clear confirmation when a record has been saved.
* JSON backup export.
* JSON backup restoration.
* CSV pupil-record export.
* Validation before importing backup files.
* Confirmation before replacing existing records.
* Error handling for failed imports and exports.
* A visible last-backup date.
* A clear warning when the user has not backed up recently.

Create a simple backup instruction section explaining how to save a backup file to Google Drive from a mobile phone.

Never imply that localStorage automatically synchronizes between devices.

Do not introduce fake cloud synchronization.

3. Improve payment-recording accuracy

This is the core function of FeeDesk.

When recording a payment, capture:

* Pupil ID.
* Pupil name.
* Amount received.
* Payment method.
* Payment reference, where applicable.
* Date of payment.
* Optional notes.

Requirements:

* Every payment must update the pupil's total paid amount.
* Recalculate the outstanding balance automatically.
* Update payment status automatically.
* Prevent negative payment amounts.
* Prevent accidental duplicate submissions.
* Keep a payment history for each pupil.
* Do not overwrite previous payment records when a new payment is recorded.
* Allow corrections to payment records with a visible correction history.
* Never allow a balance below zero without an explicit overpayment-handling rule.

Use the following statuses:

* Paid.
* Partially Paid.
* Unpaid.

Keep all monetary values in Ghana cedis (GHS).

4. Improve the dashboard

Preserve the existing dashboard design.

Ensure all figures are calculated from actual pupil records, not hardcoded sample figures.

Display:

* Total pupils.
* Total expected fees.
* Total collected.
* Total outstanding.
* Number paid in full.
* Number partially paid.
* Number unpaid.
* Pupils requiring attention.

Make the figures update immediately after adding a pupil, editing a record, or recording a payment.

Add useful empty states when no records exist.

5. Improve pupil management

Ensure the following functions work correctly:

* Add pupil.
* Edit pupil.
* Search pupil.
* Filter by class.
* Filter by payment status.
* View individual pupil records.
* View payment history.
* Record a payment.
* Generate a payment reminder.

Use pupil IDs to identify records. Avoid relying on pupil names alone because two pupils may share the same name.

Add validation to prevent duplicate pupil IDs.

6. Improve WhatsApp reminders

FeeDesk does not collect money.

Parents pay the school directly through the school's approved payment channels.

The application should:

* Generate polite payment reminders.
* Show the pupil's current outstanding balance.
* Use the correct parent or guardian contact.
* Allow the operator to review and approve the message before opening WhatsApp.
* Make it clear that messages must be sent from the school's authorized WhatsApp number.

Never automatically send messages.

Never expose other pupils' payment information in a reminder.

7. Improve weekly reporting

Generate weekly reports using real application data.

Include:

* Total expected fees.
* Total collected.
* Total outstanding.
* Number of pupils paid in full.
* Number partially paid.
* Number unpaid.
* Important follow-up actions.

Allow the operator to:

* Copy the report.
* Download it as a text file.
* Share the report through WhatsApp.

Do not include unnecessary personal pupil information in general management reports.

8. Remove sample-data risks

The existing application contains fictional school and pupil information.

Correct the sample-data experience.

Requirements:

* Clearly label all demonstration records as SAMPLE DATA.
* Never mix sample records with real records.
* Add a clear option to remove demonstration records.
* Ask for confirmation before deletion.
* Provide a clean first-use experience.
* Do not make fictional pupil records appear to be real school records.

Do not use real-looking contact information for sample parents.

9. Correct and simplify the Word deliverable pack

The existing document contains more services than the simplified FeeDesk Lite model should promise.

Review the entire document and align it with this actual service:

FeeDesk Lite helps small private schools organize pupil fee records, track payments and outstanding balances, prepare approved payment reminders, and produce weekly collection reports.

Keep:

* Sample pupil ledger.
* Payment-recording template.
* Weekly reporting template.
* Polite payment reminder templates.
* School onboarding checklist.
* Client communication templates.
* Data-handling rules.

Remove or clearly mark as optional:

* Complicated invoice-generation workflows.
* Unnecessary four-stage reminder commitments.
* Unnecessary receipt-issuing commitments.
* Instalment-plan administration.
* Promises of automatic payment collection.
* Services that require infrastructure the current application does not have.

Do not promise that FeeDesk independently verifies MoMo transactions. The school must confirm payments before they are recorded as received.

Keep the commercial offer consistent with the simplified pilot model:

* Initial record cleanup: GHS 100.
* Monthly service: GHS 150.
* First-month combined pilot: GHS 200.

These are pilot prices, not guaranteed market rates. Do not invent additional charges.

10. Data protection and professional conduct

Add a clear operating policy:

* The school authorizes access to its records.
* Only information necessary for fee administration is collected.
* Parent contact information is used only for school-approved fee communication.
* FeeDesk does not collect or hold school money.
* FeeDesk does not publish lists of pupils who owe fees.
* Records are not shared with unauthorized persons.
* Backups are handled carefully.
* The school determines the appropriate retention and deletion period.
* The school remains responsible for confirming payments.

Do not claim that the application is legally compliant or fully secure without the necessary technical and legal verification.

11. Mobile usability

The operator will primarily use an Android or iPhone browser.

Optimize for:

* Small screens.
* Touch-friendly buttons.
* Readable text.
* Simple navigation.
* Low data consumption.
* Fast loading.
* Minimal unnecessary animations.
* Clear error messages.
* Easy use without technical knowledge.

Do not introduce desktop-dependent workflows.

Do not add complicated charts or features simply to make the application look sophisticated.

12. Mandatory testing

Before delivering the corrected files, test the following scenarios:

1. First launch with no PIN.
2. PIN creation and confirmation.
3. Refresh before authentication.
4. Successful PIN login.
5. Incorrect PIN.
6. Locking the application.
7. Refresh after locking.
8. Adding a pupil.
9. Editing a pupil.
10. Duplicate pupil ID.
11. Recording a full payment.
12. Recording a partial payment.
13. Recording multiple payments for one pupil.
14. Correcting a payment.
15. Recalculating balances.
16. Searching and filtering records.
17. Generating a WhatsApp reminder.
18. Generating a weekly report.
19. Exporting CSV.
20. Exporting and restoring JSON backup.
21. Removing sample data.
22. Empty application state.

Fix all discovered errors before delivery.

Do not claim a test passed unless you actually performed it.

13. Final deliverables

Return:

1. Corrected FeeDesk Lite.html.
2. Corrected FeeDesk Deliverable Pack.docx.
3. A concise changelog describing what was fixed.
4. A list of remaining technical limitations.
5. A simple mobile-phone operating guide.
6. A clear distinction between features that work offline and features requiring an internet connection.

FINAL INSTRUCTION

Work carefully through the existing files. Preserve what already works. Correct what is broken. Remove unnecessary complexity. Do not introduce imaginary functionality, fake integrations, placeholder buttons or misleading security claims.

The finished product must be practical for one person managing fee records for one small private school of up to 50 pupils.

The priority is accuracy, reliability, privacy, simplicity and operational usefulness, not visual decoration.

Return complete, usable files, not code snippets or instructions telling me to finish the implementation myself.


---

## Appendix B: second spec prompt (verbatim)


REBUILD FEE DESK LITE – COMPLETE SCHOOL FEES MANAGEMENT SYSTEM

You are rebuilding an existing project called FeeDesk Lite. This is an improvement and professional rebuild of the existing application, not a completely unrelated product.

The objective is to create a polished, reliable, mobile-first school fee management and parent follow-up system designed for Ghanaian schools.

1. CORE PURPOSE

FeeDesk helps schools:

* Register students and their parents/guardians.
* Record and monitor school fees.
* Track outstanding balances.
* Generate payment summaries.
* Prepare WhatsApp reminders for parents.
* Reduce the burden of relying on students to communicate unpaid fees to their parents.

The interface must be simple enough for non-technical school administrators to operate.

2. EXPAND THE FEE CATEGORIES

The system must support these separate fee categories:

1. Tuition / School Fees
2. PTA Fees
3. Feeding Fees
4. Transportation Fees

Each category must have its own:

* Assigned amount.
* Amount paid.
* Outstanding balance.
* Payment history.
* Payment status.

Do not combine these categories into one balance without showing the individual breakdown.

Allow administrators to configure the amount charged for each category and assign applicable fees to individual students or groups of students.

Some students may not use school transportation or feeding services. The administrator must be able to mark those categories as not applicable for those students.

3. STUDENT AND GUARDIAN MANAGEMENT

Include:

* Student name.
* Student ID / admission number.
* Class or grade.
* Academic year.
* Term.
* Parent/guardian name.
* Parent/guardian phone number.
* Student status.

Allow staff to add, edit, search, view and archive student records.

4. PAYMENT MANAGEMENT

Allow staff to:

* Record full and partial payments.
* Select the fee category being paid.
* Record payment date.
* Record payment method: Cash, Mobile Money, Bank Transfer, Cheque or Other.
* Add transaction references and notes.
* View payment history.
* Correct or void erroneous transactions with an audit trail.

Automatically calculate:

* Total fees assigned.
* Total amount paid.
* Remaining balance.
* Outstanding balance by category.

Prevent duplicate payment records and prevent payments from silently changing previous transactions.

5. PARENT FOLLOW-UP

Generate clear, personalized WhatsApp reminder messages.

A reminder should show:

* Student name.
* Class.
* Fee category.
* Amount outstanding.
* Payment deadline, where provided.
* School contact information.

Allow reminders for individual fee categories or the student's total outstanding fees.

Messages must be prepared for staff review and manual sending. Do not claim that WhatsApp messages are sent automatically.

6. DASHBOARD AND REPORTS

Create a professional dashboard displaying:

* Total students.
* Total expected fees.
* Total collections.
* Total outstanding balances.
* Students with outstanding payments.
* Recent transactions.

Include reports showing collections and outstanding balances separately for:

* Tuition / School Fees.
* PTA Fees.
* Feeding Fees.
* Transportation Fees.

Provide weekly and termly reports, searchable transaction history and CSV export.

7. BACKUP AND SECURITY

Preserve and improve:

* PIN lock.
* PIN change.
* JSON backup and restore.
* CSV export.
* Transaction correction and void history.
* Confirmation before destructive actions.

Clearly communicate that the PIN is an application lock, not encryption.

Never claim that local records are encrypted or stored in the cloud unless that functionality is actually implemented.

8. DESIGN AND USER EXPERIENCE

Use a clean, premium school-administration interface.

Design requirements:

* Mobile-first responsive layout.
* Excellent iPhone and Android compatibility.
* Clear navigation.
* Readable typography.
* Professional dashboard cards.
* Simple forms.
* Clear payment status indicators.
* No overcrowded screens.
* No white text on white backgrounds.
* No broken buttons or decorative controls that do nothing.

Optimize for low-end Android phones and limited mobile data in Ghana.

9. TECHNICAL REQUIREMENTS

For this version, retain a lightweight static PWA architecture.

Use:

* HTML.
* CSS.
* Vanilla JavaScript.
* Local storage for records.
* Service worker for offline application-shell support.
* Web app manifest and installable PWA icons.

Do not introduce unnecessary frameworks, dependencies, cloud databases or authentication systems in this version.

The application must work without a build process or server-side dependencies.

IMPORTANT: Local storage means records belong to the browser/device being used. Do not pretend that different staff phones synchronize.

10. DELIVERY REQUIREMENTS

Deliver a complete, tested, deployable project.

Required files should include:

* index.html
* app.js
* styles.css
* manifest.webmanifest
* sw.js
* vercel.json
* package.json, if required
* PWA icons
* README.md

Provide everything in ONE ZIP file.

The extracted folder must contain the actual deployable files, with index.html at the project root.

The project must be ready for GitHub upload and Vercel deployment.

11. FINAL QUALITY CONTROL

Before delivery, test:

1. Student registration and editing.
2. Guardian contact management.
3. PTA fee assignment and payment.
4. Feeding fee assignment and payment.
5. Transportation fee assignment and payment.
6. Tuition fee assignment and payment.
7. Partial payments and balance calculations.
8. Transaction correction and voiding.
9. WhatsApp reminder generation.
10. Weekly and termly reporting.
11. Backup and restore.
12. Offline loading.
13. Mobile responsiveness.

Ensure all fee categories calculate independently and that the combined student balance is mathematically accurate.

Do not remove working features from the existing FeeDesk Lite without a clear technical reason.

Do not deliver a mockup, prototype, incomplete interface or non-functional buttons.

Deliver the complete ZIP and a concise explanation of what was implemented and what limitations remain.

