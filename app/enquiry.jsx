'use client';
import {useRef, useState} from 'react';
import Link from 'next/link';
import {enquiryServices} from './enquiry-fields';

export default function Enquiry() {
  const [result,setResult] = useState({state:'idle',message:''});
  const [emailError,setEmailError] = useState(false);
  const [serviceError,setServiceError] = useState(false);
  const submitting = useRef(false);
  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const services = data.getAll('service');
    if (!services.length) {
      setResult({state:'idle',message:''});
      setServiceError(true);
      form.querySelector('[name="service"]').focus();
      return;
    }
    submitting.current = true;
    setResult({state:'sending',message:'Sending…'});
    try {
      const response = await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(data),services})});
      const body = await response.json();
      if (response.ok && body.ok === true) {
        setResult({state:'success',message:body.message});
      } else {
        setResult({state:'error',message:body.message || 'Please check your connection and try again.'});
      }
    } catch {
      setResult({state:'error',message:'Please check your connection and try again.'});
    } finally {
      submitting.current = false;
    }
  }
  const sending = result.state === 'sending';
  return <div className="enquiry">
    {result.state !== 'success' && <form className="enquiry-form" onSubmit={submit}>
    <fieldset className="enquiry-fields" disabled={sending}>
    <label>Name (required)<input name="name" autoComplete="name" required maxLength={160}/></label>
    <label>Email (required)
      <input name="email" type="email" autoComplete="email" required maxLength={254}
        pattern="[^\s@]+@[^\s@]+\.[^\s@]+" aria-invalid={emailError || undefined}
        aria-describedby={emailError ? 'enquiry-email-error' : undefined}
        onInvalid={() => setEmailError(true)} onChange={event => {if (emailError && event.target.validity.valid) setEmailError(false);}}/>
      {emailError && <small id="enquiry-email-error" className="enquiry-field-error">Enter a valid email address.</small>}
    </label>
    <label>Company (optional)<input name="company" autoComplete="organization" maxLength={200}/></label>
    <label>Current website (optional)<input name="website" inputMode="url" maxLength={400}/></label>
    <fieldset className="enquiry-services" aria-describedby={serviceError ? 'enquiry-service-error' : undefined}>
      <legend>What do you need? (required)</legend>
      <div>{enquiryServices.map(name=><label key={name}><input type="checkbox" name="service" value={name} onChange={event => {if (event.target.checked) setServiceError(false);}}/>{name}</label>)}</div>
      {serviceError && <small id="enquiry-service-error" role="alert" className="enquiry-field-error">Choose a service or select Not sure.</small>}
    </fieldset>
    <label>Project brief (required)<textarea name="brief" rows={5} required maxLength={5000}/></label>
    <label>Budget (optional)<input name="budget" maxLength={200}/></label>
    <label>Timeline (optional)<input name="timeline" maxLength={200}/></label>
    <button className="button">{sending ? 'Sending…' : 'Send project enquiry'}</button>
    <small>Please avoid sharing confidential information. <Link href="/privacy">Privacy</Link></small>
    </fieldset>
    </form>}
    <div className="enquiry-status" data-state={result.state} role="status" aria-atomic="true">
      {result.state === 'success' && <><strong>{result.message}</strong><p>Thank you for getting in touch. We’ll review your details and be in touch soon.</p></>}
      {result.state === 'error' && <><strong>Unable to send. Your details are still here.</strong><p>{result.message}</p></>}
      {sending && <span className="visually-hidden">Sending enquiry…</span>}
    </div>
  </div>;
}
