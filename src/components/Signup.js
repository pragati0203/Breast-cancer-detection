import React, { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add API or logic
    alert("Account created!");
  };

  return (
    <Box sx={{ mt: 8, px: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Typography variant="h4" sx={{ mb: 2, color: '#ff4d6d', fontWeight: '700' }}>Create Account</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%', maxWidth: 400 }}>
        <TextField fullWidth margin="normal" label="Name" name="name" value={form.name} onChange={handleChange} required />
        <TextField fullWidth margin="normal" label="Email" name="email" value={form.email} onChange={handleChange} required type="email" />
        <TextField fullWidth margin="normal" label="Password" name="password" value={form.password} onChange={handleChange} required type="password" />
        <Button type="submit" variant="contained" sx={{ mt: 2, backgroundColor: '#ff4d6d', '&:hover': { backgroundColor: '#ff1e56' } }} fullWidth>
          Sign Up
        </Button>
        <Typography sx={{ mt: 2, textAlign: 'center' }}>
          Already have an account? <Link to="/login" style={{ color: '#ff4d6d' }}>Login</Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Signup;