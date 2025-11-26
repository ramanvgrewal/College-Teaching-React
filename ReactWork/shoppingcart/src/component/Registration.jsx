import React, { useState } from 'react';
import './Registration.css'; // Import the CSS file for styling

function Registration() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function getData(e){
        e.preventDefault();
        alert("Hi " + name + ", your registration is successful");

    }

    return (
        <div className="auth-container">
            <h2> Registration form</h2>
            <form onSubmit={getData} className="auth-form">
                <div className="form-group">
                    <label htmlFor="inputName">Name</label>
                    <input
                        id="inputName"
                        type="text"
                        value={name}
                        onChange={(e)=>setName(e.target.value)}
                        className="form-control"
                        aria-describedby="nameHelp"
                    />

                </div>
                <div className="form-group">
                    <label htmlFor="inputEmail">Email address</label>
                    <input
                        id="inputEmail"
                        type="email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        className="form-control"
                        aria-describedby="emailHelp"
                    />
                    <small id="emailHelp" className="form-text text-muted">We'll never share your email with anyone else.</small>
                </div>
                <div className="form-group">
                    <label htmlFor="inputPassword">Password</label>
                    <input
                        id="inputPassword"
                        type="password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        className="form-control"
                    />
                </div>
                <div className="form-group form-check">
                    <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
                    <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </div>
    )
}

export default Registration