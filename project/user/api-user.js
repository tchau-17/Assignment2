const API_BASE = "http://localhost:3000/api/users";

const handleResponse = async (response) => {
    if (!response.ok) {
        let error;
        try {
            const data = await response.json();
            error = data.error || response.statusText;
        } catch (e) {
            error = response.statusText;
        }
        throw new Error(error);
    }

    try {
        const data = await response.json();
        return data;
    } catch (err) {
        console.error("Failed to parse successful response JSON:", err);
        throw new Error("Server returned non-JSON data or empty content.");
    }
};

// ✅ Sửa: bỏ qua AbortError
const handleError = (err) => {
    if (err.name === 'AbortError') {
        // Bỏ qua AbortError (do component unmount hoặc React Strict Mode)
        console.log("Request aborted");
        return;
    }
    console.error("API call failed:", err);
    throw err;
};

const list = async (signal) => {
    try {
        const response = await fetch(API_BASE, {
            method: "GET",
            signal,
        });
        return await handleResponse(response);
    } catch (err) {
        return handleError(err);
    }
};

const read = async ({ userId }, jwt, signal) => {
    try {
        const response = await fetch(`${API_BASE}/${userId}`, {
            method: "GET",
            signal,
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                ...(jwt && jwt.token && { Authorization: `Bearer ${jwt.token}` }),
            },
        });
        return await handleResponse(response);
    } catch (err) {
        return handleError(err);
    }
};

const update = async ({ userId }, jwt, user) => {
    try {
        const response = await fetch(`${API_BASE}/${userId}`, {
            method: "PUT",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                ...(jwt && jwt.token && { Authorization: `Bearer ${jwt.token}` }),
            },
            body: JSON.stringify(user),
        });
        return await handleResponse(response);
    } catch (err) {
        return handleError(err);
    }
};

const remove = async ({ userId }, jwt) => {
    try {
        const response = await fetch(`${API_BASE}/${userId}`, {
            method: "DELETE",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                ...(jwt && jwt.token && { Authorization: `Bearer ${jwt.token}` }),
            },
        });
        return await handleResponse(response);
    } catch (err) {
        return handleError(err);
    }
};

const create = async (user) => {
    try {
        const response = await fetch(API_BASE, {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(user),
        });
        return await handleResponse(response);
    } catch (err) {
        return handleError(err);
    }
};

export { create, list, read, update, remove };