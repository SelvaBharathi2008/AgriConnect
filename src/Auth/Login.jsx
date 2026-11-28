
import React, { useState } from 'react';
import { z } from 'zod';

// Zod validation schema
const loginSchema = z.object({
    email: z.string()
        .min(1, 'Email is required')
        .email('Enter a valid email address'),

    password: z.string()
        .min(8, 'Password must contain at least 8 characters')
});

const Login = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate using Zod
        const result = loginSchema.safeParse({
            email,
            password
        });

        if (!result.success) {
            const fieldErrors = result.error.flatten().fieldErrors;

            setErrors({
                email: fieldErrors.email?.[0],
                password: fieldErrors.password?.[0]
            });

            setMessage('');
            return;
        }

        setErrors({});

        // Check login credentials
        if (result.success) {
            setErrors({});
            setMessage('Login successful!');
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>

                <label>Email:</label>

                <input
                    type="email"
                    placeholder="Enter your email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                {errors.email && (
                    <p style={{ color: 'red' }}>{errors.email}</p>
                )}

                <br />

                <label>Password:</label>

                <input
                    type="password"
                    placeholder="Enter your password"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {errors.password && (
                    <p style={{ color: 'red' }}>{errors.password}</p>
                )}

                <br />

                <button type="submit">Login</button>

            </form>

            <p>{message}</p>
        </div>
    );
};

export default Login;
