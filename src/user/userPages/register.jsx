import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './register.css';

export default function Register(){
	const navigate = useNavigate?.() || (()=>{});
	const [username, setUsername] = useState('');
	const [email, setEmail] = useState('');
	const [mobile, setMobile] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const validate = ()=>{
		if(!username.trim()) return 'Please enter your Deloitte username.';
		if(!email.trim()) return 'Please enter your email.';
		// basic email check
		const re = /^\S+@\S+\.\S+$/;
		if(!re.test(email)) return 'Please provide a valid email address.';
		return null;
	}

	const handleSubmit = async (e)=>{
		e.preventDefault();
		setError('');
		const v = validate();
		if(v){ setError(v); return }
		setLoading(true);
		try{
			const payload = { username: username.trim(), email: email.trim(), mobile: mobile.trim() };
			const res = await fetch('/api/user/register', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload)
			});
			if(!res.ok){
				const text = await res.text();
				throw new Error(text || `Request failed with status ${res.status}`);
			}
			// optionally parse response
			// const data = await res.json();
			// redirect to questions page
			navigate('/questions');
		}catch(err){
			console.error(err);
			setError(err.message || 'Registration failed.');
		}finally{ setLoading(false) }
	}

	return (
		<div className="register-page">
			<div className="register-wrapper">
				<div className="intro">
					<h2>ZORA AI create effectively</h2>
					<p>Welcome! Please create your account by providing your Deloitte username and email. Mobile number is optional.</p>
					<p style={{marginTop:16,color:'var(--muted)'}}>This information will be used to identify you and save your progress.</p>
				</div>

				<div className="glass-card">
					<form className="register-form" onSubmit={handleSubmit} aria-label="register-form">
						<div>
							<div className="form-title">Register for Event</div>
							<div style={{color:'var(--muted)',fontSize:12,marginTop:6}}>Quick and secure — takes only a moment.</div>
						</div>

						<div className="field">
							<label htmlFor="username">Deloitte username</label>
							<input id="username" name="username" placeholder="e.g. j.doe" value={username} onChange={e=>setUsername(e.target.value)} required />
						</div>

						<div className="field">
							<label htmlFor="email">Email</label>
							<input id="email" name="email" type="email" placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)} required />
						</div>

						<div className="field">
							<label htmlFor="mobile">Mobile (optional)</label>
							<input id="mobile" name="mobile" type="tel" placeholder="+1 555 555 5555" value={mobile} onChange={e=>setMobile(e.target.value)} />
							<div className="note">Providing your mobile will allow SMS notifications (optional).</div>
						</div>

						{error && <div className="error" role="alert">{error}</div>}

						<div className="actions">
							<button type="submit" className="btn btn-primary" disabled={loading}>{loading? 'Registering...':'Register'}</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	)
}

