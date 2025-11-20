import React, { useState, useEffect } from "react";
import {
    Card,
    CardActions,
    CardContent,
    Button,
    TextField,
    Typography,
    Icon,
} from "@mui/material";
import auth from "../lib/auth-helper.js";
import { read, update } from "./api-user.js";
import { Navigate, useParams } from "react-router-dom";

export default function EditProfile() {
    const { userId } = useParams();
    const [values, setValues] = useState({
        name: "",
        password: "",
        email: "",
        open: false,
        error: "",
        NavigateToProfile: false,
    });
    const jwt = auth.isAuthenticated();

    useEffect(() => {
        const abortController = new AbortController();
        const signal = abortController.signal;
        let isMounted = true;

        // ✅ Sửa: kiểm tra jwt trước
        if (!jwt || !jwt.token) {
            setValues((prev) => ({ ...prev, error: "Not authenticated" }));
            return;
        }

        // ✅ Sửa: gọi read với tham số đúng (jwt object, không phải { t: ... })
        read({ userId }, jwt, signal)
            .then((data) => {
                if (!isMounted) return;

                if (data?.error) {
                    setValues((prev) => ({ ...prev, error: data.error }));
                } else {
                    setValues((prev) => ({
                        ...prev,
                        name: data.name || "",
                        email: data.email || "",
                    }));
                }
            })
            .catch((err) => {
                if (!isMounted) return;

                if (err.name === "AbortError") return;

                setValues((prev) => ({
                    ...prev,
                    error: err.message || "Failed to load profile",
                }));
            });

        return () => {
            isMounted = false;
            abortController.abort();
        };
    }, [userId, jwt]);

    const clickSubmit = () => {
        // ✅ Sửa: kiểm tra jwt trước
        if (!jwt || !jwt.token) {
            setValues((prev) => ({ ...prev, error: "Not authenticated" }));
            return;
        }

        const user = {
            name: values.name || undefined,
            email: values.email || undefined,
            password: values.password || undefined,
        };

        // ✅ Sửa: gọi update với tham số đúng (jwt object)
        update({ userId }, jwt, user)
            .then((data) => {
                if (data?.error) {
                    setValues((prev) => ({ ...prev, error: data.error }));
                } else {
                    setValues((prev) => ({
                        ...prev,
                        userId: data._id,
                        NavigateToProfile: true,
                    }));
                }
            })
            .catch((err) => {
                if (err.name === "AbortError") return;

                setValues((prev) => ({
                    ...prev,
                    error: err.message || "Failed to update profile",
                }));
            });
    };

    const handleChange = (name) => (event) => {
        setValues({ ...values, [name]: event.target.value });
    };

    if (values.NavigateToProfile) {
        return <Navigate to={`/user/${values.userId}`} />;
    }

    return (
        <Card
            sx={{
                maxWidth: 600,
                mx: "auto",
                mt: 5,
                textAlign: "center",
                pb: 2,
            }}
        >
            <CardContent>
                <Typography variant="h6" sx={{ mt: 2, mb: 2, color: "text.primary" }}>
                    Edit Profile
                </Typography>
                <TextField
                    id="name"
                    label="Name"
                    value={values.name}
                    onChange={handleChange("name")}
                    margin="normal"
                    sx={{ mx: 1, width: 300 }}
                />
                <br />
                <TextField
                    id="email"
                    type="email"
                    label="Email"
                    value={values.email}
                    onChange={handleChange("email")}
                    margin="normal"
                    sx={{ mx: 1, width: 300 }}
                />
                <br />
                <TextField
                    id="password"
                    type="password"
                    label="Password"
                    value={values.password}
                    onChange={handleChange("password")}
                    margin="normal"
                    sx={{ mx: 1, width: 300 }}
                />
                <br />
                {values.error && (
                    <Typography component="p" color="error" sx={{ mt: 1 }}>
                        <Icon color="error" sx={{ verticalAlign: "middle", mr: 1 }}>
                            error
                        </Icon>
                        {values.error}
                    </Typography>
                )}
            </CardContent>
            <CardActions sx={{ justifyContent: "center" }}>
                <Button
                    color="primary"
                    variant="contained"
                    onClick={clickSubmit}
                    sx={{ mb: 2 }}
                >
                    Submit
                </Button>
            </CardActions>
        </Card>
    );
}