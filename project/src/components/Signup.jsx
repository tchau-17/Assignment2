// src/components/Signup.jsx (Thiết kế lại với MUI)
import React, { useState } from "react";
import { signup } from "../../lib/api-auth";
import { Link } from "react-router-dom";
import {
    Card,
    CardContent,
    Typography,
    TextField,
    Button,
    Snackbar,
    Box,
    Alert
} from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

export default function Signup() {
    const [values, setValues] = useState({
        name: "",
        email: "",
        password: "",
        error: "",
        success: false,
        open: false
    });

    const handleChange = name => e => {
        setValues({ ...values, [name]: e.target.value, error: "", success: false });
    };

    const clickSubmit = async e => {
        e.preventDefault();
        setValues({ ...values, error: "", open: false, success: false });

        const { name, email, password } = values;
        const res = await signup({ name, email, password });

        if (res.error) {
            setValues({ ...values, error: res.error, open: true, success: false });
        } else {
            setValues({
                name: "",
                email: "",
                password: "",
                error: "",
                success: true,
                open: true
            });
            setTimeout(() => {
                navigate('/');
            }, 1000);
        }

    };

    const handleClose = () => {
        setValues({ ...values, open: false, error: "", success: false });
    };

    return (
        <Box sx={{
            display: 'flex',
            justifyContent: 'center',
            mt: 8
        }}>
            <Card sx={{ maxWidth: 450, width: '100%', mx: 2, p: 2, boxShadow: 3 }}>
                <CardContent>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 3
                    }}>
                        <PersonAddIcon sx={{ mr: 1, color: 'secondary.main' }} />
                        <Typography variant="h5" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
                            Sign Up
                        </Typography>
                    </Box>
                    <form onSubmit={clickSubmit}>
                        <TextField
                            label="Name"
                            id="name"
                            type="text"
                            value={values.name}
                            onChange={handleChange("name")}
                            fullWidth
                            margin="normal"
                            variant="outlined"
                            required
                        />
                        <TextField
                            label="Email"
                            id="email"
                            type="email"
                            value={values.email}
                            onChange={handleChange("email")}
                            fullWidth
                            margin="normal"
                            variant="outlined"
                            required
                        />
                        <TextField
                            label="Password"
                            id="password"
                            type="password"
                            value={values.password}
                            onChange={handleChange("password")}
                            fullWidth
                            margin="normal"
                            variant="outlined"
                            required
                        />
                        <Button
                            type="submit"
                            color="secondary"
                            variant="contained"
                            fullWidth
                            sx={{ mt: 3, mb: 2 }}
                        >
                            Sign Up
                        </Button>

                        <Typography variant="body2" align="center" sx={{ mt: 2 }}>
                            Already have account? <Link to="/signin" style={{ textDecoration: 'none' }}>Sign In</Link>
                        </Typography>
                    </form>
                </CardContent>
            </Card>
            {values.open && (
                <Snackbar
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                    open={values.open}
                    onClose={handleClose}
                    autoHideDuration={6000}
                >
                    <Alert
                        onClose={handleClose}
                        severity={values.success ? "success" : "error"}
                        sx={{ width: '100%' }}
                    >
                        {values.success
                            ? "Successdul Signup."
                            : values.error}
                    </Alert>
                </Snackbar>
            )}
        </Box>
    );
}