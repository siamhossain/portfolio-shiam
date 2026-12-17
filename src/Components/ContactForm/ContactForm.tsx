'use client';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { ChangeEvent, FormEvent, useState } from 'react';
import { staticData } from "../../data/staticData";
import '../../Static/StyleSheets/contact-form.css';
import '../../Static/StyleSheets/enhancements.css';
import '../../Static/StyleSheets/global.css';

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

const ContactForm = () => {
    const {contact_section, social_links} = staticData;
    const primaryEmail = contact_section.email[0];
    const formspreeId = contact_section.formspree_id?.trim();

    const [form, setForm] = useState({name: "", email: "", message: ""});
    const [status, setStatus] = useState<Status>('idle');

    const update = (field: keyof typeof form) =>
        (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            setForm({...form, [field]: event.target.value});

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const honeypot = (event.currentTarget.elements.namedItem('_gotcha') as HTMLInputElement | null)?.value;
        if (honeypot) return; // filled in by a bot

        // No Formspree ID yet: open the visitor's email app with the message filled in.
        if (!formspreeId) {
            const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
            const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
            window.location.href = `mailto:${primaryEmail}?subject=${subject}&body=${body}`;
            setStatus('mailto');
            return;
        }

        setStatus('sending');
        try {
            const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json', Accept: 'application/json'},
                body: JSON.stringify(form),
            });
            if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
            setStatus('sent');
            setForm({name: "", email: "", message: ""});
        } catch {
            setStatus('error');
        }
    };

    const contactItems = [
        ...contact_section.email.map((email) => ({icon: "fa-envelope", label: "Email", value: email, href: `mailto:${email}`})),
        ...contact_section.phone.map((phone) => ({icon: "fa-phone", label: "Phone", value: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}`})),
        ...contact_section.location.map((location) => ({icon: "fa-map-marker", label: "Location", value: location, href: undefined})),
    ];

    return (
        <div className="contact-section section-padding" id="contact">
            <div className="container">
                <div className="contact-wrap">
                    <h2>{contact_section.section_title}</h2>
                    {contact_section.sub_title && (
                        <p className="contact-subtitle">{contact_section.sub_title}</p>
                    )}
                    <div className="row g-4">
                        <div className="col-12 col-lg-5">
                            <ul className="contact-info-list">
                                {contactItems.map((item) => (
                                    <li className="contact-info-item" key={item.value}>
                                        <span className="contact-info-icon" aria-hidden="true">
                                            <i className={`fa ${item.icon}`}></i>
                                        </span>
                                        <span className="contact-info-text">
                                            <span className="contact-info-label">{item.label}</span>
                                            {item.href ? <a href={item.href}>{item.value}</a> : <span>{item.value}</span>}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            <div className="contact-social">
                                {Object.values(social_links).map((link) => link?.href && (
                                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.title}>
                                        <i className={`fa ${link.icon}`} aria-hidden="true"></i>
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="col-12 col-lg-7">
                            <form className="contact-form-card" onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    <div className="col-12 col-md-6">
                                        <label htmlFor="contact-name" className="form-label">Your name</label>
                                        <input id="contact-name" name="name" type="text" className="form-control"
                                               required autoComplete="name" value={form.name} onChange={update('name')}/>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <label htmlFor="contact-email" className="form-label">Your email</label>
                                        <input id="contact-email" name="email" type="email" className="form-control"
                                               required autoComplete="email" value={form.email} onChange={update('email')}/>
                                    </div>
                                    <div className="col-12">
                                        <label htmlFor="contact-message" className="form-label">Message</label>
                                        <textarea id="contact-message" name="message" className="form-control" rows={5}
                                                  required value={form.message} onChange={update('message')}/>
                                    </div>
                                    {/* Hidden field that only bots fill in */}
                                    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="visually-hidden" aria-hidden="true"/>
                                    <div className="col-12 contact-form-footer">
                                        <p className="form-status" role="status" aria-live="polite">
                                            {status === 'sent' && "Thanks! Your message was sent. I'll reply soon."}
                                            {status === 'mailto' && "Your email app should open with the message ready to send."}
                                            {status === 'error' && <>Sorry, sending failed. Please email me at <a href={`mailto:${primaryEmail}`}>{primaryEmail}</a>.</>}
                                        </p>
                                        <button type="submit" className="contact-submit" disabled={status === 'sending'}>
                                            {status === 'sending' ? 'Sending…' : <>Send Message <i className="fa fa-paper-plane" aria-hidden="true"></i></>}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactForm;
