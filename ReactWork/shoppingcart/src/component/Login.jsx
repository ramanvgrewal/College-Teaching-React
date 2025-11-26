import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './Login.css';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleSubmit(e){
        e.preventDefault();
        alert(`Logging in ${email}`);
    }

    return (
        <div className="auth-container">
            <h2> Login Page</h2>
            <form onSubmit={handleSubmit} className="auth-form">
                <div className="form-group">
                    <label htmlFor="loginEmail">Email address</label>
                    <input type="email" id="loginEmail" value={email} onChange={(e)=>setEmail(e.target.value)} className="form-control" aria-describedby="emailHelp"/>
                    <small id="emailHelp" className="form-text text-muted">We'll never share your email with anyone else.</small>
                </div>
                <div className="form-group">
                    <label htmlFor="loginPassword">Password</label>
                    <input type="password" id="loginPassword" value={password} onChange={(e)=>setPassword(e.target.value)} className="form-control"/>
                </div>
                <div className="form-group form-check">
                    <input type="checkbox" className="form-check-input" id="loginCheck"/>
                    <label className="form-check-label" htmlFor="loginCheck">Remember me</label>
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>

        </div>
    )
}

export default Login