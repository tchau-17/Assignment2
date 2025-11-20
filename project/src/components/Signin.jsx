// src/components/Signin.jsx
import React, { useState } from "react";
// ❌ Bỏ đi: import { signin, authenticate } from "../../lib/api-auth";
// ✅ Chỉ giữ lại signin (hàm API)
import { signin } from "../../lib/api-auth"; 
import { useNavigate, Link } from "react-router-dom";

// ✅ Import useAuth hook
// Đường dẫn: src/components/ -> ../ -> /src/ -> auth/
import { useAuth } from '../auth/AuthContext.jsx'; 

import {
    Card,
    CardContent,
    Typography,
    TextField,
    Button,
    Snackbar,
    Box
} from "@mui/material";
import LockOpenIcon from "@mui/icons-material/LockOpen";

export default function Signin() {

    const [values, setValues] = useState({
        email: "",
        password: "",
        error: "",
        open: false
    });

    const navigate = useNavigate();
    // ✅ Lấy hàm login từ Auth Context
    const { login } = useAuth(); 

    const handleChange = name => e => {
        setValues({ ...values, [name]: e.target.value, error: "" });
    };

    const clickSubmit = async e => {
        e.preventDefault();
        setValues({ ...values, error: "", open: false });

        const credentials = { email: values.email, password: values.password };
        const res = await signin(credentials);

        if (res.error) {
            setValues({ ...values, error: res.error, open: true });
        } else {
            // ✅ Gọi hàm login từ Context để lưu JWT và cập nhật Layout
            login(res, () => {
                navigate(`/homepage`); // Chuyển hướng đến Profile hoặc "/homepage"
            });
        }
    };

    const handleClose = () => {
        setValues({ ...values, open: false, error: "" });
    };

    return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
            <Card sx={{ maxWidth: 450, width: "100%", mx: 2, p: 2, boxShadow: 3 }}>
                <CardContent>

                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: 3 }}>
                        <LockOpenIcon sx={{ mr: 1, color: "primary.main" }} />
                        <Typography variant="h5" sx={{ fontWeight: "bold" }}>Sign In</Typography>
                    </Box>

                    <form onSubmit={clickSubmit}>
                        <TextField
                            label="Email"
                            type="email"
                            value={values.email}
                            onChange={handleChange("email")}
                            fullWidth
                            sx={{ mb: 2 }}
                        />

                        <TextField
                            label="Password"
                            type="password"
                            value={values.password}
                            onChange={handleChange("password")}
                            fullWidth
                            sx={{ mb: 3 }}
                        />

                        <Button type="submit" fullWidth variant="contained">
                            Sign In
                        </Button>

                        <Typography variant="body2" align="center" sx={{ mt: 2 }}>
                            No account? <Link to="/signup">Sign Up!</Link>
                        </Typography>
                    </form>

                </CardContent>
            </Card>

            <Snackbar
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                open={values.open}
                onClose={handleClose}
                message={<Typography sx={{ color: "white" }}>{values.error}</Typography>}
                autoHideDuration={6000}
            />
        </Box>
    );
}

