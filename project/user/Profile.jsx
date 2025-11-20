import React, { useState, useEffect } from "react";
import {
    Paper,
    List,
    ListItem,
    ListItemAvatar,
    ListItemSecondaryAction,
    ListItemText,
    Avatar,
    IconButton,
    Typography,
    Divider,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import PersonIcon from "@mui/icons-material/Person";
import DeleteUser from "./DeleteUser"; 
import authenticate from "../lib/auth-helper.js"; 
import { read } from "./api-user.js"; 
import { useLocation, Navigate, Link, useParams } from "react-router-dom";

export default function Profile() {
    const location = useLocation();
    const [user, setUser] = useState(null); 
    const [error, setError] = useState(""); 
    const [redirectToSignin, setRedirectToSignin] = useState(false);
    
    const jwt = authenticate.isAuthenticated(); 
    const { userId } = useParams();

    useEffect(() => {
        const abortController = new AbortController();
        const signal = abortController.signal;
        let isMounted = true; // ✅ Thêm flag để kiểm tra component còn mounted

        if (!jwt || !jwt.token) {
            setRedirectToSignin(true);
            return;
        }

        read({ userId }, jwt, signal)
            .then((data) => {
                // ✅ Chỉ cập nhật state nếu component vẫn mounted
                if (!isMounted) return;

                if (data && data.error) {
                    setError(data.error); 
                } else {
                    setUser(data);
                    setError("");
                }
            })
            .catch((err) => {
                // ✅ Chỉ xử lý lỗi nếu component vẫn mounted
                if (!isMounted) return;

                if (err.name === 'AbortError') {
                    console.log("API Fetch Aborted.");
                    return;
                }
                
                console.error("Profile fetch error:", err.message);
                
                if (err.message.includes('Unauthorized') || err.message.includes('Forbidden')) {
                    setRedirectToSignin(true);
                } else {
                    setError(err.message || "Failed to load user profile.");
                    setUser(null);
                }
            });

        // ✅ Cleanup: đánh dấu unmount thay vì abort ngay
        return () => {
            isMounted = false;
            abortController.abort();
        };
    }, [userId, jwt]);

    if (redirectToSignin) {
        return (
            <Navigate to="/signin" state={{ from: location.pathname }} replace />
        );
    }
    
    if (!user && !error) {
        return (
            <Paper elevation={4} sx={{ maxWidth: 600, mx: "auto", mt: 5, p: 3 }}>
                <Typography variant="h6">Loading Profile...</Typography>
            </Paper>
        );
    }

    if (error) {
        return (
            <Paper elevation={4} sx={{ maxWidth: 600, mx: "auto", mt: 5, p: 3 }}>
                <Typography variant="h6" color="error">
                    Error: {error}
                </Typography>
            </Paper>
        );
    }

    return (
        <Paper
            elevation={4}
            sx={{
                maxWidth: 600,
                mx: "auto",
                mt: 5,
                p: 3,
            }}
        >
            <Typography variant="h6" sx={{ mt: 3, mb: 2, color: "text.primary" }}>
                Profile
            </Typography>
            <List dense>
                <ListItem>
                    <ListItemAvatar>
                        <Avatar>
                            <PersonIcon />
                        </Avatar>
                    </ListItemAvatar>
                    <ListItemText primary={user.name} secondary={user.email} />
                    {jwt && jwt.user && jwt.user._id === user._id && (
                        <ListItemSecondaryAction>
                            <Link to={`/user/edit/${user._id}`}>
                                <IconButton aria-label="Edit" color="primary">
                                    <EditIcon />
                                </IconButton>
                            </Link>
                            <DeleteUser userId={user._id} />
                        </ListItemSecondaryAction>
                    )}
                </ListItem>
                <Divider />
                <ListItem>
                    <ListItemText
                        primary={`Joined: ${new Date(user.created).toDateString()}`}
                    />
                </ListItem>
            </List>
        </Paper>
    );
}